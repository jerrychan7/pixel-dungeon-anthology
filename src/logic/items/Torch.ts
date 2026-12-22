// 对应 [Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#Torch,AC_LIGHT,TIME_TO_LIGHT,actions,execute,isUpgradable,isIdentified,price,info)。

import type { Hero } from '@logic/actors/hero/Hero';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Light } from '@logic/actors/buffs/Light';
import { Item } from '@logic/items/Item';

const TIME_TO_LIGHT = 1;

export class Torch extends Item {
  static readonly AC_LIGHT: string = 'LIGHT';

  constructor() {
    super();
    this.nameValue = 'torch';
    this.imageValue = ItemSpriteSheet.TORCH;
    this.stackable = true;
    this.defaultAction = Torch.AC_LIGHT;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(Torch.AC_LIGHT);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action !== Torch.AC_LIGHT) {
      super.execute(hero, action);
      return;
    }

    hero.spend(TIME_TO_LIGHT);
    hero.busy();

    hero.sprite.operate(hero.pos);

    this.detach(hero.belongings.backpack);
    Buff.affect(hero, Light, Light.DURATION);

    hero.sprite.start('flame', 0.2, 3, 'center');
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override price(): number {
    return 10 * this.quantityValue;
  }

  override info(): string {
    return "It's an indispensable item in The Demon Halls, which are notorious for their poor ambient lighting.";
  }
}
