// 覆盖：[Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#set,fill,drawInside)、[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#paint)。

import { beforeEach, expect, test, vi } from 'vitest';
import type { PaintRoom } from '@logic/levels/painters/room-painters';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Painter } from '@logic/levels/painters/Painter';
import { paintRoom, registerPainters } from '@logic/levels/painters/room-painters';
import { Room } from '@logic/levels/Room';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { Point } from '@shared/Point';
import { Rect } from '@shared/Rect';

type Level = Parameters<PaintRoom>[0];

let level: Level;

beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
  // 画师的工具只用到 map，所以不造真的关卡。
  const fake: Pick<Level, 'map'> = { map: Array.from({ length: LevelGrid.LENGTH }, () => 0) };
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 只有 map 的假关卡。
  level = fake as Level;
});

// 被写成 value 的格子，写成 [列, 行]。
function cells(value = 7): [number, number][] {
  return level.map.flatMap((terrain, pos): [number, number][] =>
    terrain === value ? [[pos % LevelGrid.WIDTH, Math.trunc(pos / LevelGrid.WIDTH)]] : [],
  );
}

function area(x: number, y: number, w: number, h: number): [number, number][] {
  return Array.from({ length: w * h }, (_, i) => [x + (i % w), y + Math.trunc(i / w)]);
}

test('set 按编号、按列和行、按点写', () => {
  Painter.set(level, 33, 7);
  Painter.set(level, 5, 2, 7);
  Painter.set(level, new Point(6, 3), 7);
  Painter.set(level, 0, 0, 8);
  expect(cells()).toEqual([
    [1, 1],
    [5, 2],
    [6, 3],
  ]);
  expect(cells(8)).toEqual([[0, 0]]);
});

test('set 越界时抛错，地图不变长', () => {
  expect(() => {
    Painter.set(level, -1, 7);
  }).toThrow(RangeError);
  expect(() => {
    Painter.set(level, 0, 32, 7);
  }).toThrow(RangeError);
  expect(level.map).toHaveLength(LevelGrid.LENGTH);
});

test('fill 填指定的宽和高', () => {
  Painter.fill(level, 3, 4, 2, 3, 7);
  expect(cells()).toEqual(area(3, 4, 2, 3));

  // 可以填到最后一格。
  Painter.fill(level, 30, 31, 2, 1, 8);
  expect(cells(8)).toEqual(area(30, 31, 2, 1));
});

test('fill：宽度是负数、越界时抛错，宽或高是 0、高是负数时什么也不做', () => {
  Painter.fill(level, 3, 4, 0, 3, 7);
  Painter.fill(level, 3, 4, 2, 0, 7);
  Painter.fill(level, 3, 4, -1, -1, 7);
  expect(cells()).toEqual([]);
  expect(() => {
    Painter.fill(level, 3, 4, -1, 1, 7);
  }).toThrow(RangeError);
  expect(() => {
    Painter.fill(level, -1, 0, 3, 1, 7);
  }).toThrow(RangeError);
  expect(() => {
    Painter.fill(level, 30, 31, 3, 1, 7);
  }).toThrow(RangeError);
});

test('fillRect 连右边和下边一起填，可以缩进', () => {
  const rect = new Rect(2, 3, 7, 9);
  Painter.fillRect(level, rect, 7);
  expect(cells()).toEqual(area(2, 3, 6, 7));

  Painter.fillRect(level, rect, 1, 8);
  expect(cells(8)).toEqual(area(3, 4, 4, 5));

  Painter.fillRect(level, rect, 0, 1, 2, 3, 9);
  expect(cells(9)).toEqual(area(2, 4, 4, 3));
});

test('drawInside 从边上往里走，返回走完以后的下一格', () => {
  const room = new Room().set(2, 3, 8, 9);
  const from = new Point(2, 5);
  expect(Painter.drawInside(level, room, from, 2, 7)).toEqual(new Point(5, 5));
  expect(from).toEqual(new Point(2, 5));
  expect(cells()).toEqual([
    [3, 5],
    [4, 5],
  ]);

  expect(Painter.drawInside(level, room, new Point(8, 6), 1, 8)).toEqual(new Point(6, 6));
  expect(cells(8)).toEqual([[7, 6]]);
  expect(Painter.drawInside(level, room, new Point(4, 3), 1, 9)).toEqual(new Point(4, 5));
  expect(cells(9)).toEqual([[4, 4]]);
  expect(Painter.drawInside(level, room, new Point(4, 9), 1, 10)).toEqual(new Point(4, 7));
  expect(cells(10)).toEqual([[4, 8]]);
});

test('drawInside：值是 -1 时只走不写，次数不是正数时停在里面第一格', () => {
  const room = new Room().set(2, 3, 8, 9);
  expect(Painter.drawInside(level, room, new Point(2, 5), 3, -1)).toEqual(new Point(6, 5));
  expect(cells(-1)).toEqual([]);
  expect(Painter.drawInside(level, room, new Point(2, 5), 0, 7)).toEqual(new Point(3, 5));
  expect(cells()).toEqual([]);
});

function register(paint: PaintRoom, other: PaintRoom = () => {}): void {
  registerPainters({
    STANDARD: paint,
    ENTRANCE: other,
    EXIT: other,
    BOSS_EXIT: other,
    TUNNEL: other,
    PASSAGE: other,
    SHOP: other,
    BLACKSMITH: other,
    TREASURY: other,
    ARMORY: other,
    LIBRARY: other,
    LABORATORY: other,
    VAULT: other,
    TRAPS: other,
    STORAGE: other,
    MAGIC_WELL: other,
    GARDEN: other,
    CRYPT: other,
    STATUE: other,
    POOL: other,
    RAT_KING: other,
    WEAK_FLOOR: other,
    PIT: other,
    ALTAR: other,
  });
}

test('paintRoom 调用房间类型对应的画师', () => {
  const paint = vi.fn<PaintRoom>();
  const other = vi.fn<PaintRoom>();
  register(paint, other);
  const room = new Room();
  room.type = 'STANDARD';
  paintRoom(level, room);
  expect(paint.mock.calls).toEqual([[level, room]]);
  expect(other).not.toHaveBeenCalled();
});

test('paintRoom 捕获画师的异常，写到控制台', () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  register(() => {
    throw new TypeError('画到一半');
  });
  const room = new Room();
  paintRoom(level, room);
  expect(log).toHaveBeenCalledTimes(1);
  room.type = 'STANDARD';
  paintRoom(level, room);
  expect(log).toHaveBeenCalledTimes(2);
  log.mockRestore();
});

test('paintRoom 不捕获漏登记', () => {
  const room = new Room();
  room.type = 'STANDARD';
  expect(() => {
    paintRoom(level, room);
  }).toThrow(NotRegisteredError);
  register(() => {
    throw new NotRegisteredError('缺了一个类');
  });
  expect(() => {
    paintRoom(level, room);
  }).toThrow('缺了一个类');
});
