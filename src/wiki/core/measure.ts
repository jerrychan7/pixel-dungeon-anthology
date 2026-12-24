// 常用的取数办法：只记目标受到的那一份、走完整的施放流程、按层数和强化等级重复。

import type { Char } from '@logic/actors/Char';
import type { Item } from '@logic/items/Item';
import type { Wand } from '@logic/items/wands/Wand';
import type { Buff } from '@logic/actors/buffs/Buff';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { RingBuff } from '@logic/items/rings/Ring';
import { Mob } from '@logic/actors/mobs/Mob';
import { idOfClass } from '@logic/class-ids';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { answerQuestion } from '@logic/questions';
import { place, type Scene, settle } from './scene';

/** 挨打的靶子：打不死，记下每一次受到的伤害。不会躲闪，没有护甲、抗性和免疫。 */
export class Target extends Mob {
  /** 每次 damage 传进来的数和来源的类名。 */
  readonly hits: { readonly amount: number; readonly source: string }[] = [];

  constructor() {
    super();
    this.name = 'target';
    this.spriteId = 'RatSprite';
    this.HP = this.HT = 1_000_000;
    this.EXP = 0;
  }

  override damage(amount: number, source: object): void {
    this.hits.push({ amount, source: source.constructor.name });
    super.damage(amount, source);
  }

  /** 受到的伤害之和。 */
  taken(): number {
    return this.hits.reduce((sum, hit) => sum + hit.amount, 0);
  }
}

/** 相对英雄偏移 (dx, dy) 的格子，dx 往右，dy 往下。 */
export function cellAt(scene: Scene, dx: number, dy = 0): number {
  return scene.center + dx + dy * LevelGrid.WIDTH;
}

/** 在英雄右边 distance 格处放一个靶子。 */
export function putTarget(scene: Scene, distance = 2): Target {
  return place(new Target(), cellAt(scene, distance));
}

/** 角色身上的一个状态。 */
export interface BuffOn {
  readonly id: string;
  /**
   * 时长，按玩家要知道的数给。每回合造成伤害的状态（燃烧、中毒、延迟伤害）是造成几次伤害：燃烧是
   * 8。其余状态是挂上以后过几回合消失。由状态自己决定何时结束（饥饿、狂怒、淤泥、地根护甲、
   * 阳光草治疗）时是 null；燃烧可能提前熄灭，这里是最多几次。
   */
  readonly turns: number | null;
  /** 状态自己记着的强度：流血和护甲树皮的级别、淤泥每回合的伤害、还能挡多少伤害；中毒和燃烧是还要行动几次。没有时是 null。 */
  readonly strength: number | null;
}

interface BuffFields {
  /**
   * 时长记在哪个字段里。字段是还要行动几次（燃烧、中毒每次行动造成一次伤害，时长就是这个数）。
   * 不造成伤害的状态每次花 scale 回合，第一次行动就在当前时刻时（immediate），过
   * (次数 - 1) × scale 回合消失，否则过 次数 × scale 回合。
   */
  readonly turns?: {
    readonly field: string;
    readonly scale?: number;
    readonly immediate?: boolean;
  };
  readonly strength?: string;
  /** turns 按调度时间取（和 FlavourBuff 一样）。 */
  readonly timed?: boolean;
}

/** 不是 FlavourBuff 的状态把时长和强度记在哪里。新增的状态不在这里时测试失败。 */
export const BUFF_FIELDS: Readonly<Record<string, BuffFields>> = {
  'actors.buffs.Barkskin': {
    turns: { field: 'levelValue', immediate: true },
    strength: 'levelValue',
  },
  'actors.buffs.Bleeding': { strength: 'level' },
  'actors.buffs.Burning': { turns: { field: 'left' }, strength: 'left' },
  'actors.buffs.Combo': { timed: true, strength: 'count' },
  'actors.buffs.Fury': {},
  'actors.buffs.Hunger': { strength: 'level' },
  'actors.buffs.Ooze': { strength: 'damage' },
  'actors.buffs.Poison': { turns: { field: 'left' }, strength: 'left' },
  'actors.buffs.Regeneration': {},
  // 每次行动花两回合。
  'actors.buffs.Shadows': { turns: { field: 'left', scale: 2, immediate: true } },
  'items.armor.glyphs.Viscosity.DeferedDamage': {
    turns: { field: 'damage' },
    strength: 'damage',
  },
  'plants.Earthroot.Armor': { strength: 'levelValue' },
  'plants.Sungrass.Health': {},
};

