// 覆盖：[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#TICK,time,id,spend,postpone,cooldown,diactivate,TIME,ID,storeInBundle,restoreFromBundle,all,current,ids,now,chars,clear,fixTime,init,occupyCell,freeCell,next,process,add,addDelayed,remove,findChar,findById)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Char } from '@logic/actors/Char';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { Dungeon } from '@logic/Dungeon';
import { Statistics } from '@logic/Statistics';
import { fillCharClasses, OpenLevel } from '@logic/testing/actors';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { clearWaits } from '@logic/waits';
import { Bundle } from '@platform/Bundle';

let log: string[] = [];

// 每次行动记下名字，花一段时间；result 决定要不要停下来等。
class Walker extends Actor {
  result = true;
  acted: () => void = () => {};

  constructor(
    readonly name: string,
    readonly step = 1,
  ) {
    super();
  }

  override act(): boolean {
    log.push(this.name);
    this.spend(this.step);
    this.acted();
    return this.result;
  }
}

class Walking extends Char {
  override act(): boolean {
    log.push(this.name);
    this.spend(1);
    return false;
  }
}

class CountingBuff extends Buff {
  added = 0;

  override onAdd(): void {
    this.added += 1;
  }
}

// 行动到 count 次就停下来等，防止一直循环。
function stopAfter(actor: Walker, count: number): void {
  actor.acted = () => {
    actor.result = log.length < count;
  };
}

beforeEach(() => {
  log = [];
  resetLogic({ seed: 1, output: new FakeView() });
  fillCharClasses();
  Dungeon.level = new OpenLevel();
  Dungeon.hero = new Hero();
});

describe('谁先行动', () => {
  test('时间早的先行动', () => {
    const slow = new Walker('slow', 3);
    const fast = new Walker('fast', 1);
    for (const actor of [slow, fast]) {
      stopAfter(actor, 6);
      Actor.add(actor);
    }
    Actor.process();
    expect(log).toEqual(['slow', 'fast', 'fast', 'fast', 'slow', 'fast']);
  });

  test('时间相同时，先加入的先行动', () => {
    for (const name of ['a', 'b', 'c']) {
      const actor = new Walker(name);
      stopAfter(actor, 6);
      Actor.add(actor);
    }
    Actor.process();
    expect(log).toEqual(['a', 'b', 'c', 'a', 'b', 'c']);
  });

  test('进入关卡时英雄最先行动，即使时间相同', () => {
    const early = new Walker('early');
    Actor.add(early);
    stopAfter(early, 1);
    const hero = Dungeon.hero;
    hero.spriteOrNull = new CharSprite(hero);
    hero.act = () => {
      log.push('hero');
      return false;
    };
    Actor.init();
    Actor.process();
    expect(log).toEqual(['hero']);
  });

  test('init 不加上英雄自己剩下的时间以外的东西', () => {
    const hero = Dungeon.hero;
    hero.spend(2);
    Actor.init();
    expect(hero.cooldown()).toBe(2);
  });

  test('延迟是负数的插到最前面，now 会变小', () => {
    const first = new Walker('first', 5);
    first.result = false;
    Actor.add(first);
    Actor.process();
    const pushed = new Walker('pushed', 0);
    pushed.result = false;
    Actor.addDelayed(pushed, -1);
    Actor.addDelayed(new Walker('other'), -0.5);
    first.next();
    Actor.process();
    expect(log).toEqual(['first', 'pushed']);
    expect(first.cooldown()).toBe(6);
  });

  test('停用的不会被选中，也不会让循环一直转', () => {
    const actor = new Walker('off');
    Actor.add(actor);
    actor.diactivate();
    Actor.process();
    expect(log).toEqual([]);
    expect(Actor.all().has(actor)).toBe(true);
  });
});

