// 对应 [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#HuntressArmor,TXT_NO_ENEMIES,TXT_NOT_HUNTRESS,AC_SPECIAL,targets,special,doSpecial,doEquip,desc)。
// 原版的 targets 记着每把刀对应哪个怪物，这里由每把刀的后续函数自己记住怪物，字段只剩还有几把刀没飞到。

import type { Hero } from '@logic/actors/hero/Hero';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { Item } from '@logic/items/Item';
import { Shuriken } from '@logic/items/weapon/missiles/Shuriken';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { at } from '@shared/at';

const TXT_NO_ENEMIES = 'No enemies in sight';

const AC_SPECIAL = 'SPECTRAL BLADES';

const TXT_NOT_HUNTRESS = 'Only huntresses can use this armor!';

export class HuntressArmor extends ClassArmor {
  constructor() {
    super();
    this.nameValue = 'huntress cloak';
    this.imageValue = ItemSpriteSheet.ARMOR_HUNTRESS;
  }

  override special(): string {
    return AC_SPECIAL;
  }

  private targets = 0;

  override doSpecial(): void {
    const proto = new Shuriken();

    for (const mob of Dungeon.level.mobs) {
      if (at(LevelGrid.fieldOfView, mob.pos)) {
        const wait = waitFor(() => {
          const hero = Item.curUser;
          hero.attack(mob);
          this.targets -= 1;
          if (this.targets === 0) {
            hero.spendAndNext(hero.attackDelay());
          }
        });
        notify({
          kind: 'missile',
          from: Item.curUser.pos,
          to: mob.pos,
          look: { image: proto.image(), glowing: proto.glowing() },
          wait,
        });

        this.targets += 1;
      }
    }

    if (this.targets === 0) {
      GLog.w(TXT_NO_ENEMIES);
      return;
    }

    const hero = Item.curUser;
    hero.HP -= Math.trunc(hero.HP / 3);

    hero.sprite.zap(hero.pos);
    hero.busy();
  }

  override doEquip(hero: Hero): boolean {
    if (hero.heroClass === HeroClass.HUNTRESS) {
      return super.doEquip(hero);
    }
    GLog.w(TXT_NOT_HUNTRESS);
    return false;
  }

  override desc(): string {
    return (
      'A huntress in such cloak can create a fan of spectral blades. Each of these blades ' +
      "will target a single enemy in the huntress's field of view, inflicting damage depending " +
      'on her currently equipped melee weapon.'
    );
  }
}
