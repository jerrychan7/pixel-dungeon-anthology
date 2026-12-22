// 对应 [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#WellWater,pos,restoreFromBundle,evolve,affect,affectHero,affectItem,seed,affectCell)。
// 三种井水都继承它，所以判断和查找它们时用 classOf。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import type { Item } from '@logic/items/Item';
import { Blob } from '@logic/actors/blobs/Blob';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Journal, JournalFeature } from '@logic/Journal';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { at, present, setAt } from '@shared/at';

export abstract class WellWater extends Blob {
  // 有水的格子。不存档，恢复时从浓度里找。
  protected pos = 0;

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    const pos = this.cur.findIndex((value) => value > 0);
    if (pos !== -1) {
      this.pos = pos;
    }
  }

  protected override evolve(): void {
    this.volume = at(this.cur, this.pos);
    setAt(this.off, this.pos, this.volume);

    if (at(Dungeon.visible, this.pos)) {
      if (this instanceof classOf('WaterOfAwareness')) {
        Journal.add(JournalFeature.WELL_OF_AWARENESS);
      } else if (this instanceof classOf('WaterOfHealth')) {
        Journal.add(JournalFeature.WELL_OF_HEALTH);
      } else if (this instanceof classOf('WaterOfTransmutation')) {
        Journal.add(JournalFeature.WELL_OF_TRANSMUTATION);
      }
    }
  }

  // 水用完了。
  private dryUp(): void {
    this.volume = 0;
    setAt(this.off, this.pos, 0);
    setAt(this.cur, this.pos, 0);
  }

  // 返回真表示起了作用，井要变成空井。
  protected affect(): boolean {
    if (this.pos === Dungeon.hero.pos && this.affectHero(Dungeon.hero)) {
      this.dryUp();
      return true;
    }

    // 英雄站在上面、但没有起作用时，也接着看物品。
    const heap = Dungeon.level.heaps.get(this.pos);
    if (heap === null) {
      return false;
    }

    const oldItem = present(heap.peek(), '井上的物品');
    const newItem = this.affectItem(oldItem);

    if (newItem !== null) {
      // 还是同一件时，只是它自己变了，不用替换。
      if (newItem !== oldItem) {
        if (oldItem.quantity() > 1) {
          oldItem.setQuantity(oldItem.quantity() - 1);
          heap.drop(newItem);
        } else {
          heap.replace(oldItem, newItem);
        }
      }

      heap.changed();
      this.dryUp();

      return true;
    }

    let newPlace = 0;
    do {
      newPlace = this.pos + at(LevelGrid.NEIGHBOURS8, Random.Int(8));
    } while (!at(LevelGrid.passable, newPlace) && !at(LevelGrid.avoid, newPlace));
    Dungeon.level.drop(heap.pickUp(), newPlace).dropped(this.pos);

    return false;
  }

  protected affectHero(_hero: Hero): boolean {
    return false;
  }

  // 返回 null 表示没有作用；返回原来那件表示只改了它自己；返回新的一件表示换掉。
  protected affectItem(_item: Item): Item | null {
    return null;
  }

  override seed(cell: number, amount: number): void {
    setAt(this.cur, this.pos, 0);
    this.pos = cell;
    setAt(this.cur, cell, amount);
    this.volume = amount;
  }

  static affectCell(cell: number): void {
    // 逐个取、逐个试，前一种起了作用就不再看后面的。
    const waters: readonly (() => WellWater | null)[] = [
      () => Dungeon.level.blobOf(classOf('WaterOfHealth')),
      () => Dungeon.level.blobOf(classOf('WaterOfAwareness')),
      () => Dungeon.level.blobOf(classOf('WaterOfTransmutation')),
    ];
    for (const find of waters) {
      const water = find();
      if (water !== null && water.volume > 0 && water.pos === cell && water.affect()) {
        Dungeon.level.set(cell, Terrain.EMPTY_WELL);
        GameScene.updateMap(cell);

        return;
      }
    }
  }
}
