// 覆盖：[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#canAttack,doAttack,attack)、[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#nowhereToRun)、[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#canAttack,doAttack,attack)、[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#getCloser,blink)、[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt,attackProc,die)、[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger)。
// 软泥怪蓄力以后怎么打，蜘蛛无路可逃时怎么办，邪眼的射线和魅魔的闪现够到哪里，宝箱怪怎么把占位的角色推开，召唤陷阱套着触发。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Poison } from '@logic/actors/buffs/Poison';
import { Terror } from '@logic/actors/buffs/Terror';
import { Char } from '@logic/actors/Char';
import { Eye } from '@logic/actors/mobs/Eye';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Goo } from '@logic/actors/mobs/Goo';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Spinner } from '@logic/actors/mobs/Spinner';
import { Succubus } from '@logic/actors/mobs/Succubus';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Food } from '@logic/items/food/Food';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { Terrain } from '@logic/levels/Terrain';
import { SummoningTrap } from '@logic/levels/traps/SummoningTrap';
import { Random } from '@logic/outside';
import { registerAll } from '@logic/register-all';
import { putMob } from '@logic/testing/item-scene';
import { finishWaits, openMagicScene } from '@logic/testing/magic-scene';

const W = LevelGrid.WIDTH;

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  registerAll();
  scene.hero.live();
  scene.hero.HP = scene.hero.HT = 1000;
});

afterEach(() => {
  vi.restoreAllMocks();
});

const at = (offset: number): number => scene.center + offset;
const wall = (offset: number): void => {
  scene.level.set(at(offset), Terrain.WALL);
};

describe('软泥怪蓄力', () => {
  // 软泥怪移动时要封下水道首领层的入口。
  beforeEach(() => {
    const level = new SewerBossLevel();
    level.map = [...scene.level.map];
    level.visited = [...scene.level.visited];
    level.mapped = [...scene.level.mapped];
    Dungeon.level = level;
  });

  function roll(value: number): void {
    vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) =>
      b === undefined ? value : a,
    );
  }

  function pumped(offset: number): Goo {
    const goo = putMob(new Goo(), at(offset));
    goo.aggro(scene.hero);
    roll(0);
    expect(goo.doAttack(scene.hero)).toBe(true);
    return goo;
  }

  test('掷到 0 时蓄力，花 2 回合，之后两格内都能打', () => {
    const goo = putMob(new Goo(), at(2));
    expect(goo.canAttack(scene.hero)).toBe(false);
    const attack = vi.spyOn(goo, 'attack');
    const spend = vi.spyOn(goo, 'spend');
    roll(0);
    goo.doAttack(scene.hero);
    expect(spend).toHaveBeenCalledWith(2);
    expect(attack).not.toHaveBeenCalled();
    expect(goo.canAttack(scene.hero)).toBe(true);
  });

  test('掷到 1 时照常打', () => {
    const goo = putMob(new Goo(), at(1));
    goo.aggro(scene.hero);
    const spend = vi.spyOn(goo, 'spend');
    roll(1);
    goo.doAttack(scene.hero);
    expect(spend).not.toHaveBeenCalledWith(2);
  });

  test('蓄力后挨着打，命中按 30 算', () => {
    const goo = pumped(1);
    expect(goo.attackSkill(scene.hero)).toBe(30);
  });

  test('蓄力后隔一格跳过去打，命中按 15 算，打完蓄力就没了', () => {
    const goo = pumped(2);
    const skill: number[] = [];
    vi.spyOn(Char, 'hit').mockImplementation((attacker) => {
      skill.push(attacker.attackSkill(scene.hero));
      return false;
    });
    const press = vi.spyOn(Dungeon.level, 'mobPress');
    scene.view.events.length = 0;
    // 看得见时等跳的动作放完。
    expect(goo.doAttack(scene.hero)).toBe(false);
    expect(goo.pos).toBe(at(2));
    finishWaits([...scene.view.events]);
    expect(goo.pos).toBe(at(1));
    expect(press).toHaveBeenCalledWith(goo);
    finishWaits(scene.view.events);
    expect(skill).toEqual([15]);
    expect(goo.canAttack(scene.hero)).toBe(true);
    expect(goo.attackSkill(scene.hero)).toBe(15);
  });

  test('起点和落点都看不见时当场跳过去打', () => {
    const goo = pumped(2);
    writableGrid.fieldOfView.fill(false);
    Dungeon.visible.fill(false);
    const hit = vi.spyOn(Char, 'hit').mockReturnValue(false);
    expect(goo.doAttack(scene.hero)).toBe(true);
    expect(goo.pos).toBe(at(1));
    expect(hit).toHaveBeenCalled();
  });

  test('跳过一次以后，下一次蓄力挨着打仍按 30 算', () => {
    const goo = pumped(2);
    vi.spyOn(Char, 'hit').mockReturnValue(false);
    goo.doAttack(scene.hero);
    finishWaits([...scene.view.events]);
    roll(0);
    goo.doAttack(scene.hero);
    const skill: number[] = [];
    vi.spyOn(Char, 'hit').mockImplementation((attacker) => {
      skill.push(attacker.attackSkill(scene.hero));
      return false;
    });
    goo.doAttack(scene.hero);
    finishWaits(scene.view.events);
    expect(skill).toContain(30);
  });

  test('中间隔着角色时放弃蓄力，不动', () => {
    const goo = pumped(2);
    putMob(new Gnoll(), at(1));
    expect(goo.doAttack(scene.hero)).toBe(true);
    expect(goo.pos).toBe(at(2));
    expect(goo.canAttack(scene.hero)).toBe(false);
  });
});

