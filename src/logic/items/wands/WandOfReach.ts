// 对应 [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#WandOfReach,TXT_YOU_NOW_HAVE,onZap,transport,fx,desc)。

import type { Heap } from '@logic/items/Heap';
import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { GameScene } from '@logic/GameScene';
import { Actor } from '@logic/actors/Actor';
import { Swap } from '@logic/effects/Swap';
import { Dewdrop } from '@logic/items/Dewdrop';
import { HeapType } from '@logic/items/HeapType';
import { Item } from '@logic/items/Item';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { Wand } from '@logic/items/wands/Wand';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { at } from '@shared/at';

const TXT_YOU_NOW_HAVE = 'You have magically transported %s into your backpack';

export class WandOfReach extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Reach';
    this.hitChars = false;
  }

  protected override onZap(_cell: number): void {
    const reach = Math.min(Ballistica.distance, this.power() + 4);

    let mapUpdated = false;
    for (let i = 1; i < reach; i++) {
      const c = at(Ballistica.trace, i);

      const before = at(Dungeon.level.map, c);

      const ch = Actor.findChar(c);
      if (ch !== null) {
        Actor.addDelayed(new Swap(Item.curUser, ch), -1);
        break;
      }

      const heap = Dungeon.level.heaps.get(c);
      if (heap !== null) {
        WandOfReach.reachHeap(heap);
        break;
      }

      Dungeon.level.press(c, null);
      if (before === Terrain.OPEN_DOOR) {
        Dungeon.level.set(c, Terrain.DOOR);
        GameScene.updateMap(c);
      } else if (at(LevelGrid.water, c)) {
        notify({ kind: 'ripple', cell: c });
      }

      mapUpdated = mapUpdated || at(Dungeon.level.map, c) !== before;
    }

    if (mapUpdated) {
      Dungeon.observe();
    }
  }

  // 原版写在 onZap 里。出售的、上锁的、水晶的、隐藏的，什么也不做。
  private static reachHeap(heap: Heap): void {
    switch (heap.type) {
      case HeapType.HEAP:
        WandOfReach.transport(heap);
        break;
      case HeapType.CHEST:
      case HeapType.MIMIC:
      case HeapType.TOMB:
      case HeapType.SKELETON:
        heap.open(Item.curUser);
        break;
      case HeapType.FOR_SALE:
      case HeapType.LOCKED_CHEST:
      case HeapType.CRYSTAL_CHEST:
      case HeapType.HIDDEN:
        break;
    }
  }

  private static transport(heap: Heap): void {
    const hero = Item.curUser;
    const item = heap.pickUp();
    if (item.doPickUp(hero)) {
      if (!(item instanceof Dewdrop)) {
        // 原版另外写了神力药水，它继承力量药水。
        const important =
          (item instanceof ScrollOfUpgrade ||
            item instanceof ScrollOfEnchantment ||
            item instanceof PotionOfStrength) &&
          item.isKnown();
        if (important) {
          GLog.p(TXT_YOU_NOW_HAVE, item.name());
        } else {
          GLog.i(TXT_YOU_NOW_HAVE, item.name());
        }
      }
    } else {
      Dungeon.level.drop(item, hero.pos).dropped();
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'force', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return (
      'This utility wand can be used to grab objects from a distance and to switch places with enemies. ' +
      'Waves of magic force radiated from it will affect all cells on their way triggering traps, ' +
      'trampling high vegetation, opening closed doors and closing open ones.'
    );
  }
}
