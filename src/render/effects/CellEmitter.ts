// 对应 [CellEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/CellEmitter.java)。

import { DungeonTilemap } from '@render/DungeonTilemap';
import type { Emitter } from '@render/noosa/particles/Emitter';
import { GameScene } from '@render/scenes/GameScene';

export class CellEmitter {
  static get(cell: number): Emitter {
    const p = DungeonTilemap.tileToWorld(cell);

    const emitter = GameScene.emitter();
    emitter.pos(p.x, p.y, DungeonTilemap.SIZE, DungeonTilemap.SIZE);

    return emitter;
  }

  static center(cell: number): Emitter {
    const p = DungeonTilemap.tileToWorld(cell);

    const emitter = GameScene.emitter();
    emitter.pos(p.x + DungeonTilemap.SIZE / 2, p.y + DungeonTilemap.SIZE / 2, 0, 0);

    return emitter;
  }

  static bottom(cell: number): Emitter {
    const p = DungeonTilemap.tileToWorld(cell);

    const emitter = GameScene.emitter();
    emitter.pos(p.x, p.y + DungeonTilemap.SIZE, DungeonTilemap.SIZE, 0);

    return emitter;
  }
}
