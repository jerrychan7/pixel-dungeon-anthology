// 对应 [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#Shopkeeper,act,damage,add,flee,reset,description,sell,itemSelector,interact)。
// sell 和 itemSelector 是选物品、再打开交易窗口，写在 trade.ts 的 askToSell 里，这里只调用它。
// 有子类，是底层文件。

import type { Buff } from '@logic/actors/buffs/Buff';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { HeapType } from '@logic/items/HeapType';
import { askToSell } from '@logic/items/trade';
import { notify } from '@logic/outside';

export class Shopkeeper extends NPC {
  constructor() {
    super();
    this.name = 'shopkeeper';
    this.spriteId = 'ShopkeeperSprite';
  }

  // 不调用父类的 act：不更新视野，不挑对手，也不走状态。
  override act(): boolean {
    this.throwItem();

    this.sprite.turnTo(this.pos, Dungeon.hero.pos);
    this.spend(Actor.TICK);
    return true;
  }

  // 伤害是 0 也逃走。
  override damage(_dmg: number, _src: object): void {
    this.flee();
  }

  override add(_buff: Buff): void {
    this.flee();
  }

  // 一次攻击既伤人又加状态时会连续调用两次，第二次不能出错。
  protected flee(): void {
    this.destroyGoods();
    this.destroy();

    this.sprite.vanish();
    notify({
      kind: 'particles',
      at: { cell: this.pos, part: 'area' },
      name: 'elmo',
      count: 6,
      interval: 0,
    });
  }

  // 两种店主的 flee 开头相同的一段。
  protected destroyGoods(): void {
    // values 返回的是新数组，途中删除物品堆不影响遍历。
    for (const heap of Dungeon.level.heaps.values()) {
      if (heap.type === HeapType.FOR_SALE) {
        notify({
          kind: 'particles',
          at: { cell: heap.pos, part: 'area' },
          name: 'elmo',
          count: 4,
          interval: 0,
        });
        heap.destroy();
      }
    }
  }

  override reset(): boolean {
    return true;
  }

  override description(): string {
    return (
      'This stout guy looks more appropriate for a trade district in some large city ' +
      'than for a dungeon. His prices explain why he prefers to do business here.'
    );
  }

  override interact(): void {
    askToSell();
  }
}