describe('停下来等', () => {
  test('返回假以后一直等，直到它自己调用 next', () => {
    const a = new Walker('a', 2);
    const b = new Walker('b', 2);
    a.result = false;
    b.result = false;
    Actor.add(a);
    Actor.add(b);
    Actor.process();
    Actor.process();
    expect(log).toEqual(['a']);
    b.next();
    Actor.process();
    expect(log).toEqual(['a']);
    a.next();
    Actor.process();
    expect(log).toEqual(['a', 'b']);
  });

  test('返回假但已经调过 next，这一次停下，下一次接着走', () => {
    const a = new Walker('a');
    a.result = false;
    a.acted = () => {
      a.next();
    };
    Actor.add(a);
    Actor.process();
    expect(log).toEqual(['a']);
    Actor.process();
    expect(log).toEqual(['a', 'a']);
  });

  test('轮到的角色还在移动，就等移动放完', () => {
    const ch = new Walking();
    ch.name = 'ch';
    ch.spriteOrNull = new CharSprite(ch);
    Actor.add(ch);
    ch.sprite.move(0, 1);
    Actor.process();
    expect(log).toEqual([]);
    clearWaits();
    Actor.process();
    expect(log).toEqual(['ch']);
  });

  test('没有登场的角色参加回合时抛错', () => {
    Actor.add(new Walking());
    expect(() => {
      Actor.process();
    }).toThrow('sprite');
  });

  test('英雄死了以后，每次只有一个行动', () => {
    Dungeon.hero.HP = 0;
    Actor.add(new Walker('a'));
    Actor.add(new Walker('b'));
    Actor.process();
    expect(log).toEqual(['a']);
    Actor.process();
    expect(log).toEqual(['a', 'b']);
  });
});

describe('时间', () => {
  test('postpone 只往后推，不往前拉', () => {
    const actor = new Walker('a');
    Actor.add(actor);
    actor.postpone(3);
    expect(actor.cooldown()).toBe(3);
    actor.postpone(2);
    expect(actor.cooldown()).toBe(3);
    actor.spend(-1);
    expect(actor.cooldown()).toBe(2);
  });

  test('postpone 从现在的时刻起算', () => {
    const later = new Walker('later');
    vi.spyOn(later, 'act').mockReturnValue(false);
    Actor.addDelayed(later, 10);
    Actor.process();
    const actor = new Walker('a');
    Actor.add(actor);
    actor.spend(-3);
    actor.postpone(2);
    expect(actor.cooldown()).toBe(2);
  });

  test('加入时把现在的时刻加到原有的时间上', () => {
    const clock = new Walker('clock', 5);
    clock.result = false;
    Actor.add(clock);
    Actor.process();
    clock.next();
    Actor.process();
    // 现在的时刻是 5。
    const late = new Walker('late');
    late.spend(2);
    Actor.add(late);
    expect(late.cooldown()).toBe(2);
    const later = new Walker('later');
    Actor.addDelayed(later, 3);
    expect(later.cooldown()).toBe(3);
    Actor.add(later);
    expect(later.cooldown()).toBe(3);
  });

  test('fixTime 让最早的变成 0，英雄在场时累计总时长', () => {
    const clock = new Walker('clock', 5);
    clock.result = false;
    Actor.add(clock);
    Actor.process();
    clock.next();
    Actor.process();
    const other = new Walker('other');
    Actor.addDelayed(other, 1);
    Actor.fixTime();
    expect(Statistics.duration).toBe(0);
    expect(other.cooldown()).toBe(0);
    expect(clock.cooldown()).toBe(4);

    Actor.add(Dungeon.hero);
    clock.next();
    Actor.remove(other);
    Dungeon.hero.spend(10);
    Actor.process();
    Actor.fixTime();
    expect(Statistics.duration).toBe(4);
  });

  test('停用的经过 fixTime、存档和恢复，还是停用', () => {
    const actor = new Walker('off');
    Actor.add(actor);
    Actor.addDelayed(new Walker('on', 100), 5);
    actor.diactivate();
    Actor.fixTime();
    const bundle = new Bundle();
    actor.storeInBundle(bundle);
    const restored = new Walker('restored');
    restored.restoreFromBundle(bundle);
    expect(restored.cooldown()).toBe(Number.MAX_VALUE);
  });
});

