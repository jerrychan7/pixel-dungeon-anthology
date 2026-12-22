// 对应 [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#WaterOfAwareness,TXT_PROCCED,affectHero,affectItem,tileDesc)。
// 原版的 use 只设定粒子，归画面，不在这里。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Item } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { Awareness } from '@logic/actors/buffs/Awareness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Journal } from '@logic/Journal';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

const TXT_PROCCED =
  'As you take a sip, you feel the knowledge pours into your mind. ' +
  'Now you know everything about your equipped items. Also you sense ' +
  'all items on the level and know all its secrets.';

function discoverSecrets(): void {
  for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
    const terr = at(Dungeon.level.map, i);
    if ((Terrain.flags(terr) & Terrain.SECRET) !== 0) {
      Dungeon.level.set(i, Terrain.discover(terr));
      GameScene.updateMap(i);

      if (at(Dungeon.visible, i)) {
        GameScene.discoverTile(i, terr);
      }
    }
  }
}

export class WaterOfAwareness extends WellWater {
  protected override affectHero(hero: Hero): boolean {
    notify({ kind: 'sound', name: Assets.SND_DRINK });
    notify({ kind: 'identified', at: { cell: this.pos, part: 'center' } });

    hero.belongings.observe();

    discoverSecrets();

    // 先有察觉，再更新视野，才看得见物品。
    Buff.affect(hero, Awareness, Awareness.DURATION);
    Dungeon.observe();

    Dungeon.hero.interrupt();

    GLog.p(TXT_PROCCED);

    Journal.remove('WELL_OF_AWARENESS');

    return true;
  }

  protected override affectItem(item: Item): Item | null {
    if (item.isIdentified()) {
      return null;
    }
    item.identify();
    Badges.validateItemLevelAquired(item);

    notify({ kind: 'identified', at: { cell: this.pos, part: 'center' } });

    Journal.remove('WELL_OF_AWARENESS');

    return item;
  }

  override tileDesc(): string {
    return (
      'Power of knowledge radiates from the water of this well. ' +
      'Take a sip from it to reveal all secrets of equipped items.'
    );
  }
}
