// 对应 [NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#NPC,throwItem,beckon,interact)。

import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export abstract class NPC extends Mob {
  constructor() {
    super();
    this.HP = this.HT = 1;
    this.EXP = 0;

    this.hostile = false;
    this.state = this.PASSIVE;
  }

  // 把脚下最上面的一件物品扔到旁边。四周都不能站时，原版一直循环。
  protected throwItem(): void {
    const heap = Dungeon.level.heaps.get(this.pos);
    if (heap !== null) {
      let n: number;
      do {
        n = this.pos + at(LevelGrid.NEIGHBOURS8, Random.Int(8));
      } while (!at(LevelGrid.passable, n) && !at(LevelGrid.avoid, n));
      Dungeon.level.drop(heap.pickUp(), n).dropped(this.pos);
    }
  }

  override beckon(_cell: number): void {
    // 不理会召唤。
  }

  abstract interact(): void;
}
