// 覆盖：[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search)。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { RingOfDetection } from '@logic/items/rings/RingOfDetection';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { openMagicScene } from '@logic/testing/magic-scene';
import { eventsOf } from '@logic/testing/small-level';
import { Assets } from '@content/Assets';

let scene: ItemScene;

beforeEach(() => {
  // 戒指的外观要分配过才能戴。
  scene = openMagicScene();
});

afterEach(() => {
  vi.restoreAllMocks();
});

function hideDoor(pos: number): void {
  scene.level.set(pos, Terrain.SECRET_DOOR);
  writableGrid.secret[pos] = true;
}

// times 大于 0 是升级几次，小于 0 是降级几次。
function wear(times: number): void {
  const ring = new RingOfDetection();
  for (let i = 0; i < Math.abs(times); i += 1) {
    if (times > 0) ring.upgrade();
    else ring.degrade();
  }
  ring.collect(scene.hero.belongings.backpack);
  ring.doEquip(scene.hero);
  // 戴戒指自己花的时间和顺便做的搜索不算在下面。
  scene.hero.spend(-scene.hero.cooldown());
}

describe('探测戒指改变搜索范围', () => {
  test.each([
    ['没戴戒指只找身边一格', [], false],
    ['+1 的戒指找到两格远', [1], true],
    ['一正一负互相抵消', [1, -1], false],
  ])('%s', (_name, rings, found) => {
    rings.forEach(wear);
    hideDoor(scene.center + 2);
    expect(scene.hero.search(true)).toBe(found);
  });

  test.each([-1, -2])('等级 %i 时仍然搜索身边一格', (level) => {
    wear(level);
    hideDoor(scene.center + 1);
    expect(scene.hero.search(true)).toBe(true);
  });
});

// 找到东西时花的时间：随机数小于察觉力算出的值花两回合，否则四回合。
describe('主动搜索找到东西时花的时间', () => {
  test.each([
    // 察觉力 0.5，算出的值是 2×0.5−0.25=0.75。
    [0, 0.7, 2],
    [0, 0.8, 4],
    // 范围减到 0 时除以 2，减到 −1 时除以 3。
    [-1, 0.3, 2],
    [-1, 0.5, 4],
    [-2, 0.22, 2],
    [-2, 0.3, 4],
  ])('戒指等级 %i，随机数 %f：%i 回合', (level, roll, turns) => {
    if (level !== 0) wear(level);
    scene.hero.awareness = 0.5;
    hideDoor(scene.center + 1);
    vi.spyOn(Random, 'Float').mockReturnValue(roll);
    scene.hero.search(true);
    expect(scene.hero.cooldown()).toBe(turns);
  });
});

test('找到暗门时换掉格子、通知画面、出声，主动搜索还显示“搜索”', () => {
  const pos = scene.center + 1;
  hideDoor(pos);
  const status = vi.spyOn(scene.hero.sprite, 'showStatus');
  const events = eventsOf(scene.view, () => {
    scene.hero.search(true);
  });
  expect(events).toContainEqual({
    kind: 'tileDiscovered',
    cell: pos,
    oldTile: Terrain.SECRET_DOOR,
  });
  expect(events).toContainEqual({ kind: 'mapChanged', cell: pos });
  expect(events).toContainEqual({ kind: 'sound', name: Assets.SND_SECRET });
  expect(status).toHaveBeenCalledWith('default', 'search');
});
