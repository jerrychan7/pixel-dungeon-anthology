// 对应 [BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java)。
// 对应 [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#use,emitter)。基类的 use 记下发射器，这里由 GameScene 按气体记。
// 各种气体改写的 use 合成下面的一张表：
// 对应 [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#use)、[Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#use)、[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#use)、[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#use)、[ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#use)、[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#use)、[ParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ParalyticGas.java#use)、[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#use)、[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#use)、[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#use)、[WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#use)、[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#use)。

import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Emitter, type EmitterFactory } from '@render/noosa/particles/Emitter';
import { renderRandom } from '@render/render-random';
import { at, present } from '@shared/at';
import { FlameParticle } from './particles/FlameParticle';
import { LeafParticle } from './particles/LeafParticle';
import { SacrificialParticle } from './particles/SacrificialParticle';
import { ShaftParticle } from './particles/ShaftParticle';
import { WebParticle } from './particles/WebParticle';
import { Speck } from './Speck';

export interface ViewBlob {
  readonly volume: number;
  readonly cur: readonly number[];
}

// 键是类的编号。值是粒子和发射间隔；取工厂写成函数，用到时才建。
const USES: Readonly<Record<string, readonly [() => EmitterFactory, number]>> = {
  'actors.blobs.Fire': [() => FlameParticle.FACTORY, 0.03],
  'actors.blobs.ToxicGas': [() => Speck.factory(Speck.TOXIC), 0.6],
  'actors.blobs.ParalyticGas': [() => Speck.factory(Speck.PARALYSIS), 0.6],
  'actors.blobs.ConfusionGas': [() => Speck.factory(Speck.CONFUSION, true), 0.6],
  'actors.blobs.Web': [() => WebParticle.FACTORY, 0.4],
  'actors.blobs.Foliage': [() => ShaftParticle.FACTORY, 0.9],
  'actors.blobs.Regrowth': [() => LeafParticle.LEVEL_SPECIFIC, 0.2],
  'actors.blobs.SacrificialFire': [() => SacrificialParticle.FACTORY, 0.04],
  'actors.blobs.Alchemy': [() => Speck.factory(Speck.BUBBLE), 0.4],
  'actors.blobs.WaterOfAwareness': [() => Speck.factory(Speck.QUESTION), 0.3],
  'actors.blobs.WaterOfHealth': [() => Speck.factory(Speck.HEALING), 0.5],
  'actors.blobs.WaterOfTransmutation': [() => Speck.factory(Speck.CHANGE), 0.2],
};

export class BlobEmitter extends Emitter {
  private readonly blob: ViewBlob;

  /** id 是气体类的编号。没有画法的气体不发射。 */
  constructor(blob: ViewBlob, id: string) {
    super();
    this.blob = blob;

    const use = USES[id];
    if (use !== undefined) {
      const [factory, interval] = use;
      this.pour(present(factory(), `${id} 的粒子`), interval);
    }
  }

  protected override emit(index: number): void {
    if (this.blob.volume <= 0) {
      return;
    }

    const size = DungeonTilemap.SIZE;

    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      if (at(this.blob.cur, i) > 0 && at(Dungeon.visible, i)) {
        const x = ((i % LevelGrid.WIDTH) + renderRandom.Float()) * size;
        const y = (Math.trunc(i / LevelGrid.WIDTH) + renderRandom.Float()) * size;
        this.factory.emit(this, index, x, y);
      }
    }
  }
}
