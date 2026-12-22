// 对应 [PlantSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/PlantSprite.java)。
// 原版的两个 reset 重载：给图编号的叫 reset，给植物的叫 grow（参数是格子和图编号）。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Image } from '@render/noosa/Image';
import { TextureFilm } from '@render/noosa/TextureFilm';
import { at, present } from '@shared/at';

const DELAY = 0.2;

export class PlantSprite extends Image {
  private state: 'growing' | 'normal' | 'withering' = 'normal';
  private time = 0;
  private pos = -1;
  private readonly film: TextureFilm;

  constructor(image?: number) {
    super(Assets.PLANTS);

    this.film = new TextureFilm(this.texture, 16, 16);
    this.origin.set(8, 12);

    if (image !== undefined) {
      this.reset(image);
    }
  }

  grow(pos: number, image: number): void {
    this.revive();

    this.reset(image);
    this.alpha(1);

    this.pos = pos;
    this.x = (pos % LevelGrid.WIDTH) * DungeonTilemap.SIZE;
    this.y = Math.trunc(pos / LevelGrid.WIDTH) * DungeonTilemap.SIZE;

    this.state = 'growing';
    this.time = DELAY;
  }

  reset(image: number): void {
    this.frame(present(this.film.get(image), `植物图 ${image}`));
  }

  override update(): void {
    super.update();

    this.visible = this.pos === -1 || at(Dungeon.visible, this.pos);

    if (this.state === 'growing') {
      if ((this.time -= Game.elapsed) <= 0) {
        this.state = 'normal';
        this.scale.set(1);
      } else {
        this.scale.set(1 - this.time / DELAY);
      }
    } else if (this.state === 'withering') {
      if ((this.time -= Game.elapsed) <= 0) {
        super.kill();
      } else {
        this.alpha(this.time / DELAY);
      }
    }
  }

  override kill(): void {
    this.state = 'withering';
    this.time = DELAY;
  }
}
