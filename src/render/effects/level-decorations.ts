// 五种关卡装饰，以及各关卡把它们放到场景里的 addVisuals：
// 对应 [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#addVisuals,pos,factory,update,reset,rippleDelay,Sink,WaterParticle)、[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#addVisuals,pos,update,Torch)、[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#addVisuals,pos,delay,update,reset,Vein,Sparkle)、[CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#addVisuals,pos,factory,update,reset,Smoke,SmokeParticle)、[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#addVisuals,pos,delay,update,draw,reset,Stream,FireParticle)。
// 首领层、LastShopLevel、LastLevel 借用这些的 addVisuals，在最后的表里列出：
// 对应 [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#addVisuals)、[PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#addVisuals)、[CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#addVisuals)、[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#addVisuals)、[HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#addVisuals)、[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#addVisuals)、[LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#addVisuals)。

import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Game } from '@platform/Game';
import type { Renderer } from '@render/Renderer';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { Group } from '@render/noosa/Group';
import { Emitter } from '@render/noosa/particles/Emitter';
import { PixelParticle, ShrinkingParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { GameScene } from '@render/scenes/GameScene';
import { at } from '@shared/at';
import { ColorMath } from '@shared/ColorMath';
import { Halo } from './Halo';
import { particleFactory } from './particle-factory';
import { FlameParticle } from './particles/FlameParticle';

export class WaterParticle extends PixelParticle {
  constructor() {
    super();

    this.acc.y = 50;
    this.am = 0.5;

    this.color(ColorMath.random(0xb6ccc2, 0x3b6653, () => renderRandom.Float()));
    this.size(2);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.speed.set(renderRandom.Float(-2, 2), 0);

    this.left = this.lifespan = 0.5;
  }
}

const WATER = particleFactory(WaterParticle, (p, x, y) => {
  p.reset(x, y);
});

export class Sink extends Emitter {
  private readonly cell: number;
  private rippleDelay = 0;

  constructor(cell: number) {
    super();
    this.cell = cell;

    const p = DungeonTilemap.tileCenterToWorld(cell);
    this.pos(p.x - 2, p.y + 1, 4, 0);

    this.pour(WATER, 0.05);
  }

  override update(): void {
    this.visible = at(Dungeon.visible, this.cell);
    if (this.visible) {
      super.update();

      this.rippleDelay -= Game.elapsed;
      if (this.rippleDelay <= 0) {
        GameScene.ripple(this.cell + LevelGrid.WIDTH).y -= DungeonTilemap.SIZE / 2;
        this.rippleDelay = renderRandom.Float(0.2, 0.3);
      }
    }
  }
}

export class Torch extends Emitter {
  private readonly cell: number;

  constructor(cell: number) {
    super();
    this.cell = cell;

    const p = DungeonTilemap.tileCenterToWorld(cell);
    this.pos(p.x - 1, p.y + 3, 2, 0);

    this.pour(FlameParticle.FACTORY, 0.15);

    this.add(new Halo(16, 0xffffcc, 0.2).pointAt(p.x, p.y));
  }

  override update(): void {
    this.visible = at(Dungeon.visible, this.cell);
    if (this.visible) {
      super.update();
    }
  }
}

export class Sparkle extends PixelParticle {
  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan = 0.5;
  }

  override update(): void {
    super.update();

    const p = this.left / this.lifespan;
    this.am = p < 0.5 ? p * 2 : (1 - p) * 2;
    this.size(this.am * 2);
  }
}

export class Vein extends Group {
  private readonly cell: number;
  private delay: number;

  constructor(cell: number) {
    super();
    this.cell = cell;
    this.delay = renderRandom.Float(2);
  }

