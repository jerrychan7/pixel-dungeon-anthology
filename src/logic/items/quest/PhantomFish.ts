// 对应 [PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#PhantomFish,AC_EAT,TIME_TO_EAT,actions,execute,isUpgradable,isIdentified,info)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';

const AC_EAT = 'EAT';

const TIME_TO_EAT = 2;

// 能吃，但不是 Food：不填饥饿，也不计入吃东西的统计。
export class PhantomFish extends Item {
  constructor() {
    super();
    this.nameValue = 'phantom fish';
    this.imageValue = ItemSpriteSheet.PHANTOM;

    this.unique = true;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(AC_EAT);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action === AC_EAT) {
      this.detach(hero.belongings.backpack);

      hero.sprite.operate(hero.pos);
      hero.busy();
      notify({ kind: 'sound', name: Assets.SND_EAT });
      notify({ kind: 'sound', name: Assets.SND_MELD });

      GLog.i('You see your hands turn invisible!');
      Buff.affect(hero, Invisibility, Invisibility.DURATION);

      hero.spend(TIME_TO_EAT);
    } else {
      super.execute(hero, action);
    }
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return (
      'You can barely see this tiny translucent fish in the air. ' +
      'In the water it becomes effectively invisible.'
    );
  }
}