describe('蜘蛛无路可逃', () => {
  function cornered(): Spinner {
    const spider = putMob(new Spinner(), at(1));
    for (const offset of [-W, -W + 1, -W + 2, 2, W, W + 1, W + 2]) {
      wall(offset);
    }
    spider.aggro(scene.hero);
    spider.state = spider.FLEEING;
    // 英雄中着毒时，蜘蛛不会因为别的原因回头。
    Buff.affect(scene.hero, Poison).set(5);
    return spider;
  }

  test('没有恐惧时回头追', () => {
    const spider = cornered();
    spider.act();
    expect(spider.state).toBe(spider.HUNTING);
  });

  test('逃跑时照样走到下一格', () => {
    const spider = putMob(new Spinner(), at(2));
    spider.state = spider.FLEEING;
    spider.move(at(3));
    expect(spider.pos).toBe(at(3));
  });

  test('有恐惧时接着逃', () => {
    const spider = cornered();
    Buff.affect(spider, Terror, 10);
    spider.act();
    expect(spider.state).toBe(spider.FLEEING);
  });
});

describe('邪眼射线', () => {
  test('挨着的目标打得到', () => {
    const eye = putMob(new Eye(), at(1));
    expect(eye.canAttack(scene.hero)).toBe(true);
    const hit = vi.spyOn(Char, 'hit').mockReturnValue(false);
    eye.attack(scene.hero);
    expect(hit).toHaveBeenCalledWith(eye, scene.hero, true);
  });

  test.each([
    ['只看得见邪眼自己那一格', true, false],
    ['整条射线都看不见', false, true],
  ])('%s时，是否当场结算', (_name, seesEye, immediate) => {
    const eye = putMob(new Eye(), at(3));
    eye.canAttack(scene.hero);
    Dungeon.visible.fill(false);
    Dungeon.visible[eye.pos] = seesEye;
    expect(eye.doAttack(scene.hero)).toBe(immediate);
  });
});

