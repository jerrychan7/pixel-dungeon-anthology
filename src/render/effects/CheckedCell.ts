// 对应 [CheckedCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/CheckedCell.java)。

import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Image } from '@render/noosa/Image';
import { TextureCache } from '@render/textures/TextureCache';

export class CheckedCell extends Image {
  private remaining = 0.8;

  constructor(pos: number) {
    super(TextureCache.createSolid(0xff55aaff));
    this.origin.set(0.5);

    this.point(
      DungeonTilemap.tileToWorld(pos).offset(DungeonTilemap.SIZE / 2, DungeonTilemap.SIZE / 2),
    );
  }

  override update(): void {
    this.remaining -= Game.elapsed;
    if (this.remaining > 0) {
      this.alpha(this.remaining);
      this.scale.set(DungeonTilemap.SIZE * this.remaining);
    } else {
      this.killAndErase();
    }
  }
}
