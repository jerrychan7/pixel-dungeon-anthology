// 对应 [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#Amulet,AC_END,actions,execute,doPickUp,showAmuletScene,isIdentified,isUpgradable,info)。

import type { Hero } from '@logic/actors/hero/Hero';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Badges } from '@logic/Badges';
import { DungeonSaves } from '@logic/DungeonSaves';
import { Item } from '@logic/items/Item';
import { leaveToAmulet } from '@logic/leaving';
import { Statistics } from '@logic/Statistics';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { t } from '@logic/items/i18n';

const NAME = () => t('Amulet.name');

const AC_END = 'END THE GAME';

export class Amulet extends Item {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.AMULET;
    this.unique = true;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(AC_END);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action === AC_END) {
      this.showAmuletScene(false);
    } else {
      super.execute(hero, action);
    }
  }

  override doPickUp(hero: Hero): boolean {
    if (!super.doPickUp(hero)) {
      return false;
    }

    if (!Statistics.amuletObtained) {
      Statistics.amuletObtained = true;
      Badges.validateVictory();

      this.showAmuletScene(true);
    }

    return true;
  }

  // 护身符页选择留下时重新读档，所以要先存。存不下时不切换，和原版一样不报错。
  private showAmuletScene(showText: boolean): void {
    try {
      DungeonSaves.saveAll();
    } catch (error) {
      if (error instanceof NotRegisteredError) {
        throw error;
      }
      console.error('打开护身符页之前存档失败', error);
      return;
    }
    leaveToAmulet(!showText);
  }

  override isIdentified(): boolean {
    return true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override info(): string {
    return t('Amulet.info');
  }
}