describe('魅魔闪现', () => {
  test('目标是空格子时沿直线冲到墙前，跛着脚时省下的时间按速度算', () => {
    const succubus = putMob(new Succubus(), at(-5));
    wall(4);
    Buff.affect(succubus, Cripple);
    const spend = vi.spyOn(succubus, 'spend');
    scene.hero.pos = at(3 * W);
    Actor.freeCell(scene.center);
    Actor.occupyCell(scene.hero);
    succubus.getCloser(at(-1));
    expect(succubus.pos).toBe(at(3));
    expect(spend).toHaveBeenCalledWith(-1 / succubus.speed());
  });

  test('闪现以后走满 5 步才能再闪', () => {
    const succubus = putMob(new Succubus(), at(8));
    succubus.getCloser(scene.center);
    const moves: boolean[] = [];
    for (let i = 0; i < 6; i += 1) {
      Actor.freeCell(succubus.pos);
      succubus.pos = at(8);
      Actor.occupyCell(succubus);
      succubus.getCloser(scene.center);
      moves.push(succubus.pos === at(1));
    }
    expect(moves).toEqual([false, false, false, false, false, true]);
  });
});

describe('宝箱怪占掉角色的格子', () => {
  const NEIGHBOURS = LevelGrid.NEIGHBOURS8;

  test.each([
    ['怪物', () => putMob(new Gnoll(), at(4)), 'mobPress'],
    ['英雄', () => scene.hero, 'press'],
  ] as const)('把%s推到旁边的空格', (_name, occupant, pressed) => {
    const ch = occupant();
    const from = ch.pos;
    const press = vi.spyOn(Dungeon.level, pressed);
    const add = vi.spyOn(GameScene, 'addMob');
    const delayed = vi.spyOn(Actor, 'addDelayed');
    const mimic = Mimic.spawnAt(from, []);
    expect(mimic?.pos).toBe(from);
    expect(ch.pos).not.toBe(from);
    expect(NEIGHBOURS.map((n) => from + n)).toContain(ch.pos);
    expect(press).toHaveBeenCalled();
    expect(delayed.mock.calls.map((call) => call[1])).toContain(-1);
    expect(add).toHaveBeenCalledWith(mimic, 1);
  });

  test('旁边没有空格时不出现', () => {
    for (const n of NEIGHBOURS) {
      wall(n);
    }
    expect(Mimic.spawnAt(scene.center, [])).toBeNull();
    expect(scene.hero.pos).toBe(scene.center);
  });

  test('死掉时从这一层拿掉，里面的东西掉在原地', () => {
    const food = new Food();
    const mimic = Mimic.spawnAt(at(2), [food]);
    mimic?.die(null);
    expect([...scene.level.mobs]).toEqual([]);
    expect(scene.level.heaps.get(at(2))?.peek()).toBe(food);
  });

  test('身上的钱只够偷 1 个时照样偷走', () => {
    const mimic = putMob(new Mimic(), at(1));
    mimic.adjustStats(1);
    Dungeon.gold = 10;
    vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) =>
      b === undefined ? 0 : a,
    );
    mimic.attackProc(scene.hero, 5);
    expect(Dungeon.gold).toBe(9);
  });
});

// 外层放出的第一只怪落在另一个召唤陷阱上。那个陷阱旁边只剩两格：外层的中心格，和外层留给第三只、
// 还没放出来的一格。里层只能放在中心格。
test('召唤陷阱套着触发时，不占外层还没放出来的格子', () => {
  const trap = scene.center + 5;
  for (const offset of [-W, -W + 1, -W + 2, 2, W + 1, W + 2]) {
    scene.level.set(trap + offset, Terrain.WALL);
  }
  scene.level.set(trap + 1, Terrain.SUMMONING_TRAP);
  vi.spyOn(Random, 'Int').mockReturnValue(0);
  vi.spyOn(Random, 'index').mockReturnValue(0);
  const trigger = vi.spyOn(SummoningTrap, 'trigger');

  SummoningTrap.trigger(trap, null);

  expect(trigger).toHaveBeenCalledTimes(2);
  const cells = [...scene.level.mobs].map((mob) => mob.pos);
  expect(cells).toHaveLength(4);
  expect(new Set(cells).size).toBe(4);
});
