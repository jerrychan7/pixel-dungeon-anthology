// 对应 [ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#ShadowCaster,MAX_DISTANCE,WIDTH,HEIGHT,distance,limits,losBlocking,fieldOfView,rounding,obs,castShadow,scanSector,Obstacles,SIZE,a1,a2,length,limit,reset,add,isBlocked,nextRow)。
// 原版把 distance、limits、losBlocking、fieldOfView、obs 放在静态字段里，只在一次计算里共用；这里改成参数和局部变量。
// 斜率用 Math.fround 保持单精度：改用双精度时，有的地形下看得见的格子会和原版不同。
// 1.9.2a 的改动见 [ShadowCaster.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow,losBlocking)。

import { Actor } from '@logic/actors/Actor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { at, setAt } from '@shared/at';

const MAX_DISTANCE = 8;

const { WIDTH, HEIGHT } = LevelGrid;

// ROUNDING[i][j]：看得见的距离是 i 时，离中心第 j 行最多看到第几格。
// 两个下标都从 1 开始用，第 0 项只占位置。
const ROUNDING: readonly (readonly number[])[] = Array.from(
  { length: MAX_DISTANCE + 1 },
  (_row, i) =>
    Array.from({ length: i + 1 }, (_cell, j) =>
      Math.min(j, Math.round(i * Math.cos(Math.asin(j / (i + 0.5))))),
    ),
);

// 挡住视线的斜率区间，两端都含。
class Obstacles {
  private static readonly SIZE = Math.trunc(((MAX_DISTANCE + 1) * (MAX_DISTANCE + 1)) / 2);

  private readonly a1 = Array.from({ length: Obstacles.SIZE }, () => 0);
  private readonly a2 = Array.from({ length: Obstacles.SIZE }, () => 0);

  private length = 0;
  // 前面各行一共有几个区间。当前行的区间从下一行起才起作用。
  private limit = 0;

  reset(): void {
    this.length = 0;
    this.limit = 0;
  }

  add(o1: number, o2: number): void {
    if (this.length > this.limit && o1 <= at(this.a2, this.length - 1)) {
      // 和这一行的上一个区间相连，合并成一个。
      setAt(this.a2, this.length - 1, o2);
    } else {
      setAt(this.a1, this.length, o1);
      setAt(this.a2, this.length, o2);
      this.length++;
    }
  }

  isBlocked(a: number): boolean {
    for (let i = 0; i < this.limit; i++) {
      if (a >= at(this.a1, i) && a <= at(this.a2, i)) {
        return true;
      }
    }
    return false;
  }

  nextRow(): void {
    this.limit = this.length;
  }
}

export class ShadowCaster {
  // 算出站在第 x 列、第 y 行，距离 distance 以内看得见哪些格子，写进 fieldOfView，原来的内容全部清掉。
  // 哪些格子挡视线：LevelGrid.losBlocking 里的，加上 losBlocking 为真的角色站着的。关卡的表不改。
  static castShadow(x: number, y: number, fieldOfView: boolean[], distance: number): void {
    const limits = ROUNDING[distance];
    // 原版的表只到 MAX_DISTANCE，超出时读越界抛异常。
    if (limits === undefined) {
      throw new RangeError(
        `ShadowCaster.castShadow：距离是 ${distance}，只能是 0 到 ${MAX_DISTANCE} 的整数。`,
      );
    }
    const center = y * WIDTH + x;

    fieldOfView.fill(false);
    setAt(fieldOfView, center, true);

    const losBlocking = LevelGrid.losBlocking.slice();
    for (const actor of Actor.all()) {
      if (actor.isChar() && actor.losBlocking) {
        setAt(losBlocking, actor.pos, true);
      }
    }

    const obs = new Obstacles();
    const scanSector = (m1: number, m2: number, m3: number, m4: number): void => {
      obs.reset();

      for (let p = 1; p <= distance; p++) {
        const dq2 = Math.fround(0.5 / p);

        const pp = at(limits, p);
        for (let q = 0; q <= pp; q++) {
          const cx = x + q * m1 + p * m3;
          const cy = y + p * m2 + q * m4;

          if (cy >= 0 && cy < HEIGHT && cx >= 0 && cx < WIDTH) {
            const a0 = Math.fround(q / p);
            const a1 = Math.fround(a0 - dq2);
            const a2 = Math.fround(a0 + dq2);

            const pos = cy * WIDTH + cx;

            if (!(obs.isBlocked(a0) && obs.isBlocked(a1) && obs.isBlocked(a2))) {
              setAt(fieldOfView, pos, true);
            }

            // 不管这一格看不看得见，只要挡视线就算障碍。
            if (at(losBlocking, pos)) {
              obs.add(a1, a2);
            }
          }
        }

        obs.nextRow();
      }
    };

    scanSector(+1, +1, 0, 0);
    scanSector(-1, +1, 0, 0);
    scanSector(+1, -1, 0, 0);
    scanSector(-1, -1, 0, 0);
    scanSector(0, 0, +1, +1);
    scanSector(0, 0, -1, +1);
    scanSector(0, 0, +1, -1);
    scanSector(0, 0, -1, -1);
  }
}
