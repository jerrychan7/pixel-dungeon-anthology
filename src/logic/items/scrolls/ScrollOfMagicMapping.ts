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

const TXT_LAYOUT = 'You are now aware of the level layout.';

export class ScrollOfMagicMapping extends Scroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Magic Mapping';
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

    GLog.i(TXT_LAYOUT);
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
    return (
      'When this scroll is read, an image of crystal clarity will be etched into your memory, ' +
      'alerting you to the precise layout of the level and revealing all hidden secrets. ' +
      'The locations of items and creatures will remain unknown.'
    );
  }

  override price(): number {
    return this.isKnown() ? 25 * this.quantityValue : super.price();
  }
}
