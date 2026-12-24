// 对应 [MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#MageArmor,AC_SPECIAL,TXT_NOT_MAGE,special,desc,doSpecial,doEquip)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Roots } from '@logic/actors/buffs/Roots';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { Item } from '@logic/items/Item';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { at } from '@shared/at';
import { t } from '@logic/items/armor/i18n';

const NAME = () => t('MageArmor.name');

const AC_SPECIAL = 'MOLTEN EARTH';

export class MageArmor extends ClassArmor {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.ARMOR_MAGE;
  }

  override special(): string {
    return AC_SPECIAL;
  }

  override doSpecial(): void {
    const hero = Item.curUser;

    // 店主被加上状态会逃走，从 mobs 里删掉自己，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      if (at(LevelGrid.fieldOfView, mob.pos)) {
        Buff.affect(mob, Burning).reignite(mob);
        Buff.prolong(mob, Roots, 3);
      }
    }

    hero.HP -= Math.trunc(hero.HP / 3);

    hero.spend(Actor.TICK);
    hero.sprite.operate(hero.pos);
    hero.busy();

    hero.sprite.start('elmo', 0.15, 4, 'center');
    notify({ kind: 'sound', name: Assets.SND_READ });
  }

  override doEquip(hero: Hero): boolean {
    if (hero.heroClass === HeroClass.MAGE) {
      return super.doEquip(hero);
    }
    GLog.w(() => t('MageArmor.notMage'));
    return false;
  }

  override desc(): string {
    return t('MageArmor.info');
  }
}
