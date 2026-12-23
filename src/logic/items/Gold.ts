// 对应 [Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#Gold,TXT_COLLECT,TXT_INFO,TXT_INFO_1,TXT_VALUE,actions,doPickUp,isUpgradable,isIdentified,info,random,VALUE,storeInBundle,restoreFromBundle)。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import type { ItemCategory } from '@content/ItemCategory';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';
import { notify, Random } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { t } from '@logic/items/i18n';

const NAME = () => t('Gold.name');

const TXT_VALUE = '%+d';

const VALUE = 'value';

export class Gold extends Item {
  // 数量就是金额，可以是 0。
  constructor(value = 1) {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.GOLD;
    this.stackable = true;
    this.quantityValue = value;
  }

  // 返回新的空列表，调用方可能往里加。
  override actions(_hero: Hero): string[] {
    return [];
  }

  override category(): ItemCategory {
    return 'GOLD';
  }

  // 不进背包。
  override doPickUp(hero: Hero): boolean {
    Dungeon.gold += this.quantityValue;
    Statistics.goldCollected += this.quantityValue;
    Badges.validateGoldCollected();

    notify({ kind: 'pickedUp', look: this.look() });
    hero.sprite.showStatus('neutral', TXT_VALUE, this.quantityValue);
    hero.spendAndNext(Item.TIME_TO_PICK_UP);

    notify({ kind: 'sound', name: Assets.SND_GOLD, volume: 1, rate: { min: 0.9, max: 1.1 } });

    return true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    switch (this.quantityValue) {
      case 0:
        return t('Gold.collect');
      case 1:
        return t('Gold.one', { hint: t('Gold.collect') });
      default:
        return t('Gold.pile', { amount: this.quantityValue, hint: t('Gold.collect') });
    }
  }

  override random(): this {
    this.quantityValue = Random.Int(20 + Dungeon.depth * 10, 40 + Dungeon.depth * 20);
    return this;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(VALUE, this.quantityValue);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.quantityValue = bundle.getInt(VALUE);
  }
}