const round = (value: number): number => Math.round(value * 1000) / 1000;

function numberIn(buff: Buff, field: string): number {
  const value: unknown = Reflect.get(buff, field);
  if (typeof value !== 'number') {
    throw new TypeError(`${idOfClass(buff.constructor)} 没有数值字段 ${field}。`);
  }
  return round(value);
}

// 戒指和法杖内部的状态没有时长。
function fieldsFor(buff: Buff): BuffFields {
  const id = idOfClass(buff.constructor);
  const listed = BUFF_FIELDS[id];
  if (listed !== undefined) {
    return listed;
  }
  if (buff instanceof FlavourBuff) {
    return { timed: true };
  }
  if (buff instanceof RingBuff || id === 'items.wands.Wand.Charger') {
    return {};
  }
  throw new Error(`buffsOn：不知道 ${id} 的时长记在哪里，报给改 src/wiki/core/ 的代理。`);
}

export function buffState(buff: Buff): BuffOn {
  const { turns, strength, timed } = fieldsFor(buff);
  const cooldown = buff.cooldown();
  let left: number | null = null;
  if (turns !== undefined) {
    const acts = Math.ceil(numberIn(buff, turns.field));
    left = Math.max(0, acts - (turns.immediate === true ? 1 : 0)) * (turns.scale ?? 1);
  } else if (timed === true && cooldown < 1e9) {
    left = round(cooldown);
  }
  return {
    id: idOfClass(buff.constructor),
    turns: left,
    strength: strength === undefined ? null : numberIn(buff, strength),
  };
}

export function buffsOn(ch: Char): BuffOn[] {
  return [...ch.buffs()].map(buffState);
}

/** 强化到 level 级：对同一个对象反复 upgrade()。 */
export function upgradeTo<T extends Item>(item: T, level: number): T {
  for (let i = 0; i < level; i += 1) {
    item.upgrade();
  }
  return item;
}

/**
 * 走完整的施放流程：鉴定、放进背包（开始充能）、选施放、回答目标格子、交还飞弹的等待。
 * 有些法杖的效果在 fx 里或者要先算弹道，只调 onZap 取不到。
 */
export function castWand(scene: Scene, wand: Wand, cell: number): void {
  wand.identify();
  const { backpack } = scene.hero.belongings;
  if (!backpack.items.includes(wand)) {
    wand.collect(backpack);
  }
  scene.questions.length = 0;
  wand.execute(scene.hero, 'ZAP');
  const question = scene.questions.at(-1);
  if (question === undefined) {
    throw new Error('castWand：没有请玩家选格子。');
  }
  scene.events.length = 0;
  answerQuestion(question.id, { cell });
  settle(scene);
}

/** 强化等级 0 到 10。 */
export const UPGRADE_LEVELS: readonly number[] = Array.from({ length: 11 }, (_, i) => i);

/** 第 1 到 26 层。 */
export const DEPTHS: readonly number[] = Array.from({ length: 26 }, (_, i) => i + 1);

/** 按层数或强化等级重复取数。at 是层数或等级。 */
export function over<T>(
  values: readonly number[],
  take: (at: number) => T,
): { readonly at: number; readonly value: T }[] {
  return values.map((at) => ({ at, value: take(at) }));
}

/** over 的结果里数值是不是变过。 */
export function varies<T>(series: readonly { readonly value: T }[]): boolean {
  return new Set(series.map(({ value }) => JSON.stringify(value))).size > 1;
}
