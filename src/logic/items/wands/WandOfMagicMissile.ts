// 对应 [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#WandOfMagicMissile,AC_DISENCHANT,TXT_SELECT_WAND,TXT_DISENCHANTED,TIME_TO_DISENCHANT,disenchantEquipped,L52-L55,actions,onZap,execute,isKnown,setKnown,initialCharges,itemSelector,desc)。
// 原版的字段 disenchantEquipped 只在提问前后用，这里是 execute 里的局部变量。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { itemOf } from '@logic/item-refs';
import { Item } from '@logic/items/Item';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { Wand } from '@logic/items/wands/Wand';
import { notify, Random } from '@logic/outside';
import { ask } from '@logic/questions';
import { Utils } from '@shared/Utils';
import { present } from '@shared/at';

const TXT_SELECT_WAND = 'Select a wand to upgrade';

const TXT_DISENCHANTED =
  'you disenchanted the Wand of Magic Missile and used its essence to upgrade your %s';

const TIME_TO_DISENCHANT = 2;

export class WandOfMagicMissile extends Wand {
  static readonly AC_DISENCHANT = 'DISENCHANT';

  constructor() {
    super();
    this.nameValue = 'Wand of Magic Missile';
    this.imageValue = ItemSpriteSheet.WAND_MAGIC_MISSILE;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    if (this.level() > 0) {
      actions.push(WandOfMagicMissile.AC_DISENCHANT);
    }
    return actions;
  }

  protected override onZap(cell: number): void {
    const ch = Actor.findChar(cell);
    if (ch !== null) {
      const level = this.power();

      ch.damage(Random.Int(1, 6 + level * 2), this);
      ch.sprite.splash(0x99ccff, Math.trunc(level / 2) + 2);

      if (ch === Item.curUser && !ch.isAlive()) {
        Dungeon.fail(Utils.format(ResultDescriptions.WAND, this.nameValue, Dungeon.depth));
        GLog.n('You killed yourself with your own Wand of Magic Missile...');
      }
    }
  }

  override execute(hero: Hero, action: string): void {
    if (action === WandOfMagicMissile.AC_DISENCHANT) {
      const equipped = hero.belongings.weapon === this;
      if (equipped) {
        // 没有停止充能，和原版一样。
        hero.belongings.weapon = null;
        this.updateQuickslot();
      } else {
        this.detach(hero.belongings.backpack);
      }

      Item.curUser = hero;
      ask({ kind: 'item', mode: 'wand', title: TXT_SELECT_WAND }, (answer) => {
        if (answer === null) {
          this.putBack(equipped);
          return;
        }
        if (!('item' in answer)) {
          throw new TypeError('选物品的问题，回答里没有物品。');
        }
        WandOfMagicMissile.disenchantInto(present(itemOf(answer.item), '要升级的法杖'));
      });
    } else {
      super.execute(hero, action);
    }
  }

  // 原版 itemSelector 选了法杖的那一半：给选中的升一级。
  private static disenchantInto(item: Item): void {
    const hero = Item.curUser;
    notify({ kind: 'sound', name: Assets.SND_EVOKE });
    ScrollOfUpgrade.upgrade(hero);
    Item.evoke(hero);

    // 用的是升级以前的名字。
    GLog.w(TXT_DISENCHANTED, item.name());

    item.upgrade();
    hero.spendAndNext(TIME_TO_DISENCHANT);

    Badges.validateItemLevelAquired(item);
  }

  // 原版 itemSelector 没有选的那一半：放回原处。
  private putBack(equipped: boolean): void {
    const hero = Item.curUser;
    if (equipped) {
      hero.belongings.weapon = this;
      this.updateQuickslot();
    } else {
      this.collect(hero.belongings.backpack);
    }
  }

  // 没有登记外观，总是认识。
  override isKnown(): boolean {
    return true;
  }

  override setKnown(): void {
    // 什么也不做，也不检查徽章。
  }

  // 父类构造时就会调用，不能用自己的字段。
  protected override initialCharges(): number {
    return 3;
  }

  override desc(): string {
    return 'This wand launches missiles of pure magical energy, dealing moderate damage to a target creature.';
  }
}
