// 覆盖：[WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#onZap)、[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap)、[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap)、[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#onZap,hit,fx)。
// 法杖的伤害和时长随等级怎么变，打到自己时的结算。
// 1.9.2a 的部分对照 [WandOfAvalanche.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap)，麻痹时间以官方安装包的 3 到 5 为准。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Amok } from '@logic/actors/buffs/Amok';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Buff } from '@logic/actors/buffs/Buff';
import { Dungeon } from '@logic/Dungeon';
import { Bones } from '@logic/Bones';
import { DungeonSaves } from '@logic/DungeonSaves';
import { Rankings } from '@logic/Rankings';
import { WandOfAmok } from '@logic/items/wands/WandOfAmok';
import { WandOfAvalanche } from '@logic/items/wands/WandOfAvalanche';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { killedByWand } from '@logic/result-cause';
import { registerAll } from '@logic/register-all';
import { putMob, TestMob } from '@logic/testing/item-scene';
import { openMagicScene, zap } from '@logic/testing/magic-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  registerAll();
  // 死亡时写的几份文件另有测试。
  vi.spyOn(Bones, 'leave').mockImplementation(() => {});
  vi.spyOn(DungeonSaves, 'deleteGame').mockImplementation(() => {});
  vi.spyOn(Rankings, 'submit').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

const mob = (offset: number): TestMob => putMob(new TestMob('dummy', 1000), scene.center + offset);

// 每次掷整数都得到范围里最大或最小的数。
function roll(end: 'min' | 'max'): void {
  vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) => {
    const [low, high] = b === undefined ? [0, a] : [a, b];
    return end === 'min' ? low : high - 1;
  });
}

function leveled<T extends { setLevel(level: number): void }>(wand: T, level: number): T {
  wand.setLevel(level);
  return wand;
}

const damages = (target: TestMob): number[] => target.hits.map((hit) => hit.damage);

describe('闪电', () => {
  test.each([
    [0, 'min', 5],
    [0, 'max', 9],
    [5, 'min', 7],
    [5, 'max', 14],
  ] as const)('%i 级掷到 %s：%i 点', (level, end, damage) => {
    const target = mob(3);
    roll(end);
    zap(scene, leveled(new WandOfLightning(), level), target.pos);
    expect(damages(target)).toEqual([damage]);
  });

  test('电到自己时震动画面，电死了记下是法杖害的', () => {
    const { hero } = scene;
    hero.HP = 1;
    const fail = vi.spyOn(Dungeon, 'fail');
    const wand = new WandOfLightning();
    roll('max');
    zap(scene, wand, mob(1).pos);
    expect(hero.isAlive()).toBe(false);
    expect(scene.view.events).toContainEqual({ kind: 'shake', strength: 2, seconds: 0.3 });
    expect(fail).toHaveBeenCalledWith(killedByWand(wand, Dungeon.depth));
    expect(scene.logs.map((log) => log.kind)).toContain('negative');
  });
});

describe('解离射线的伤害', () => {
  // 掷伤害的下限是法杖等级加路上的角色数，上限是 8 + 它的平方除以 3。
  test.each([
    [0, 1, 1, 8],
    [0, 2, 2, 9],
    [4, 2, 6, 20],
  ])('%i 级穿过 %i 个角色：%i 到 %i', (level, count, low, high) => {
    for (let i = 0; i < count; i += 1) {
      mob(2 + i);
    }
    const rolls = vi.spyOn(Random, 'NormalIntRange');
    zap(scene, leveled(new WandOfDisintegration(), level), scene.center + 8);
    expect(rolls.mock.calls).toEqual(Array.from({ length: count }, () => [low, high]));
  });

  test.each([Terrain.DOOR, Terrain.HIGH_GRASS])('打掉挡视线的地形 %i 以后重新看一遍', (terrain) => {
    scene.level.set(scene.center + 2, terrain);
    const observe = vi.spyOn(Dungeon, 'observe');
    zap(scene, new WandOfDisintegration(), scene.center + 4);
    expect(observe).toHaveBeenCalled();
    expect(scene.view.events).toContainEqual({ kind: 'mapChanged', cell: scene.center + 2 });
  });
});