  override update(): void {
    this.visible = at(Dungeon.visible, this.cell);
    if (this.visible) {
      super.update();

      this.delay -= Game.elapsed;
      if (this.delay <= 0) {
        this.delay = renderRandom.Float();

        const p = DungeonTilemap.tileToWorld(this.cell);
        this.recycle(Sparkle).reset(
          p.x + renderRandom.Float(DungeonTilemap.SIZE),
          p.y + renderRandom.Float(DungeonTilemap.SIZE),
        );
      }
    }
  }
}

export class CitySmokeParticle extends PixelParticle {
  constructor() {
    super();

    this.color(0x000000);
    this.speed.set(renderRandom.Float(8), -renderRandom.Float(8));
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan = 2;
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p > 0.8 ? 1 - p : p * 0.25;
    this.size(8 - p * 4);
  }
}

const SMOKE = particleFactory(CitySmokeParticle, (p, x, y) => {
  p.reset(x, y);
});

export class Smoke extends Emitter {
  private readonly cell: number;

  constructor(cell: number) {
    super();
    this.cell = cell;

    const p = DungeonTilemap.tileCenterToWorld(cell);
    this.pos(p.x - 4, p.y - 2, 4, 0);

    this.pour(SMOKE, 0.2);
  }

  override update(): void {
    this.visible = at(Dungeon.visible, this.cell);
    if (this.visible) {
      super.update();
    }
  }
}

export class FireParticle extends ShrinkingParticle {
  constructor() {
    super();

    this.color(0xee7722);
    this.lifespan = 1;

    this.acc.set(0, 80);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;

    this.speed.set(0, -40);
    this.initialSize = 4;
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p > 0.8 ? (1 - p) * 5 : 1;
  }
}

export class Stream extends Group {
  private readonly cell: number;
  private delay: number;

  constructor(cell: number) {
    super();
    this.cell = cell;
    this.delay = renderRandom.Float(2);
  }

  override update(): void {
    this.visible = at(Dungeon.visible, this.cell);
    if (this.visible) {
      super.update();

      this.delay -= Game.elapsed;
      if (this.delay <= 0) {
        this.delay = renderRandom.Float(2);

        const p = DungeonTilemap.tileToWorld(this.cell);
        this.recycle(FireParticle).reset(
          p.x + renderRandom.Float(DungeonTilemap.SIZE),
          p.y + renderRandom.Float(DungeonTilemap.SIZE),
        );
      }
    }
  }

  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }
}

type Decoration = readonly [terrain: number, create: (cell: number) => Group];

const SEWER: Decoration = [Terrain.WALL_DECO, (cell) => new Sink(cell)];
const PRISON: Decoration = [Terrain.WALL_DECO, (cell) => new Torch(cell)];
const CAVES: Decoration = [Terrain.WALL_DECO, (cell) => new Vein(cell)];
const CITY: Decoration = [Terrain.WALL_DECO, (cell) => new Smoke(cell)];
const HALLS: Decoration = [Terrain.WATER, (cell) => new Stream(cell)];

const BY_LEVEL: Readonly<Record<string, Decoration>> = {
  'levels.SewerLevel': SEWER,
  'levels.SewerBossLevel': SEWER,
  'levels.PrisonLevel': PRISON,
  'levels.PrisonBossLevel': PRISON,
  'levels.CavesLevel': CAVES,
  'levels.CavesBossLevel': CAVES,
  'levels.CityLevel': CITY,
  'levels.CityBossLevel': CITY,
  'levels.LastShopLevel': CITY,
  'levels.HallsLevel': HALLS,
  'levels.HallsBossLevel': HALLS,
  'levels.LastLevel': HALLS,
};

/** levelId 是关卡类的编号。关卡基类放的深坑风和落水不在这里。 */
export function addLevelDecorations(levelId: string, map: readonly number[], scene: Group): void {
  const decoration = BY_LEVEL[levelId];
  if (decoration === undefined) {
    return;
  }
  const [terrain, create] = decoration;
  for (const [cell, value] of map.entries()) {
    if (value === terrain) {
      scene.add(create(cell));
    }
  }
}
