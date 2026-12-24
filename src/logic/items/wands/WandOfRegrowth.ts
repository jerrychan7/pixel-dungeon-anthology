// 对应 [WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#WandOfRegrowth,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { GameScene } from '@logic/GameScene';
import { Blob } from '@logic/actors/blobs/Blob';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { Terrain } from '@logic/levels/Terrain';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { at } from '@shared/at';
import { t } from '@logic/items/wands/i18n';

const NAME = () => t('WandOfRegrowth.name');

export class WandOfRegrowth extends Wand {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override onZap(cell: number): void {
    for (let i = 1; i < Ballistica.distance - 1; i++) {
      const p = at(Ballistica.trace, i);
      const c = at(Dungeon.level.map, p);
      if (c === Terrain.EMPTY || c === Terrain.EMBERS || c === Terrain.EMPTY_DECO) {
        Dungeon.level.set(p, Terrain.GRASS);
        GameScene.updateMap(p);
        if (at(Dungeon.visible, p)) {
          GameScene.discoverTile(p, c);
        }
      }
    }

    const c = at(Dungeon.level.map, cell);
    if (
      c === Terrain.EMPTY ||
      c === Terrain.EMBERS ||
      c === Terrain.EMPTY_DECO ||
      c === Terrain.GRASS ||
      c === Terrain.HIGH_GRASS
    ) {
      GameScene.addBlob(Blob.seed(cell, (this.power() + 2) * 20, Regrowth));
    } else {
      GLog.i(() => t('WandOfRegrowth.nothing'));
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'foliage', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return t('WandOfRegrowth.info');
  }
}