describe('加入、移除和查找', () => {
  test('加入时先分配过编号的才查得到', () => {
    const before = new Walker('before');
    expect(before.id()).toBe(1);
    Actor.add(before);
    expect(Actor.findById(1)).toBe(before);

    const after = new Walker('after');
    Actor.add(after);
    expect(after.id()).toBe(2);
    expect(after.id()).toBe(2);
    expect(Actor.findById(2)).toBeNull();

    Actor.remove(before);
    expect(Actor.findById(1)).toBeNull();
    expect(Actor.all().has(before)).toBe(false);
  });

  test('编号存进存档，恢复以后不变', () => {
    const actor = new Walker('a');
    actor.id();
    actor.spend(2);
    const bundle = new Bundle();
    actor.storeInBundle(bundle);
    expect(bundle.toString()).toBe('{"time":2,"id":1}');
    const restored = new Walker('b');
    restored.restoreFromBundle(bundle);
    Actor.add(restored);
    expect(Actor.findById(1)).toBe(restored);
    expect(restored.cooldown()).toBe(2);
  });

  test('移除 null 什么也不做', () => {
    expect(() => {
      Actor.remove(null);
    }).not.toThrow();
  });

  test('加入角色时，身上的状态也加入，但不改时间，并再调用一次 onAdd', () => {
    const clock = new Walker('clock', 5);
    clock.result = false;
    Actor.add(clock);
    Actor.process();
    clock.next();
    Actor.process();

    const ch = new Walking();
    const buff = new CountingBuff();
    buff.attachTo(ch);
    expect(buff.added).toBe(1);
    expect(buff.cooldown()).toBe(0);
    Actor.add(ch);
    expect(buff.added).toBe(2);
    expect(buff.cooldown()).toBe(0);

    Actor.clear();
    Actor.add(ch);
    expect(Actor.all()).toEqual(new Set([ch, buff]));
  });

  test('移除角色时，身上的状态一起移除', () => {
    const ch = new Walking();
    ch.spriteOrNull = new CharSprite(ch);
    Actor.add(ch);
    Buff.affect(ch, Cripple, 3);
    expect(Actor.all().size).toBe(2);
    Actor.remove(ch);
    expect(Actor.all().size).toBe(0);
  });

  test('格子上的角色只在选行动者时更新', () => {
    const ch = new Walking();
    ch.pos = 10;
    ch.spriteOrNull = new CharSprite(ch);
    Actor.add(ch);
    expect(Actor.findChar(10)).toBe(ch);
    ch.pos = 11;
    expect(Actor.findChar(10)).toBe(ch);
    expect(Actor.findChar(11)).toBeNull();
    Actor.process();
    expect(Actor.findChar(10)).toBeNull();
    expect(Actor.findChar(11)).toBe(ch);
  });

  test('occupyCell 和 freeCell 单独改一格，格子越界时抛错', () => {
    const ch = new Walking();
    ch.pos = 7;
    Actor.occupyCell(ch);
    expect(Actor.findChar(7)).toBe(ch);
    Actor.freeCell(7);
    expect(Actor.findChar(7)).toBeNull();
    expect(() => Actor.findChar(-1)).toThrow(RangeError);
    expect(() => {
      Actor.freeCell(1024);
    }).toThrow(RangeError);
  });

  test('clear 清空一切并把时刻归零，但不清正在行动的', () => {
    const a = new Walker('a', 5);
    a.id();
    a.result = false;
    Actor.add(a);
    Actor.process();
    a.next();
    Actor.process();
    const ch = new Walking();
    ch.pos = 3;
    Actor.occupyCell(ch);
    Actor.clear();
    expect(Actor.all().size).toBe(0);
    expect(Actor.findById(1)).toBeNull();
    expect(Actor.findChar(3)).toBeNull();
    const b = new Walker('b');
    b.result = false;
    Actor.add(b);
    expect(b.cooldown()).toBe(0);
    Actor.process();
    expect(log).toEqual(['a', 'a']);
    Actor.init();
    Actor.remove(Dungeon.hero);
    Actor.process();
    expect(log).toEqual(['a', 'a', 'b']);
  });

  test('init 加入关卡里的怪物', () => {
    Actor.init();
    expect([...Actor.all()]).toEqual([Dungeon.hero, ...Dungeon.hero.buffs()]);
  });

  test('一个标准回合是 1', () => {
    expect(Actor.TICK).toBe(1);
  });
});
