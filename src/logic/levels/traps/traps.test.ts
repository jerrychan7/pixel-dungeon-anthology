// 覆盖：[ToxicTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ToxicTrap.java#trigger)、[ParalyticTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ParalyticTrap.java#trigger)、[FireTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/FireTrap.java#trigger)、[PoisonTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/PoisonTrap.java#trigger)、[AlarmTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/AlarmTrap.java#trigger)、[GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#trigger)、[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#name,trigger,LIGHTNING)、[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#DELAY,DUMMY,trigger)。
// 八种陷阱放在一个文件里测，因为准备工作相同。预期值从 Java 推出来，不取实现里的常量。

import type { SmallScene } from '@logic/testing/small-level';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { Fire } from '@logic/actors/blobs/Fire';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Poison } from '@logic/actors/buffs/Poison';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Dungeon } from '@logic/Dungeon';
import { AlarmTrap } from '@logic/levels/traps/AlarmTrap';
import { FireTrap } from '@logic/levels/traps/FireTrap';
import { GrippingTrap } from '@logic/levels/traps/GrippingTrap';
import { Electricity, LightningTrap } from '@logic/levels/traps/LightningTrap';
import { ParalyticTrap } from '@logic/levels/traps/ParalyticTrap';
import { PoisonTrap } from '@logic/levels/traps/PoisonTrap';
import { SummoningTrap } from '@logic/levels/traps/SummoningTrap';
import { ToxicTrap } from '@logic/levels/traps/ToxicTrap';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { files } from '@logic/outside';
import { pick, useRolls } from '@logic/testing/rolls';
import { Dweller, eventsOf, place, setScene } from '@logic/testing/small-level';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const CELL = 330;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setScene();
});

test.each([
  [ToxicTrap, ToxicGas, 360],
  [ParalyticTrap, ParalyticGas, 95],
  [FireTrap, Fire, 2],
])('%o 放出气体并让它参加行动', (trap, type, amount) => {
  trap.trigger(CELL, null);
  const blob = scene.level.blobOf<InstanceType<typeof type>>(type);
  expect(blob?.volume).toBe(amount);
  expect(blob?.cur[CELL]).toBe(amount);
  expect(Actor.all().has(blob ?? scene.hero)).toBe(true);
});

test('火陷阱和毒陷阱的粒子不看能不能看见', () => {
  Dungeon.visible.fill(false);
  expect(
    eventsOf(scene.view, () => {
      FireTrap.trigger(CELL, null);
    }),
  ).toEqual([
    { kind: 'particles', at: { cell: CELL, part: 'area' }, name: 'flame', count: 5, interval: 0 },
  ]);
  expect(
    eventsOf(scene.view, () => {
      PoisonTrap.trigger(CELL, null);
    }),
  ).toEqual([
    {
      kind: 'particles',
      at: { cell: CELL, part: 'center' },
      name: 'poisonSplash',
      count: 3,
      interval: 0,
    },
  ]);
});

function poisonLeft(buff: Poison | null): number {
  const bundle = files.newBundle();
  buff?.storeInBundle(bundle);
  return bundle.getFloat('left');
}

test.each([
  [3, 5],
  [4, 6],
])('毒陷阱在第 %i 层的时长是 %i，直接覆盖原来的', (depth, left) => {
  Dungeon.depth = depth;
  const ch = place(new Dweller(), CELL);
  PoisonTrap.trigger(CELL, ch);
  ch.buff(Poison)?.set(100);
  PoisonTrap.trigger(CELL, ch);
  expect(poisonLeft(ch.buff(Poison))).toBe(left);
});

