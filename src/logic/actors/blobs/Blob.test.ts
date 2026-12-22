// 覆盖：[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#Blob:43-49,volume,cur,off,CUR,START,storeInBundle,trim,restoreFromBundle,act,evolve,seed,clear,tileDesc)。

import { beforeEach, expect, test } from 'vitest';
import type { SmallScene } from '@logic/testing/small-level';
import { Blob } from '@logic/actors/blobs/Blob';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { files } from '@logic/outside';
import { setScene } from '@logic/testing/small-level';

const { WIDTH, LENGTH } = LevelGrid;
const CENTER = 10 * WIDTH + 10;

class Gas extends Blob {
  scratch(): number[] {
    return this.off;
  }
}
class OtherGas extends Blob {}

let scene: SmallScene;

beforeEach(() => {
  scene = setScene();
});

function gasAt(cells: Readonly<Record<number, number>>): Gas {
  const gas = new Gas();
  for (const [cell, amount] of Object.entries(cells)) {
    gas.seed(Number(cell), amount);
  }
  return gas;
}

function filled(gas: Blob): Record<number, number> {
  return Object.fromEntries([...gas.cur.entries()].filter(([, value]) => value !== 0));
}

test('刚造出来时每一格都是 0，没有说明', () => {
  const gas = new Gas();
  expect(gas.cur).toHaveLength(LENGTH);
  expect(gas.scratch()).toHaveLength(LENGTH);
  expect(gas.cur.every((value) => value === 0)).toBe(true);
  expect(gas.volume).toBe(0);
  expect(gas.tileDesc()).toBeNull();
});

test('扩散：和四邻一起平均，取整以后减一', () => {
  const gas = gasAt({ [CENTER]: 52 });
  expect(gas.act()).toBe(true);
  // 52 / 5 = 10.4，取整 10，减一是 9。
  expect(filled(gas)).toEqual({
    [CENTER]: 9,
    [CENTER - 1]: 9,
    [CENTER + 1]: 9,
    [CENTER - WIDTH]: 9,
    [CENTER + WIDTH]: 9,
  });
  expect(gas.volume).toBe(45);
  expect(gas.cooldown()).toBe(1);
});

test('加起来不到格子数时是 0，正好等于时也减成 0', () => {
  const few = gasAt({ [CENTER]: 4 });
  few.act();
  expect(few.volume).toBe(0);
  const just = gasAt({ [CENTER]: 5 });
  just.act();
  expect(just.volume).toBe(0);
  const more = gasAt({ [CENTER]: 10 });
  more.act();
  expect(more.volume).toBe(5);
});

test('实心的格子不参与平均，自己变成 0', () => {
  writableGrid.solid[CENTER + 1] = true;
  writableGrid.solid[CENTER - WIDTH] = true;
  const gas = gasAt({ [CENTER]: 9, [CENTER + 1]: 100 });
  gas.act();
  // 只剩自己和两邻，9 / 3 - 1 = 2；左边那格四邻都通，9 / 5 - 1 = 0。
  expect(filled(gas)).toEqual({ [CENTER]: 2 });
  expect(gas.volume).toBe(2);
});

test('最外一圈不算，也不往外扩散', () => {
  const corner = WIDTH + 1;
  const gas = gasAt({ [corner]: 50 });
  gas.act();
  expect(filled(gas)).toEqual({ [corner]: 9, [corner + 1]: 9, [corner + WIDTH]: 9 });
  const last = LENGTH - WIDTH - 2;
  const other = gasAt({ [last]: 50 });
  other.act();
  expect(filled(other)).toEqual({ [last]: 9, [last - 1]: 9, [last - WIDTH]: 9 });
});

test('算完才交换两个数组，上上回合的旧值不会留下', () => {
  const gas = gasAt({ [CENTER]: 10 });
  const before = gas.cur;
  gas.act();
  expect(gas.scratch()).toBe(before);
  gas.act();
  expect(gas.cur).toBe(before);
  expect(filled(gas)).toEqual({});
});

test('总和不大于 0 时不再变化，但照样花一回合', () => {
  const gas = gasAt({ [CENTER]: 50 });
  for (const volume of [0, -3]) {
    gas.volume = volume;
    gas.act();
    expect(filled(gas)).toEqual({ [CENTER]: 50 });
    expect(gas.volume).toBe(volume);
  }
  expect(gas.cooldown()).toBe(2);
});

test('加浓度会累加，清空一格会从总和里减掉', () => {
  const gas = gasAt({ [CENTER]: 5 });
  gas.seed(CENTER, 3);
  gas.seed(CENTER + 1, 4);
  expect(gas.volume).toBe(12);
  gas.clear(CENTER);
  expect(filled(gas)).toEqual({ [CENTER + 1]: 4 });
  expect(gas.volume).toBe(4);
});

test('每种在一层里只有一个，再放加到同一个上', () => {
  const gas = Blob.seed(CENTER, 5, Gas);
  expect(Blob.seed(CENTER, 6, Gas)).toBe(gas);
  expect(gas.volume).toBe(11);
  expect(scene.level.blobOf(Gas)).toBe(gas);
  expect(Blob.seed(CENTER, 1, OtherGas)).not.toBe(gas);
  expect(Dungeon.level.blobs.size).toBe(2);
});

test('格子不在地图里时抛错，什么也不放', () => {
  for (const cell of [-1, LENGTH, 1.5]) {
    expect(() => Blob.seed(cell, 5, Gas)).toThrow('不在地图里');
  }
  expect(Dungeon.level.blobs.size).toBe(0);
});

test('只存有浓度的一段，恢复以后每一格和总和都相同', () => {
  const gas = gasAt({ [CENTER]: 5, [CENTER + 3]: 7 });
  const bundle = files.newBundle();
  gas.storeInBundle(bundle);
  expect(bundle.getInt('start')).toBe(CENTER);
  expect(bundle.getIntArray('cur')).toEqual([5, 0, 0, 7]);

  const restored = new Gas();
  restored.restoreFromBundle(bundle);
  expect(restored.cur).toEqual(gas.cur);
  expect(restored.volume).toBe(12);
});

test('最后一格也存得下；只有一格时存一项', () => {
  const gas = gasAt({ [LENGTH - 1]: 5 });
  const bundle = files.newBundle();
  gas.storeInBundle(bundle);
  expect(bundle.getIntArray('cur')).toEqual([5]);
  const restored = new Gas();
  restored.restoreFromBundle(bundle);
  expect(filled(restored)).toEqual({ [LENGTH - 1]: 5 });
});

test('总和不大于 0 时不存浓度', () => {
  const gas = gasAt({ [CENTER]: 5 });
  gas.volume = 0;
  const bundle = files.newBundle();
  gas.storeInBundle(bundle);
  expect(bundle.contains('cur')).toBe(false);
  const restored = new Gas();
  restored.restoreFromBundle(bundle);
  expect(restored.volume).toBe(0);
});

test('总和大于 0、但没有一格有浓度时，存空数组，恢复不出错', () => {
  const gas = new Gas();
  gas.volume = 3;
  const bundle = files.newBundle();
  gas.storeInBundle(bundle);
  expect(bundle.getIntArray('cur')).toEqual([]);
  const restored = new Gas();
  restored.restoreFromBundle(bundle);
  expect(restored.volume).toBe(0);
});
