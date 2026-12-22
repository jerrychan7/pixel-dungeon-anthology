// 对应 [Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#Regrowth,evolve)。
// 原版的 use 只设定粒子，归画面，不在这里。

import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { Roots } from '@logic/actors/buffs/Roots';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { at } from '@shared/at';

// 这种地形会不会长成高草。草地只在浓度高时才长。
function grows(terrain: number, dense: boolean): boolean {
  return (
    terrain === Terrain.EMPTY ||
    terrain === Terrain.EMBERS ||
    terrain === Terrain.EMPTY_DECO ||
    (terrain === Terrain.GRASS && dense)
  );
}

function showGrown(cell: number, oldTile: number): void {
  GameScene.updateMap(cell);
  if (at(Dungeon.visible, cell)) {
    GameScene.discoverTile(cell, oldTile);
  }
}

export class Regrowth extends Blob {
  protected override evolve(): void {
    super.evolve();

    if (this.volume > 0) {
      let mapUpdated = false;

      for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
        // 有没有看扩散后的 off，浓不浓看扩散前的 cur。
        if (at(this.off, i) > 0) {
          const c = at(Dungeon.level.map, i);
          if (grows(c, at(this.cur, i) > 9)) {
            // 原版按浓度算出草或者高草，写进去的却总是高草。
            Dungeon.level.set(i, Terrain.HIGH_GRASS);
            mapUpdated = true;

            showGrown(i, c);
          }

          const ch = Actor.findChar(i);
          if (ch !== null) {
            Buff.prolong(ch, Roots, Actor.TICK);
          }
        }
      }

      if (mapUpdated) {
        Dungeon.observe();
      }
    }
  }
}