describe('警报陷阱', () => {
  test('引来触发者以外的怪物，看得见时有日志和粒子，声音总有', () => {
    const one = place(new Dweller(), CELL);
    const two = place(new Dweller(), CELL + 5);
    const beckonOne = vi.spyOn(one, 'beckon').mockImplementation(() => {});
    const beckonTwo = vi.spyOn(two, 'beckon').mockImplementation(() => {});
    const sound = { kind: 'sound', name: Assets.SND_ALERT };

    expect(
      eventsOf(scene.view, () => {
        AlarmTrap.trigger(CELL, one);
      }),
    ).toEqual([
      {
        kind: 'particles',
        at: { cell: CELL, part: 'center' },
        name: 'scream',
        count: 3,
        interval: 0.3,
      },
      sound,
    ]);
    expect(beckonOne).not.toHaveBeenCalled();
    expect(beckonTwo).toHaveBeenCalledExactlyOnceWith(CELL);
    expect(scene.log).toEqual([
      {
        kind: 'warning',
        text: 'The trap emits a piercing sound that echoes throughout the dungeon!',
      },
    ]);

    Dungeon.visible[CELL] = false;
    expect(
      eventsOf(scene.view, () => {
        AlarmTrap.trigger(CELL, null);
      }),
    ).toEqual([sound]);
    expect(beckonOne).toHaveBeenCalledOnce();
    expect(scene.log).toHaveLength(1);
  });
});

describe('抓捕陷阱', () => {
  test.each([
    // 深度 3：6 减去 0 到护甲一半（取整）。
    [5, 2, 3, 4],
    [5, 0, 3, 6],
    [30, 15, 16, 0],
  ])('护甲 %i、随机数 %i 时流血', (dr, roll, n, expected) => {
    const ch = place(new Dweller(), CELL + 1);
    vi.spyOn(ch, 'dr').mockReturnValue(dr);
    const set = vi.spyOn(Bleeding.prototype, 'set');
    useRolls(scene.view, [pick(roll, n)]);
    const events = eventsOf(scene.view, () => {
      GrippingTrap.trigger(CELL, ch);
    });
    expect(set).toHaveBeenCalledExactlyOnceWith(expected);
    expect(ch.buff(Bleeding)).not.toBeNull();
    expect(ch.buff(Cripple)?.cooldown()).toBe(10);
    // 伤口在角色现在的格子上。
    expect(events).toContainEqual({ kind: 'wound', cell: CELL + 1 });
  });

  test('没有角色时只在格子上显示伤口', () => {
    useRolls(scene.view, []);
    expect(
      eventsOf(scene.view, () => {
        GrippingTrap.trigger(CELL, null);
      }),
    ).toEqual([{ kind: 'wound', cell: CELL }]);
  });
});

describe('闪电陷阱', () => {
  const spark = {
    kind: 'particles',
    at: { cell: CELL, part: 'center' },
    name: 'spark',
    count: { min: 3, max: 4 },
    interval: 0,
  };

  test.each([
    // 血量、随机数、个数、伤害。上端先乘 2 再除，不含上端。
    [20, 0, 7, 6],
    [20, 6, 7, 12],
    [2, 0, 1, 1],
    [1, 0, 1, 1],
  ])('血量 %i 时', (hp, roll, n, expected) => {
    const ch = place(new Dweller(), CELL);
    ch.HP = hp;
    const damage = vi.spyOn(ch, 'damage').mockImplementation(() => {});
    const rolls = useRolls(scene.view, [pick(roll, n)]);
    const events = eventsOf(scene.view, () => {
      LightningTrap.trigger(CELL, ch);
    });
    expect(damage).toHaveBeenCalledExactlyOnceWith(expected, LightningTrap.LIGHTNING);
    expect(rolls.rest()).toEqual([]);
    expect(events).toEqual([
      { kind: 'lightning', cells: [CELL - 32, CELL + 32] },
      { kind: 'lightning', cells: [CELL - 1, CELL + 1] },
      spark,
    ]);
  });

  test('没有角色时只有粒子', () => {
    useRolls(scene.view, []);
    expect(
      eventsOf(scene.view, () => {
        LightningTrap.trigger(CELL, null);
      }),
    ).toEqual([spark]);
  });

  test('英雄活着时充能，死了记死因', () => {
    const { hero } = scene;
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    const charge = vi.spyOn(hero.belongings, 'charge').mockReturnValue(0);
    const damage = vi.spyOn(hero, 'damage').mockImplementation(() => {});

    const events = eventsOf(scene.view, () => {
      LightningTrap.trigger(CELL, hero);
    });
    expect(events[0]).toEqual({ kind: 'shake', strength: 2, seconds: 0.3 });
    expect(charge).toHaveBeenCalledExactlyOnceWith(false);
    expect(fail).not.toHaveBeenCalled();

    damage.mockImplementation(() => {
      hero.HP = 0;
    });
    LightningTrap.trigger(CELL, hero);
    expect(charge).toHaveBeenCalledOnce();
    expect(fail).toHaveBeenCalledExactlyOnceWith(
      'Killed by discharge of lightning trap on level 3',
    );
    expect(scene.log).toEqual([
      { kind: 'negative', text: 'You were killed by a discharge of a lightning trap...' },
    ]);
  });

  test('来源总是同一个对象，按它的类判断抗性', () => {
    expect(LightningTrap.LIGHTNING).toBe(LightningTrap.LIGHTNING);
    expect(LightningTrap.LIGHTNING.constructor).toBe(Electricity);
  });
});

