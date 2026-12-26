// 规则代码照原版写 enemy.sprite.flash()。这个类属于逻辑，每个方法只发一条事件，不画图，也不保存坐标、动画和是否可见，
// 见 [角色的 sprite](/docs/architecture/logic-core.md#角色的-sprite)。画图的那一半在 src/render/。
// 对应 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#CharSprite,place,showStatus,idle,move,interruptMotion,attack,operate,zap,turnTo,jump,die,burst,bloodBurstA,flash,add,remove,showAlert,hideAlert)。
// 方法名照原版，每个方法和原版哪几个方法有关，见 [CharSprite 的方法](/docs/research/original/common-logic-parts.md#charsprite-的方法)。
// 1.9.2a 的改动见 [Pushing.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/Pushing.java#act)、[ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead,Mirroring)。

import type {
  Amount,
  CharRef,
  CharState,
  GameEvent,
  ItemLook,
  ParticleName,
  Tone,
} from '@logic/GameEvent';
import type { FormatArgument } from '@shared/Utils';
import { notify } from '@logic/outside';
import { onReset } from '@logic/reset';
import { interruptMove, isMoving, waitFor, waitForMove } from '@logic/waits';
import { Utils } from '@shared/Utils';

// CharSprite 要从角色读的数据，和动画放完以后要调用的方法。由 Char 实现。
export interface SpriteOwner {
  readonly pos: number;
  readonly HT: number;
  onAttackComplete(): void;
  onOperateComplete(): void;
}

type EventOf<K extends GameEvent['kind']> = Extract<GameEvent, { readonly kind: K }>;
type Part = 'area' | 'center' | 'above';

let lastRef: CharRef = 0;

onReset(() => {
  lastRef = 0;
});

export class CharSprite {
  // 画面用的角色编号，不进存档。不能用 Actor.id()，调用它会改变规则。
  readonly ref: CharRef;
  private readonly ch: SpriteOwner;
  private erased = false;

  constructor(ch: SpriteOwner) {
    lastRef += 1;
    this.ref = lastRef;
    this.ch = ch;
  }

  // 对应原版的 parent 不是空：只有 vanish 会立刻把精灵从层里拿掉，die 和 fall 要等动画放完。
  get hasParent(): boolean {
    return !this.erased;
  }

  // 查等待表，角色身上不记。
  get isMoving(): boolean {
    return isMoving(this.ref);
  }

  // ---- 动作

  // 只发事件，不调用 ch.onMotionComplete()：规则代码要用 Char.startMove，由它接着调用。
  move(from: number, to: number): void {
    notify({ kind: 'move', char: this.ref, from, to, wait: waitForMove(this.ref) });
  }

  // 只让 isMoving 变成假，不发事件。调用它的地方接着会调用 place，画面看到 place 就停下移动。
  interruptMotion(): void {
    interruptMove(this.ref);
  }

  // 放完以后调用 ch.onAttackComplete()；给了 then 时只执行 then。
  attack(cell: number, then?: () => void): void {
    this.act(
      'attack',
      cell,
      then ??
        (() => {
          this.ch.onAttackComplete();
        }),
    );
  }

  // 放完以后调用 ch.onOperateComplete()。
  operate(cell: number): void {
    this.act('operate', cell, () => {
      this.ch.onOperateComplete();
    });
  }

  // 主动搜索用：放同样的动作，但不等，放完也不通知。
  operateWithoutWaiting(cell: number): void {
    this.act('operate', cell);
  }

  // 投掷和用法杖的抬手动作不写 then，不等。萨满和术士写 then，击中以后执行。
  zap(cell: number, then?: () => void): void {
    this.act('zap', cell, then);
  }

  // 只有英雄用。放完以后调用 ch.onOperateComplete()。
  read(): void {
    this.act('read', this.ch.pos, () => {
      this.ch.onOperateComplete();
    });
  }

  // 只有软泥怪用。
  pumpUp(): void {
    this.act('pumpUp', this.ch.pos);
  }

  private act(pose: EventOf<'act'>['pose'], cell: number, then?: () => void): void {
    const event = { kind: 'act', char: this.ref, pose, cell } as const;
    notify(then === undefined ? event : { ...event, wait: waitFor(then) });
  }

  jump(from: number, to: number, then: () => void): void {
    notify({ kind: 'jump', char: this.ref, from, to, wait: waitFor(then) });
  }

  // 被推开、交换位置用。seconds 是从 from 滑到 to 的秒数。
  // fadesIn 是真时，滑动的同时从透明渐渐显出来。
  slide(from: number, to: number, seconds: number, then: () => void, fadesIn = false): void {
    const event = {
      kind: 'slide',
      char: this.ref,
      from,
      to,
      seconds,
      wait: waitFor(then),
    } as const;
    notify(fadesIn ? { ...event, fadesIn } : event);
  }

