// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act,ready,busy,spendAndNext,checkVisibleMobs,getCloser)。

import type { SmallScene } from '@logic/testing/small-level';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { Rat } from '@logic/actors/mobs/Rat';
import { Chasm } from '@logic/levels/features/Chasm';
import { writableGrid } from '@logic/levels/LevelGrid';
import { QuickSlot } from '@logic/QuickSlot';
import { registerAll } from '@logic/register-all';
import { eventsOf, HERO_POS, place, setScene } from '@logic/testing/small-level';
import { setAt } from '@shared/at';

const NEXT = HERO_POS + 1;

let scene: SmallScene;
let hero: Hero;

beforeEach(() => {
  scene = setScene();
  registerAll();
  hero = scene.hero;
  Buff.affect(hero, Regeneration);
  Buff.affect(hero, Hunger);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('轮到英雄', () => {
  test('瘫痪时丢掉正在做的事，花 1 回合让出去', () => {
    hero.paralysed = true;
    hero.curAction = new HeroActionMove(NEXT);
    const spend = vi.spyOn(hero, 'spend');
    const next = vi.spyOn(hero, 'next');
    expect(hero.act()).toBe(false);
    expect(hero.curAction).toBeNull();
    expect(spend).toHaveBeenCalledWith(Actor.TICK);
    expect(next).toHaveBeenCalled();
  });

  test('没事可做时停下等玩家：不花时间，不让出回合', () => {
    const next = vi.spyOn(hero, 'next');
    const idle = vi.spyOn(hero.sprite, 'idle');
    const cancel = vi.spyOn(QuickSlot, 'cancel');
    let result: boolean | undefined;
    const events = eventsOf(scene.view, () => {
      result = hero.act();
    });
    expect(result).toBe(false);
    expect(hero.ready).toBe(true);
    expect(events).toContainEqual({ kind: 'heroTurn' });
    expect(next).not.toHaveBeenCalled();
    expect(idle).toHaveBeenCalled();
    expect(cancel).toHaveBeenCalled();
  });

  test('睡到满血时：没满就花 1 回合接着睡', () => {
    hero.HP = 5;
    hero.restoreHealth = true;
    const spend = vi.spyOn(hero, 'spend');
    const next = vi.spyOn(hero, 'next');
    expect(hero.act()).toBe(false);
    expect(spend).toHaveBeenCalledWith(1);
    expect(next).toHaveBeenCalled();
    expect([hero.restoreHealth, hero.ready]).toEqual([true, false]);
  });

  test('睡满了就醒来等玩家', () => {
    hero.restoreHealth = true;
    hero.act();
    expect([hero.restoreHealth, hero.ready]).toEqual([false, true]);
  });

  test('有事可做时不再睡，也不接受操作', () => {
    hero.HP = 5;
    hero.restoreHealth = true;
    hero.ready = true;
    hero.curAction = new HeroActionMove(HERO_POS + 3);
    writableGrid.fieldOfView.fill(true);
    scene.level.visited.fill(true);
    hero.act();
    expect([hero.restoreHealth, hero.ready]).toEqual([false, false]);
  });

  test('看到新的敌人时打断，也不接着睡', () => {
    writableGrid.fieldOfView.fill(true);
    place(new Rat(), HERO_POS + 3);
    hero.HP = 5;
    hero.restoreHealth = true;
    hero.curAction = new HeroActionMove(HERO_POS - 3);
    hero.act();
    expect([hero.restoreHealth, hero.curAction, hero.ready]).toEqual([false, null, true]);
  });

  test('忙起来就不接受操作', () => {
    hero.ready = true;
    hero.busy();
    expect(hero.ready).toBe(false);
    hero.ready = true;
    const spend = vi.spyOn(hero, 'spend');
    const next = vi.spyOn(hero, 'next');
    hero.spendAndNext(2);
    expect(hero.ready).toBe(false);
    expect(spend).toHaveBeenCalledWith(2);
    expect(next).toHaveBeenCalled();
  });
});

describe('走近一步', () => {
  test('缠住时晃一下，走不了', () => {
    hero.rooted = true;
    let moved: boolean | undefined;
    const events = eventsOf(scene.view, () => {
      moved = hero.getCloser(NEXT);
    });
    expect(moved).toBe(false);
    expect(events).toEqual([{ kind: 'shake', strength: 1, seconds: 1 }]);
    expect(hero.pos).toBe(HERO_POS);
  });

  test('走到旁边的空格：花 1 除以速度的时间，画面跟着走', () => {
    vi.spyOn(hero, 'speed').mockReturnValue(2);
    const spend = vi.spyOn(hero, 'spend');
    const moved = vi.spyOn(hero, 'onMotionComplete');
    expect(hero.getCloser(NEXT)).toBe(true);
    expect(hero.pos).toBe(NEXT);
    expect(spend).toHaveBeenCalledWith(0.5);
    expect(moved).toHaveBeenCalled();
  });

  test.each<[boolean, boolean, boolean]>([
    [true, false, true],
    [false, true, true],
    [false, false, false],
  ])('旁边的格子能走 %s、怪物绕着走 %s：走得过去 %s', (passable, avoid, expected) => {
    setAt(writableGrid.passable, NEXT, passable);
    setAt(writableGrid.avoid, NEXT, avoid);
    const spend = vi.spyOn(hero, 'spend');
    expect(hero.getCloser(NEXT)).toBe(expected);
    expect(spend).toHaveBeenCalledTimes(expected ? 1 : 0);
  });

  test('旁边的格子上有角色时不走', () => {
    place(new Rat(), NEXT);
    expect(hero.getCloser(NEXT)).toBe(false);
    expect(hero.pos).toBe(HERO_POS);
  });

  test('旁边是深渊时先问要不要跳，不走过去', () => {
    setAt(writableGrid.pit, NEXT, true);
    const jump = vi.spyOn(Chasm, 'heroJump').mockImplementation(() => {});
    const interrupt = vi.spyOn(hero, 'interrupt');
    expect(hero.getCloser(NEXT)).toBe(false);
    expect(jump).toHaveBeenCalledWith(hero);
    expect(interrupt).toHaveBeenCalled();
    expect(hero.pos).toBe(HERO_POS);
  });

  test.each<[string, boolean, boolean, boolean]>([
    ['飞着过深渊', true, true, false],
    ['答应跳了', true, false, true],
    ['不是深渊', false, false, false],
  ])('%s：直接走过去', (_name, pit, flying, confirmed) => {
    setAt(writableGrid.pit, NEXT, pit);
    hero.flying = flying;
    Chasm.jumpConfirmed = confirmed;
    const jump = vi.spyOn(Chasm, 'heroJump').mockImplementation(() => {});
    expect(hero.getCloser(NEXT)).toBe(true);
    expect(jump).not.toHaveBeenCalled();
    Chasm.jumpConfirmed = false;
  });
});
