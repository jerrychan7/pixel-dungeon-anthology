// 对应 [ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#ScrollOfMagicMapping,TXT_LAYOUT,doRead,discover,desc,price)。

import { Assets } from '@content/Assets';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { at } from '@shared/at';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfMagicMapping.name');

export class ScrollOfMagicMapping extends Scroll {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override doRead(): void {
    const { level } = Dungeon;

    let noticed = false;

    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      const terr = at(level.map, i);

      if (at(LevelGrid.discoverable, i)) {
        level.mapped[i] = true;
        if ((Terrain.flags(terr) & Terrain.SECRET) !== 0) {
          level.set(i, Terrain.discover(terr));
          GameScene.updateMap(i);

          if (at(Dungeon.visible, i)) {
            GameScene.discoverTile(i, terr);
            ScrollOfMagicMapping.discover(i);

            noticed = true;
          }
        }
      }
    }
    Dungeon.observe();

    GLog.i(() => t('ScrollOfMagicMapping.layout'));
    if (noticed) {
      notify({ kind: 'sound', name: Assets.SND_SECRET });
    }

    Item.curUser.sprite.spellIcon('map');
    notify({ kind: 'sound', name: Assets.SND_READ });
    Invisibility.dispel();

    this.setKnown();

    this.readAnimation();
  }

  // 只放粒子，不改地图。
  static discover(cell: number): void {
    notify({
      kind: 'particles',
      at: { cell, part: 'area' },
      name: 'discover',
      count: 4,
      interval: 0.1,
    });
  }

  override desc(): string {
    return t('ScrollOfMagicMapping.info');
  }

  override price(): number {
    return this.isKnown() ? 25 * this.quantityValue : super.price();
  }
}
