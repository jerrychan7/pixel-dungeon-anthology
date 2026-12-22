// 对应 [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#Blob,volume,cur,off,CUR,START,storeInBundle,trim,restoreFromBundle,act,evolve,seed,clear,tileDesc)。
// 原版的 use 和 emitter 归画面；尺寸直接用 LevelGrid 的；旧版本小地图的换算不移植。

import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { at, setAt } from '@shared/at';
import { BArray } from '@shared/BArray';

const CUR = 'cur';
const START = 'start';

function zeros(): number[] {
  return Array.from({ length: LevelGrid.LENGTH }, () => 0);
}

// 铺在地图上、每个格子有一个浓度的东西。每一层、每一种最多一个对象。
export abstract class Blob extends Actor {
  // 浓度的总和，大于 0 时才会变化、才存档。毒气碰到麻痹气时它会不准，和原版一样，不要改正。
  volume = 0;

  // 现在的浓度。每回合和 off 交换，不能留着引用过后再用。
  cur = zeros();
  // 算下一回合时写结果的数组。
  protected off = zeros();

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);

    if (this.volume > 0) {
      // 只存第一个有浓度的格子到最后一个之间的一段。一个都没有时存空数组。
      const first = this.cur.findIndex((value) => value > 0);
      const start = first === -1 ? LevelGrid.LENGTH : first;
      const end = this.cur.findLastIndex((value) => value > 0);

      bundle.put(START, start);
      bundle.put(CUR, this.cur.slice(start, end + 1));
    }
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    const data = bundle.getIntArray(CUR);
    if (data !== null) {
      const start = bundle.getInt(START);
      for (const [i, value] of data.entries()) {
        setAt(this.cur, i + start, value);
        this.volume += value;
      }
    }
  }

  override act(): boolean {
    this.spend(Actor.TICK);

    if (this.volume > 0) {
      this.volume = 0;
      this.evolve();

      const tmp = this.off;
      this.off = this.cur;
      this.cur = tmp;
    }

    return true;
  }

  // 从 cur 算出 off，同时把新的总和加进 volume。返回以后两个数组才交换。
  protected evolve(): void {
    const { WIDTH, HEIGHT } = LevelGrid;
    const { off } = this;
    const notBlocking = BArray.not(LevelGrid.solid, null);

    for (let i = 1; i < HEIGHT - 1; i += 1) {
      const from = i * WIDTH + 1;
      const to = from + WIDTH - 2;

      for (let pos = from; pos < to; pos += 1) {
        if (at(notBlocking, pos)) {
          const value = this.average(pos, notBlocking);
          off[pos] = value;

          this.volume += value;
        } else {
          off[pos] = 0;
        }
      }
    }
  }

  // 自己和上下左右不实心的格子平均，取整以后减一。
  private average(pos: number, notBlocking: readonly boolean[]): number {
    const { WIDTH } = LevelGrid;
    const { cur } = this;
    let count = 1;
    let sum = at(cur, pos);

    for (const near of [pos - 1, pos + 1, pos - WIDTH, pos + WIDTH]) {
      if (at(notBlocking, near)) {
        sum += at(cur, near);
        count += 1;
      }
    }

    return sum >= count ? Math.trunc(sum / count) - 1 : 0;
  }

  seed(cell: number, amount: number): void {
    setAt(this.cur, cell, at(this.cur, cell) + amount);
    this.volume += amount;
  }

  clear(cell: number): void {
    this.volume -= at(this.cur, cell);
    setAt(this.cur, cell, 0);
  }

  // 查看格子时的说明，null 表示没有。
  tileDesc(): string | null {
    return null;
  }

  // 找到或者造出当前关卡里的这一种，加浓度。只放进关卡，要再交给 GameScene.addBlob 才会行动。
  // 格子不在地图里时抛错。原版记下日志、返回 null，调用方紧接着抛空指针。
  static seed<T extends Blob>(cell: number, amount: number, type: new () => T): T {
    if (!Number.isInteger(cell) || cell < 0 || cell >= LevelGrid.LENGTH) {
      throw new RangeError(`Blob.seed：格子 ${cell} 不在地图里。`);
    }

    let gas = Dungeon.level.blobOf(type);
    if (gas === null) {
      gas = new type();
      Dungeon.level.blobs.set(type, gas);
    }

    gas.seed(cell, amount);

    return gas;
  }
}
