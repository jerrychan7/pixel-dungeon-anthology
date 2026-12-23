// 对应 [Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#Foliage,evolve,tileDesc)。
// 原版的 use 只设定粒子，归画面，不在这里。

import { t } from '@logic/actors/blobs/i18n';
import { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Journal } from '@logic/Journal';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { at } from '@shared/at';

export class Foliage extends Blob {
  protected override evolve(): void {
    const from = LevelGrid.WIDTH + 1;
    const to = LevelGrid.LENGTH - LevelGrid.WIDTH - 1;

    const map = Dungeon.level.map;
    let regrowth = false;

    let visible = false;

    for (let pos = from; pos < to; pos += 1) {
      const light = at(this.cur, pos);
      if (light > 0) {
        this.off[pos] = light;
        this.volume += light;

        if (at(map, pos) === Terrain.EMBERS) {
          // 原版直接写地图，没有更新标志，所以这块草暂时不能烧。
          map[pos] = Terrain.GRASS;
          regrowth = true;
        }

        visible = visible || at(Dungeon.visible, pos);
      } else {
        this.off[pos] = 0;
      }
    }

    const hero = Dungeon.hero;
    if (hero.isAlive() && hero.visibleEnemies() === 0 && at(this.cur, hero.pos) > 0) {
      Buff.affect(hero, Shadows).prolong();
    }

    if (regrowth) {
      GameScene.updateMap();
    }

    if (visible) {
      Journal.add('GARDEN');
    }
  }

  override tileDesc(): string {
    return t('Foliage.tileDesc');
  }
}
