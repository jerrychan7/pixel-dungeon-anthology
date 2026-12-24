// 五个首领和它们召出的部件。数值从造出来的对象读，阶段和招式靠摆出那个场面试调用。

import { DM300 } from '@logic/actors/mobs/DM300';
import { Goo } from '@logic/actors/mobs/Goo';
import { King, Undead } from '@logic/actors/mobs/King';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Tengu } from '@logic/actors/mobs/Tengu';
import { BurningFist, Larva, RottingFist, Yog } from '@logic/actors/mobs/Yog';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { writableGrid } from '@logic/levels/LevelGrid';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { Terrain } from '@logic/levels/Terrain';
import { firstDepth, hitChance, referenceScene } from '../core/hit-chance';
import { buffsOn, cellAt } from '../core/measure';
import { openScene, place, type Scene } from '../core/scene';
import type { Range } from '../core/types';
import { bounds, chanceThat, observe, rangeOf, walk } from '../core/walk';
import { field, has, numberField, round } from './tools';

/** 首领和部件，按出现的先后。 */
export const BOSS_IDS = [
  'actors.mobs.Goo',
  'actors.mobs.Tengu',
  'actors.mobs.DM300',
  'actors.mobs.King',
  'actors.mobs.King.Undead',
  'actors.mobs.Yog',
  'actors.mobs.Yog.RottingFist',
  'actors.mobs.Yog.BurningFist',
  'actors.mobs.Yog.Larva',
] as const;

export type BossId = (typeof BOSS_IDS)[number];

export interface BossStats {
  readonly id: string;
  readonly depth: number;
  readonly health: number;
  readonly experience: number;
  readonly armorMax: number;
  /** 不攻击的首领是 null。 */
  readonly damage: Range | null;
  readonly hitsYou: number | null;
  readonly youHit: number;
  readonly flying: boolean;
  readonly resists: readonly string[];
  readonly immune: readonly string[];
}

const BOSSES: Readonly<Record<BossId, () => Mob>> = {
  'actors.mobs.Goo': () => new Goo(),
  'actors.mobs.Tengu': () => new Tengu(),
  'actors.mobs.DM300': () => new DM300(),
  'actors.mobs.King': () => new King(),
  'actors.mobs.King.Undead': () => new Undead(),
  'actors.mobs.Yog': () => new Yog(),
  'actors.mobs.Yog.RottingFist': () => new RottingFist(),
  'actors.mobs.Yog.BurningFist': () => new BurningFist(),
  'actors.mobs.Yog.Larva': () => new Larva(),
};

function classIds(classes: ReadonlySet<unknown>): string[] {
  return [...classes].map((cl) => {
    if (typeof cl !== 'function') {
      throw new TypeError('抗性和免疫表里应该是类。');
    }
    return idOfClass(cl);
  });
}

function stats(id: BossId): BossStats {
  const depth = firstDepth(id);
  if (depth === null) {
    throw new Error(`${id} 没有固定层数。`);
  }
  const { hero } = referenceScene(depth);
  const mob = BOSSES[id]();
  // 没发现英雄时闪避值是 0。
  mob.enemySeen = true;
  // 身体不动、不攻击的首领只有尤格。
  const attacks = id !== 'actors.mobs.Yog';
  return {
    id,
    depth,
    health: mob.HT,
    experience: numberField(mob, 'EXP'),
    armorMax: mob.dr(),
    damage: attacks
      ? bounds(
          () => mob,
          (one) => one.damageRoll(),
        )
      : null,
    hitsYou: attacks ? round(hitChance(mob.attackSkill(hero), hero.defenseSkill(mob))) : null,
    youHit: round(hitChance(hero.attackSkill(mob), mob.defenseSkill(hero))),
    flying: mob.flying,
    resists: classIds(mob.resistances()),
    immune: classIds(mob.immunities()),
  };
}

// 英雄在中间，首领在右边 distance 格。
function facing<T extends Mob>(make: () => T, distance: number, depth: number) {
  const scene = openScene({ depth });
  Dungeon.depth = depth;
  const mob = place(make(), cellAt(scene, distance));
  mob.enemySeen = true;
  mob.enemy = scene.hero;
  return { scene, mob, hero: scene.hero };
}