  // fadeIn 是淡入的秒数，不写表示直接出现。
  place(cell: number, fadeIn?: number): void {
    const event = { kind: 'place', char: this.ref, cell } as const;
    notify(fadeIn === undefined ? event : { ...event, fadeIn });
  }

  // 镜像出场前：朝向和 other 一样，变成全透明，等着滑动时渐渐显出来。
  mirror(other: CharSprite): void {
    notify({ kind: 'mirror', char: this.ref, of: other.ref });
  }

  turnTo(from: number, to: number): void {
    notify({ kind: 'turn', char: this.ref, from, to });
  }

  idle(): void {
    notify({ kind: 'idle', char: this.ref });
  }

  // 原版直接给 sprite.visible 赋值的地方，只有英雄用。
  show(on: boolean): void {
    notify({ kind: 'shown', char: this.ref, on });
  }

  // ---- 消失

  // 放死亡动画。
  die(): void {
    notify({ kind: 'charRemoved', char: this.ref, how: 'die' });
  }

  // 立刻消失，原版是 killAndErase。
  vanish(): void {
    this.erased = true;
    notify({ kind: 'charRemoved', char: this.ref, how: 'vanish' });
  }

  // 掉进深坑。
  fall(): void {
    notify({ kind: 'charRemoved', char: this.ref, how: 'fall' });
  }

  // ---- 样子和持续的状态

  showAlert(): void {
    notify({ kind: 'alert', char: this.ref, on: true });
  }

  hideAlert(): void {
    notify({ kind: 'alert', char: this.ref, on: false });
  }

  // 只有英雄用。原版自己去读护甲的等级，这里由调用方传。
  updateArmor(tier: number): void {
    notify({ kind: 'armor', char: this.ref, tier });
  }

  // 只有英雄用，对应 1.9.2a 的 HeroSprite.updateTexture：换一张职业图。原版自己读变装状态决定用哪张，这里由调用方传。
  updateTexture(sheet: string): void {
    notify({ kind: 'texture', char: this.ref, sheet });
  }

  // 只有英雄用。和原版一样把参数原样返回，调用方拿它决定速度。
  sprint(on: boolean): boolean {
    notify({ kind: 'sprint', char: this.ref, on });
    return on;
  }

  add(state: CharState): void {
    notify({ kind: 'state', char: this.ref, state, on: true });
  }

  remove(state: CharState): void {
    notify({ kind: 'state', char: this.ref, state, on: false });
  }

  flash(): void {
    notify({ kind: 'flash', char: this.ref });
  }

  // ---- 飘字和特效

  // 没有参数时不格式化，文本里的百分号原样保留。
  showStatus(tone: Tone, text: string, ...args: FormatArgument[]): void {
    const filled = args.length > 0 ? Utils.format(text, ...args) : text;
    notify({ kind: 'text', char: this.ref, text: filled, tone });
  }

  // 原版的 emitter().burst(…)；part 写 center 是 centerEmitter()，写 above 是头顶。一次放完。
  // 原版的 sprite.burst(颜色, 个数) 在这里叫 splash。
  burst(name: ParticleName, count: Amount, part: Part = 'area'): void {
    this.start(name, 0, count, part);
  }

  // 原版的 emitter().start(…)：每隔 interval 秒放一个。
  start(name: ParticleName, interval: number, count: Amount, part: Part = 'area'): void {
    notify({ kind: 'particles', at: { char: this.ref, part }, name, count, interval });
  }

  // 原版的 burst(颜色, 个数)：从角色中心溅开的液滴。narrow 是真时溅开的方向更窄，流血用。
  splash(color: EventOf<'splash'>['color'], count: number, narrow = false): void {
    const event = { kind: 'splash', at: { char: this.ref, part: 'center' }, count, color } as const;
    notify(narrow ? { ...event, narrow } : event);
  }

  // 挨打时溅血，from 是攻击者的 sprite。
  bloodBurstA(from: CharSprite, damage: number): void {
    notify({ kind: 'bleed', char: this.ref, from: from.ref, damage, maxHp: this.ch.HT });
  }

  rays(count: number, color: number, additive: boolean): void {
    notify({ kind: 'rays', at: { char: this.ref, part: 'center' }, count, color, additive });
  }

  spellIcon(icon: EventOf<'spellIcon'>['icon']): void {
    notify({ kind: 'spellIcon', char: this.ref, icon });
  }

  enchanting(look: ItemLook): void {
    notify({ kind: 'enchanting', char: this.ref, look });
  }

  deathRay(to: number): void {
    notify({ kind: 'deathRay', char: this.ref, to });
  }
}