describe('雪崩', () => {
  // 雪崩打在弹道撞墙的地方，在落点后面放一堵墙。
  function landing(offset: number): number {
    scene.level.set(scene.center + offset + 1, Terrain.WALL);
    return scene.center + offset;
  }

  // 范围是 1 + 等级除以 3 步，掷伤害的上限是（范围 + 4 − 步数）×（等级 + 1），不含。
  test.each([
    [0, 0, 4],
    [0, 1, 3],
    [3, 0, 23],
    [3, 2, 15],
    [6, 3, 27],
  ])('%i 级，离落点 %i 步的角色最多受 %i 点', (level, distance, most) => {
    const cell = landing(6);
    const target = mob(6 - distance);
    roll('max');
    zap(scene, leveled(new WandOfAvalanche(), level), cell);
    expect(damages(target)).toEqual([most]);
    expect(target.buff(Paralysis)).toBeNull();
  });

  test('超出范围的角色不受伤', () => {
    const cell = landing(6);
    const target = mob(2);
    zap(scene, leveled(new WandOfAvalanche(), 3), cell);
    expect(damages(target)).toEqual([]);
  });

  // 掷 Random.Int(等级 + 2 + 步数)，小于等级 + 1 时瘫痪。
  test.each([
    [0, 0, true],
    [0, 1, false],
    [3, 3, true],
    [3, 4, false],
  ])('%i 级，掷到 %i 时瘫痪是 %s', (level, drawn, paralysed) => {
    const cell = landing(3);
    const target = mob(3);
    vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) =>
      b === undefined ? drawn : a,
    );
    zap(scene, leveled(new WandOfAvalanche(), level), cell);
    expect(target.buff(Paralysis) !== null).toBe(paralysed);
  });

  test.each([
    ['min', 3],
    ['max', 5],
  ] as const)('掷中时瘫痪，时长掷到 %s 是 %i 回合', (end, turns) => {
    const cell = landing(3);
    const target = mob(3);
    roll('min');
    vi.spyOn(Random, 'IntRange').mockImplementation((low, high) => (end === 'min' ? low : high));
    const prolong = vi.spyOn(Buff, 'prolong');
    zap(scene, new WandOfAvalanche(), cell);
    expect(prolong).toHaveBeenCalledWith(target, Paralysis, turns);
  });

  test('砸死自己时记下是法杖害的，画面按范围震动', () => {
    const { hero } = scene;
    hero.HP = 1;
    const fail = vi.spyOn(Dungeon, 'fail');
    const wand = new WandOfAvalanche();
    zap(scene, wand, landing(1));
    expect(hero.isAlive()).toBe(false);
    expect(fail).toHaveBeenCalledWith(killedByWand(wand, Dungeon.depth));
    expect(scene.logs.map((log) => log.kind)).toContain('negative');
    expect(scene.view.events).toContainEqual({
      kind: 'shake',
      strength: 3,
      seconds: 0.07 * 4,
    });
  });
});

describe('狂乱法杖', () => {
  test('时长是 3 加强度', () => {
    const target = mob(3);
    const affect = vi.spyOn(Buff, 'affect');
    zap(scene, leveled(new WandOfAmok(), 2), target.pos);
    expect(affect).toHaveBeenCalledWith(target, Amok, 5);
  });
});

test('雪崩砸到的格子都踩一下，触发陷阱', () => {
  scene.level.set(scene.center + 4, Terrain.WALL);
  const press = vi.spyOn(scene.level, 'press');
  const mobPress = vi.spyOn(scene.level, 'mobPress');
  const target = mob(3);
  zap(scene, new WandOfAvalanche(), scene.center + 3);
  expect(press).toHaveBeenCalledWith(scene.center + 2, null);
  expect(mobPress).toHaveBeenCalledWith(target);
});

test('水里的角色受到的电击加倍', () => {
  const target = mob(3);
  scene.level.set(target.pos, Terrain.WATER);
  roll('min');
  zap(scene, new WandOfLightning(), target.pos);
  expect(damages(target)).toEqual([10]);
});
