// 对应 [Painter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/Painter.java#Painter,set,fill,drawInside)。
// fill 里参数是矩形的三个重载改叫 fillRect。各种房间的画师不继承这个类，直接写 Painter.fill(…)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { at, setAt } from '@shared/at';
import { Point } from '@shared/Point';
import type { Rect } from '@shared/Rect';

export class Painter {
  // 只改 level.map，不改 LevelGrid 的标志数组。
  static set(level: Level, cell: number, value: number): void;
  static set(level: Level, x: number, y: number, value: number): void;
  static set(level: Level, p: Point, value: number): void;
  static set(level: Level, a: number | Point, b: number, c?: number): void {
    if (typeof a !== 'number') {
      setAt(level.map, a.x + a.y * LevelGrid.WIDTH, b);
    } else if (c === undefined) {
      setAt(level.map, a, b);
    } else {
      setAt(level.map, a + b * LevelGrid.WIDTH, c);
    }
  }

  // oxlint-disable-next-line max-params -- 照原版的参数，调用处要和原版逐行对照。
  static fill(level: Level, x: number, y: number, w: number, h: number, value: number): void {
    let pos = y * LevelGrid.WIDTH + x;
    for (let i = y; i < y + h; i += 1) {
      // 原版的 Arrays.fill 遇到负的宽度或者越界会抛错，JavaScript 的 fill 不会。
      if (w < 0) {
        throw new RangeError(`Painter.fill：宽度是 ${w}。`);
      }
      if (w > 0) {
        at(level.map, pos);
        at(level.map, pos + w - 1);
      }
      level.map.fill(value, pos, pos + w);
      pos += LevelGrid.WIDTH;
    }
  }

  // 右边和下边也填。写 m 时四边各缩进 m，写四个数时分别是左、上、右、下的缩进。
  static fillRect(level: Level, rect: Rect, value: number): void;
  static fillRect(level: Level, rect: Rect, m: number, value: number): void;
  // oxlint-disable-next-line max-params -- 照原版的参数，调用处要和原版逐行对照。
  static fillRect(
    level: Level,
    rect: Rect,
    l: number,
    t: number,
    r: number,
    b: number,
    value: number,
  ): void;
  static fillRect(level: Level, rect: Rect, ...rest: number[]): void {
    const value = at(rest, rest.length - 1);
    const l = rest.length > 1 ? at(rest, 0) : 0;
    const [t, r, b] = rest.length > 2 ? [at(rest, 1), at(rest, 2), at(rest, 3)] : [l, l, l];
    const width = rect.width() + 1 - (l + r);
    const height = rect.height() + 1 - (t + b);
    Painter.fill(level, rect.left + l, rect.top + t, width, height, value);
  }

  // 从房间边上的 from 往里走，写 n 格，返回走完以后的下一格。value 是 -1 时只走不写。
  // 返回的是新的点，调用方可以改它。
  static drawInside(level: Level, room: Room, from: Point, n: number, value: number): Point {
    const step = new Point();
    if (from.x === room.left) {
      step.set(+1, 0);
    } else if (from.x === room.right) {
      step.set(-1, 0);
    } else if (from.y === room.top) {
      step.set(0, +1);
    } else if (from.y === room.bottom) {
      step.set(0, -1);
    }

    const p = new Point(from).offset(step);
    for (let i = 0; i < n; i += 1) {
      if (value !== -1) {
        Painter.set(level, p, value);
      }
      p.offset(step);
    }

    return p;
  }
}
