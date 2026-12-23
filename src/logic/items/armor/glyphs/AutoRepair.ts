// 对应 [AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#AutoRepair,TXT_AUTO_REPAIR,GRAY,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Dungeon } from '@logic/Dungeon';
import { Glyph } from '@logic/items/armor/Armor';
import { t } from '@logic/items/armor/glyphs/i18n';

const GRAY: Glowing = { color: 0xcc8888, period: 1 };

export class AutoRepair extends Glyph {
  override proc(armor: Armor, _attacker: Char, defender: Char, damage: number): number {
    if (defender.isHero() && Dungeon.gold >= armor.tier) {
      Dungeon.gold -= armor.tier;
      armor.polish();
    }
    return damage;
  }

  override name(weaponName: string): string {
    return t('AutoRepair.name', { item: weaponName });
  }

  override glowing(): Glowing {
    return GRAY;
  }
}
