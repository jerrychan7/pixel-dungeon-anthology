// 对应 [WarHammer.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/WarHammer.java#WarHammer,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class WarHammer extends MeleeWeapon {
  constructor() {
    super(5, 1.2, 1);
    this.nameValue = 'war hammer';
    this.imageValue = ItemSpriteSheet.WAR_HAMMER;
  }

  override desc(): string {
    return (
      'Few creatures can withstand the crushing blow of this towering mass of lead and steel, ' +
      'but only the strongest of adventurers can use it effectively.'
    );
  }
}