// 一次攻击附带某种状态的概率和持续时间。
function onHit(make: () => Mob, buff: string, depth: number) {
  const result = walk(
    () => facing(make, 1, depth),
    ({ mob, hero }) => {
      mob.attackProc(hero, 1);
      return buffsOn(hero).find((one) => one.id === buff)?.turns ?? (has(hero, buff) ? -1 : 0);
    },
  );
  const turns = result.outcomes.map(({ value }) => value).filter((value) => value > 0);
  return {
    chance: round(chanceThat(result, (value) => value !== 0)),
    turns: turns.length > 0 ? Math.max(...turns) : null,
  };
}

// 站在水里行动一次回多少生命。
function waterHealing(make: () => Mob, depth: number): number {
  return observe(
    () => {
      const made = facing(make, 3, depth);
      writableGrid.water[made.mob.pos] = true;
      made.mob.HP = made.mob.HT - 10;
      return made;
    },
    ({ mob }) => {
      const before = mob.HP;
      mob.act();
      return mob.HP - before;
    },
  ).value;
}

function goo() {
  const depth = 5;
  const pumpChance = chanceThat(
    walk(
      () => facing(() => new Goo(), 1, depth),
      ({ mob, hero }) => {
        mob.doAttack(hero);
        return field(mob, 'pumpedUp') === true;
      },
    ),
    (pumped) => pumped,
  );
  const prepare = () => {
    const made = facing(() => new Goo(), 1, depth);
    Reflect.set(made.mob, 'pumpedUp', true);
    return made;
  };
  const { hero } = referenceScene(depth);
  const mob = new Goo();
  Reflect.set(mob, 'pumpedUp', true);
  const chanceWith = (jumped: boolean): number => {
    Reflect.set(mob, 'jumped', jumped);
    return round(hitChance(mob.attackSkill(hero), hero.defenseSkill(mob)));
  };
  // 蓄力花掉几回合。
  const charging = facing(() => new Goo(), 1, depth);
  const before = charging.mob.cooldown();
  observe(
    () => charging,
    ({ mob: one, hero: target }) => one.doAttack(target),
    'min',
  );
  return {
    pumpTurns: charging.mob.cooldown() - before,
    pumpChance: round(pumpChance),
    pumpedDamage: bounds(prepare, ({ mob: one }) => one.damageRoll()),
    pumpedHit: chanceWith(false),
    jumpHit: chanceWith(true),
    ooze: onHit(() => new Goo(), 'actors.buffs.Ooze', depth),
    healing: waterHealing(() => new Goo(), depth),
  };
}

function tengu() {
  openScene({ depth: 10 });
  // 每攻击这么多次，贴身时就跳走一次。
  return { attacksBeforeJump: numberField(new Tengu(), 'timeToJump') };
}

function dm300() {
  const depth = 15;
  // 移动一步：抖落的石头可能砸中旁边的人；踩到失效陷阱时修复自己。
  const step = (missing: number, onTrap: boolean) => () => {
    const made = facing(() => new DM300(), 2, depth);
    const to = cellAt(made.scene, 1);
    made.scene.level.map[to] = onTrap ? Terrain.INACTIVE_TRAP : Terrain.EMPTY;
    made.mob.HP = made.mob.HT - missing;
    return { ...made, to };
  };
  const rocks = walk(step(0, false), ({ mob, hero, to }) => {
    mob.move(to);
    return buffsOn(hero).find((one) => one.id === 'actors.buffs.Paralysis')?.turns ?? 0;
  });
  const missing = 50;
  const repaired = rangeOf(
    walk(step(missing, true), ({ mob, to }) => {
      const before = mob.HP;
      mob.move(to);
      return mob.HP - before;
    }),
  );
  return {
    rockChance: round(chanceThat(rocks, (turns) => turns > 0)),
    rockTurns: rangeOf(rocks).max,
    // 取数时缺这么多生命，记下实际回复的范围。
    repairMissing: missing,
    repair: repaired,
  };
}

