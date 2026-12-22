// 对应 [BattleAxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/BattleAxe.java#BattleAxe,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';

export class BattleAxe extends MeleeWeapon {
  constructor() {
    super(4, 1.2, 1);
    this.nameValue = 'battle axe';
    this.imageValue = ItemSpriteSheet.BATTLE_AXE;
  }

  override desc(): string {
    return 'The enormous steel head of this battle axe puts considerable heft behind each stroke.';
  }
}