describe('召唤陷阱', () => {
  let made: Dweller[];

  beforeEach(() => {
    made = [];
    vi.spyOn(Bestiary, 'mob').mockImplementation(() => {
      const mob = new Dweller();
      made.push(mob);
      return mob;
    });
  });

  function wallAround(...open: number[]): void {
    for (const offset of LevelGrid.NEIGHBOURS8) {
      if (!open.includes(offset)) {
        scene.level.set(CELL + offset, Terrain.WALL);
      }
    }
  }

  test.each([
    [[pick(1, 2)], 1],
    [[pick(0, 2), pick(1, 2)], 2],
    [[pick(0, 2), pick(0, 2)], 3],
  ])('按随机数决定个数', (count, expected) => {
    const rolls = useRolls(scene.view, [...count, ...Array.from({ length: expected }, () => 0)]);
    SummoningTrap.trigger(CELL, null);
    expect(rolls.rest()).toEqual([]);
    // 每次都取第一个，取过的从候选里去掉。
    expect(made.map((mob) => mob.pos)).toEqual([CELL + 1, CELL - 1, CELL + 32].slice(0, expected));
    for (const mob of made) {
      expect(mob.state).toBe(mob.WANDERING);
      expect(mob.cooldown()).toBe(2);
      expect(scene.level.mobs.has(mob)).toBe(true);
    }
    expect(vi.spyOn(Bestiary, 'mob')).toHaveBeenCalledWith(3);
  });

  test('有角色和走不了的格子不算，「避开」的算，不够时有几个放几个', () => {
    wallAround(+1, -1, +32);
    scene.level.set(CELL - 1, Terrain.WELL);
    place(new Dweller(), CELL + 1);
    useRolls(scene.view, [pick(0, 2), pick(0, 2), pick(1, 2), 0]);
    SummoningTrap.trigger(CELL, null);
    expect(made.map((mob) => mob.pos)).toEqual([CELL + 32, CELL - 1]);
  });

  test('触发者先占住自己的格子', () => {
    const ch = place(new Dweller(), CELL + 9);
    ch.pos = CELL;
    useRolls(scene.view, [pick(1, 2), 0]);
    SummoningTrap.trigger(CELL, ch);
    expect(Actor.findChar(CELL)).toBe(ch);
  });

  test('落在另一个看得见的召唤陷阱上时，连着触发', () => {
    wallAround(+1);
    const next = CELL + 1;
    scene.level.set(next, Terrain.SUMMONING_TRAP);
    useRolls(scene.view, [pick(1, 2), 0, pick(1, 2), 0]);
    SummoningTrap.trigger(CELL, place(new Dweller(), CELL));
    expect(made.map((mob) => mob.pos)).toEqual([next, next + 1]);
  });

  test('头目层什么也不做，也不取随机数', () => {
    Dungeon.depth = 5;
    useRolls(scene.view, []);
    SummoningTrap.trigger(CELL, null);
    expect(made).toEqual([]);
  });
});