function king() {
  openScene({ depth: 20 });
  const boss = new King();
  const size = field(boss, 'maxArmySize');
  if (typeof size !== 'function') {
    throw new TypeError('King.maxArmySize 不是方法。');
  }
  const army: { from: number; to: number; count: number }[] = [];
  for (let health = boss.HT; health > 0; health -= 1) {
    boss.HP = health;
    const count = Number(Reflect.apply(size, boss, []));
    const last = army.at(-1);
    if (last !== undefined && last.count === count) {
      last.from = health;
    } else {
      army.push({ from: health, to: health, count });
    }
  }
  return { army };
}

function undead() {
  return { paralysis: onHit(() => new Undead(), 'actors.buffs.Paralysis', 20) };
}

// 尤格挨打时实际掉的生命占打出伤害的比例。
function yogShare(fists: number): number {
  const scene = openScene({ depth: 25 });
  const yog = place(new Yog(), cellAt(scene, 3));
  for (let i = 0; i < fists; i += 1) {
    if (i % 2 === 0) {
      new RottingFist();
    } else {
      new BurningFist();
    }
  }
  const dealt = 100;
  yog.damage(dealt, {});
  return (yog.HT - yog.HP) / dealt;
}

function yog() {
  const spawn = walk(
    () => facing(() => new Yog(), 3, 25),
    ({ mob, hero, scene }) => {
      mob.defenseProc(hero, 1);
      return [...scene.level.mobs].some((one) => one instanceof Larva);
    },
  );
  return {
    damageShare: [2, 1, 0].map((fists) => ({ fists, share: yogShare(fists) })),
    // 战斗中途读档，拳头数目没有清零，两只会记成四只。
    reloadedShare: yogShare(4),
    larvaChance: round(chanceThat(spawn, (spawned) => spawned)),
  };
}

function burningFist() {
  const depth = 25;
  const { hero } = referenceScene(depth);
  const fist = new BurningFist();
  // 隔着距离的攻击按魔法算命中；伤害和贴身时一样，见 stats 里的 damage。
  return {
    rangedHit: round(hitChance(fist.attackSkill(hero), hero.defenseSkill(fist), true)),
  };
}

function rottingFist() {
  return {
    ooze: onHit(() => new RottingFist(), 'actors.buffs.Ooze', 25),
    healing: waterHealing(() => new RottingFist(), 25),
  };
}

export function collectBosses() {
  const special = {
    'actors.mobs.Goo': goo(),
    'actors.mobs.Tengu': tengu(),
    'actors.mobs.DM300': dm300(),
    'actors.mobs.King': king(),
    'actors.mobs.King.Undead': undead(),
    'actors.mobs.Yog': yog(),
    'actors.mobs.Yog.RottingFist': rottingFist(),
    'actors.mobs.Yog.BurningFist': burningFist(),
    'actors.mobs.Yog.Larva': {},
  };
  const table: Record<BossId, BossStats> = {
    'actors.mobs.Goo': stats('actors.mobs.Goo'),
    'actors.mobs.Tengu': stats('actors.mobs.Tengu'),
    'actors.mobs.DM300': stats('actors.mobs.DM300'),
    'actors.mobs.King': stats('actors.mobs.King'),
    'actors.mobs.King.Undead': stats('actors.mobs.King.Undead'),
    'actors.mobs.Yog': stats('actors.mobs.Yog'),
    'actors.mobs.Yog.RottingFist': stats('actors.mobs.Yog.RottingFist'),
    'actors.mobs.Yog.BurningFist': stats('actors.mobs.Yog.BurningFist'),
    'actors.mobs.Yog.Larva': stats('actors.mobs.Yog.Larva'),
  };
  return { stats: table, special };
}

// 给掉落取数用：一层能让首领正常死掉的场地。软泥怪死时要求当前层是下水道首领层。
export function bossFloor(scene: Scene, depth: number): void {
  Dungeon.depth = depth;
  if (depth === 5) {
    const level = new SewerBossLevel();
    Object.assign(level, {
      map: scene.level.map,
      mobs: scene.level.mobs,
      heaps: scene.level.heaps,
      plants: scene.level.plants,
      blobs: scene.level.blobs,
    });
    Dungeon.level = level;
  }
}

export { BOSSES };
