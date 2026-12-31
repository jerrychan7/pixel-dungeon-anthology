// 对应 [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#Actor,TICK,time,id,act,spend,postpone,cooldown,diactivate,onAdd,onRemove,TIME,ID,storeInBundle,restoreFromBundle,all,current,ids,now,chars,clear,fixTime,init,occupyCell,freeCell,next,process,add,addDelayed,remove,findChar,findById)。
// 私有的 add(actor, time) 在这里叫 addAt；process 里选出下一个行动者的部分单独写成 selectNext。

import type { Char } from '@logic/actors/Char';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { at, setAt } from '@shared/at';
import { SparseArray } from '@shared/SparseArray';

const TIME = 'time';
const ID = 'id';

export abstract class Actor implements Bundlable {
  static readonly TICK = 1;

  // 参加回合的全部对象，按加入的先后。
  private static readonly allValue = new Set<Actor>();
  // 正在行动、还没有结束的对象。
  private static current: Actor | null = null;
  private static readonly ids = new SparseArray<Actor>();
  private static now = 0;
  // 每一格上的角色。只在选行动者时重填，直接改了角色的 pos 以后，这里还是旧的。
  private static readonly chars: (Char | null)[] = Array.from(
    { length: LevelGrid.LENGTH },
    () => null,
  );

  // 下一次行动的时刻。
  private time = 0;
  private idValue = 0;

  static {
    onReset(() => {
      Actor.clear();
      Actor.current = null;
    });
  }

  // 返回 true：马上选下一个。返回 false：这次 process 结束；没有调过 next 的话，一直等到 next。
  abstract act(): boolean;

  spend(time: number): void {
    this.time += time;
  }

  postpone(time: number): void {
    if (this.time < Actor.now + time) {
      this.time = Actor.now + time;
    }
  }

  cooldown(): number {
    return this.time - Actor.now;
  }

  diactivate(): void {
    this.time = Number.MAX_VALUE;
  }

  next(): void {
    if (Actor.current === this) {
      Actor.current = null;
    }
  }

  // 第一次调用时才分配编号，会改变规则，只能在原版调用的地方调用。
  id(): number {
    if (this.idValue <= 0) {
      let max = 0;
      for (const actor of Actor.allValue) {
        max = Math.max(max, actor.idValue);
      }
      // 不登记进 ids，和原版一样：已经加入行动者的，findById 找不到它。
      this.idValue = max + 1;
    }
    return this.idValue;
  }

  onAdd(): void {}

  onRemove(): void {}

  isChar(): this is Char {
    return false;
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put(TIME, this.time);
    bundle.put(ID, this.idValue);
  }

  restoreFromBundle(bundle: Bundle): void {
    this.time = bundle.getFloat(TIME);
    this.idValue = bundle.getInt(ID);
  }

  // 本层从进来起过了多少回合。原版没有这个方法，新加的只读查询。
  static elapsed(): number {
    return Actor.now;
  }

  static clear(): void {
    Actor.now = 0;

    Actor.chars.fill(null);
    Actor.allValue.clear();

    Actor.ids.clear();
  }

  static fixTime(): void {
    const hero = Dungeon.heroOrNull;
    if (hero !== null && Actor.allValue.has(hero)) {
      Statistics.duration += Actor.now;
    }

    let min = Number.MAX_VALUE;
    for (const actor of Actor.allValue) {
      min = Math.min(min, actor.time);
    }
    for (const actor of Actor.allValue) {
      actor.time -= min;
    }
    Actor.now = 0;
  }

  static init(): void {
    // 早一个最小的正数，所以大家的时间都是 0 时英雄先行动。
    Actor.addDelayed(Dungeon.hero, -Number.MIN_VALUE);

    for (const mob of Dungeon.level.mobs) {
      Actor.add(mob);
    }

    for (const blob of Dungeon.level.blobs.values()) {
      Actor.add(blob);
    }

    Actor.current = null;
  }

  static process(): void {
    if (Actor.current !== null) {
      return;
    }

    let doNext = true;
    while (doNext) {
      const actor = Actor.selectNext();
      if (actor === null) {
        doNext = false;
      } else if (actor.isChar() && actor.sprite.isMoving) {
        // 轮到的角色还在移动，等移动放完再选。
        Actor.current = null;
        doNext = false;
      } else {
        doNext = actor.act();
        if (doNext && !Dungeon.hero.isAlive()) {
          doNext = false;
          Actor.current = null;
        }
      }
    }
  }

  // 时间最早的成为 current；同样早的，先加入的先行动。顺便按现在的位置重填 chars。
  private static selectNext(): Actor | null {
    Actor.now = Number.MAX_VALUE;
    let first: Actor | null = null;

    Actor.chars.fill(null);

    for (const actor of Actor.allValue) {
      if (actor.time < Actor.now) {
        Actor.now = actor.time;
        first = actor;
      }

      if (actor.isChar()) {
        setAt(Actor.chars, actor.pos, actor);
      }
    }

    Actor.current = first;
    return first;
  }

  static add(actor: Actor): void {
    Actor.addAt(actor, Actor.now);
  }

  static addDelayed(actor: Actor, delay: number): void {
    Actor.addAt(actor, Actor.now + delay);
  }

  private static addAt(actor: Actor, time: number): void {
    if (Actor.allValue.has(actor)) {
      return;
    }

    if (actor.idValue > 0) {
      Actor.ids.put(actor.idValue, actor);
    }

    Actor.allValue.add(actor);
    actor.time += time;
    actor.onAdd();

    if (actor.isChar()) {
      setAt(Actor.chars, actor.pos, actor);
      // 直接放进去：不加 time，不登记编号，已经在里面的也再调用一次 onAdd，和原版一样。
      for (const buff of actor.buffs()) {
        Actor.allValue.add(buff);
        buff.onAdd();
      }
    }
  }

  static remove(actor: Actor | null): void {
    if (actor !== null) {
      Actor.allValue.delete(actor);
      actor.onRemove();

      if (actor.idValue > 0) {
        Actor.ids.remove(actor.idValue);
      }
    }
  }

  static occupyCell(ch: Char): void {
    setAt(Actor.chars, ch.pos, ch);
  }

  static freeCell(pos: number): void {
    setAt(Actor.chars, pos, null);
  }

  static findChar(pos: number): Char | null {
    return at(Actor.chars, pos);
  }

  static findById(id: number): Actor | null {
    return Actor.ids.get(id);
  }

  static all(): ReadonlySet<Actor> {
    return Actor.allValue;
  }
}
