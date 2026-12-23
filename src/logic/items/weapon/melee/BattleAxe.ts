// 对应 [BattleAxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/BattleAxe.java#BattleAxe,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('BattleAxe.name');

export class BattleAxe extends MeleeWeapon {
  constructor() {
    super(4, 1.2, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.BATTLE_AXE;
  }

  override desc(): string {
    return t('BattleAxe.info');
  }
}
