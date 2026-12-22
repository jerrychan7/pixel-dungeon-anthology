// 对应 [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#WaterOfHealth,TXT_PROCCED,affectHero,affectItem,tileDesc)。
// 原版的 use 只设定粒子，归画面，不在这里。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Item } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { DewVial } from '@logic/items/DewVial';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { Journal } from '@logic/Journal';
import { notify } from '@logic/outside';
import { present } from '@shared/at';

const TXT_PROCCED = 'As you take a sip, you feel your wounds heal completely.';

export class WaterOfHealth extends WellWater {
  protected override affectHero(hero: Hero): boolean {
    notify({ kind: 'sound', name: Assets.SND_DRINK });

    PotionOfHealing.heal(hero);
    hero.belongings.uncurseEquipped();
    present(hero.buff(Hunger), '英雄的饥饿').satisfy(Hunger.STARVING);

    notify({
      kind: 'particles',
      at: { cell: this.pos, part: 'area' },
      name: 'shaft',
      count: 3,
      interval: 0.2,
    });

    Dungeon.hero.interrupt();

    GLog.p(TXT_PROCCED);

    Journal.remove('WELL_OF_HEALTH');

    return true;
  }

  protected override affectItem(item: Item): Item | null {
    if (item instanceof DewVial && !item.isFull()) {
      item.fill();
      Journal.remove('WELL_OF_HEALTH');
      return item;
    }

    return null;
  }

  override tileDesc(): string {
    return (
      'Power of health radiates from the water of this well. ' +
      'Take a sip from it to heal your wounds and satisfy hunger.'
    );
  }
}
