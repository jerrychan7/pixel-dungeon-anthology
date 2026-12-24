// 覆盖：[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap,SIZE,screenToTile,overlapsPoint,discover,tileToWorld,tileCenterToWorld,tile,overlapsScreenPoint)。

import { createHash } from 'node:crypto';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { PointF } from '@shared/PointF';
import { RectF } from '@shared/RectF';
import { afterEach, expect, test } from 'vitest';
import { DungeonTilemap } from './DungeonTilemap';
import { PixelCamera } from './scenes/PixelCamera';
import { Camera } from './noosa/Camera';
import { Gizmo } from './noosa/Gizmo';
import { Group } from './noosa/Group';
import { Image } from './noosa/Image';
import { RecordingRenderer } from './recording-renderer';
import { SmartTexture } from './textures/SmartTexture';
import { TextureCache } from './textures/TextureCache';

// 和地砖图一样大：16 列 8 行，每格 16×16。
const sheet = new SmartTexture(256, 128, { kind: 'image', name: 'tiles.png' });
TextureCache.add('tiles.png', sheet);

afterEach(() => {
  Game.elapsed = 0;
});

function level(): { map: number[]; tilesTex: () => string | null } {
  return { map: Array.from({ length: LevelGrid.LENGTH }, () => 0), tilesTex: () => 'tiles.png' };
}

class Terrain extends Group {
  get list(): Gizmo[] {
    return this.members.filter((g) => g !== null);
  }
}

function terrain(tiles: DungeonTilemap): Terrain {
  const group = new Terrain();
  group.add(tiles);
  return group;
}

function addedImage(group: Terrain): Image {
  const image = group.list[1];
  if (!(image instanceof Image)) {
    throw new Error('地砖后面应该是旧地砖的图');
  }
  return image;
}

test('每格 16；格子换算到左上角和中心', () => {
  expect(DungeonTilemap.SIZE).toBe(16);
  expect(DungeonTilemap.tileToWorld(0)).toEqual(new PointF(0, 0));
  expect(DungeonTilemap.tileToWorld(31)).toEqual(new PointF(496, 0));
  expect(DungeonTilemap.tileToWorld(32 * 2 + 20)).toEqual(new PointF(320, 32));
  expect(DungeonTilemap.tileCenterToWorld(0)).toEqual(new PointF(8, 8));
  expect(DungeonTilemap.tileCenterToWorld(32 * 2 + 20)).toEqual(new PointF(328, 40));
});

test('用本层的地砖图和地形数组，数组不复制', () => {
  const lvl = level();
  const tiles = new DungeonTilemap(lvl);
  expect([tiles.width, tiles.height]).toEqual([512, 512]);
  tiles.camera = new Camera(0, 0, 100, 100, 1);
  // PT 在第 33 格（第 1 行第 1 列）是 64，在第 32 格是 0。
  lvl.map[32] = 5;
  lvl.map[33] = 5;

  const renderer = new RecordingRenderer();
  renderer.beginFrame(100, 100);
  tiles.draw(renderer);
  const [draw] = renderer.draws;
  if (draw?.kind !== 'tiles') {
    throw new Error('应该画一张地图');
  }
  expect(draw.grid).toMatchObject({ columns: 32, rows: 32, cellWidth: 16, cellHeight: 16 });
  expect(draw.grid.texture).toBe(sheet);
  expect(draw.uvs.slice(32 * 4, 32 * 4 + 4)).toEqual(new Float32Array([0.3125, 0, 0.375, 0.125]));
  expect(draw.uvs.slice(33 * 4, 33 * 4 + 4)).toEqual(new Float32Array([0.3125, 0.5, 0.375, 0.625]));
});

test('全图每一格画上半张还是下半张，和官方 1.9.2a 的常量表一致', () => {
  const tiles = new DungeonTilemap(level());
  tiles.camera = new Camera(0, 0, 100, 100, 1);
  const renderer = new RecordingRenderer();
  renderer.beginFrame(100, 100);
  tiles.draw(renderer);
  const [draw] = renderer.draws;
  if (draw?.kind !== 'tiles') {
    throw new Error('应该画一张地图');
  }
  // 地形全是 0，所以贴图的上边是 0.5 的格子就是加了 64 的格子。每行写成一个 32 位数。
  const rows = Array.from({ length: LevelGrid.HEIGHT }, (_, y) => {
    let bits = 0;
    for (let x = 0; x < LevelGrid.WIDTH; x += 1) {
      const top = draw.uvs[(y * LevelGrid.WIDTH + x) * 4 + 1];
      bits += top === 0.5 ? 2 ** x : 0;
    }
    return bits.toString(16).padStart(8, '0');
  });
  expect([rows[0], rows[1], rows[31]]).toEqual(['bc3fd615', '63c41a2e', '1d94676e']);
  const lower = draw.uvs.filter((value, i) => i % 4 === 1 && value === 0.5);
  expect(lower).toHaveLength(514);
  expect(createHash('sha256').update(rows.join()).digest('hex')).toBe(
    '6290d4af1d8cee35694d1ac36c7cb5e22ad4f09a4d9eaeecd5f3bb9fab167ea1',
  );
});

test('本层没有地砖图时抛错', () => {
  expect(() => new DungeonTilemap({ map: [], tilesTex: () => null })).toThrow('地砖图');
});

test('screenToTile 用镜头换算，再减去地图自己的位置', () => {
  const tiles = new DungeonTilemap(level());
  const group = terrain(tiles);
  group.camera = new Camera(10, 20, 100, 100, 2);
  expect(tiles.screenToTile(10, 20)).toBe(0);
  // 一格在画布上是 32 像素。
  expect(tiles.screenToTile(10 + 31, 20)).toBe(0);
  expect(tiles.screenToTile(10 + 32, 20)).toBe(1);
  expect(tiles.screenToTile(10, 20 + 31)).toBe(0);
  expect(tiles.screenToTile(10 + 64, 20 + 32)).toBe(34);
  group.camera.scroll.set(16, 32);
  expect(tiles.screenToTile(10, 20)).toBe(65);
  tiles.point(new PointF(16, 16));
  expect(tiles.screenToTile(10, 20)).toBe(32);
});

test('screenToTile 在地图外返回 -1', () => {
  const tiles = new DungeonTilemap(level());
  tiles.camera = new Camera(0, 0, 1000, 1000, 1);
  expect(tiles.screenToTile(511, 511)).toBe(1023);
  expect(tiles.screenToTile(512, 0)).toBe(-1);
  expect(tiles.screenToTile(0, 512)).toBe(-1);
  expect(tiles.screenToTile(-16, 0)).toBe(-1);
  expect(tiles.screenToTile(-16, 32)).toBe(-1);
  expect(tiles.screenToTile(0, -16)).toBe(-1);
});

test('screenToTile 向零截断：左边和上边外面不到一格的地方算第 0 列、第 0 行，和原版一样', () => {
  const tiles = new DungeonTilemap(level());
  tiles.camera = new Camera(0, 0, 1000, 1000, 1);
  expect(tiles.screenToTile(-15, -15)).toBe(0);
  expect(tiles.screenToTile(-15, 32)).toBe(64);
  expect(tiles.screenToTile(32, -15)).toBe(2);
});

test('screenToTile 没有镜头时抛错', () => {
  expect(() => new DungeonTilemap(level()).screenToTile(0, 0)).toThrow('镜头');
});

test('任何位置都算点中地图，没有镜头也一样', () => {
  const tiles = new DungeonTilemap(level());
  expect(tiles.overlapsPoint(-1000, 9999)).toBe(true);
  expect(tiles.overlapsScreenPoint(-1000, 9999)).toBe(true);
});

test('tile 按地形编号取图，没有这种地砖时抛错', () => {
  const tiles = new DungeonTilemap(level());
  const image = tiles.tile(5);
  expect(image.texture).toBe(sheet);
  expect(image.getFrame()).toEqual(new RectF(0.3125, 0, 0.375, 0.125));
  expect([image.width, image.height]).toEqual([16, 16]);
  expect(() => tiles.tile(128)).toThrow('第 128 种地砖');
});

test('discover 盖上旧地砖，0.6 秒里淡出，然后两个都移走', () => {
  const tiles = new DungeonTilemap(level());
  const group = terrain(tiles);
  tiles.discover(34, 5);
  expect(group.list).toHaveLength(3);
  const image = addedImage(group);
  expect(image.point()).toEqual(new PointF(32, 16));
  // 第 34 格在 PT 里是 64，旧地砖的淡出仍用上半张图。
  expect(image.getFrame()).toEqual(new RectF(0.3125, 0, 0.375, 0.125));
  expect(image.alpha()).toBe(1);

  Game.elapsed = 0.3;
  group.update();
  expect(image.alpha()).toBeCloseTo(0.5, 10);
  Game.elapsed = 0.29;
  group.update();
  expect(group.list).toHaveLength(3);
  Game.elapsed = 0.02;
  group.update();
  expect(image.alpha()).toBe(0);
  expect(image.exists).toBe(false);
  expect(group.list).toEqual([tiles]);
});

test('discover 照抄地砖当时的颜色，三个分量都用红色的', () => {
  const tiles = new DungeonTilemap(level());
  const group = terrain(tiles);
  [tiles.rm, tiles.gm, tiles.bm, tiles.am] = [1.5, 2, 3, 0.5];
  [tiles.ra, tiles.ga, tiles.ba, tiles.aa] = [0.25, 4, 5, 6];
  tiles.discover(0, 1);
  const i = addedImage(group);
  expect([i.rm, i.gm, i.bm, i.am]).toEqual([1.5, 1.5, 1.5, 1]);
  expect([i.ra, i.ga, i.ba, i.aa]).toEqual([0.25, 0.25, 0.25, 0]);
});

test('discover 时地砖不在组里就抛错', () => {
  const tiles = new DungeonTilemap(level());
  expect(() => {
    tiles.discover(0, 1);
  }).toThrow('所在的组');
});

test('screenToTile 用没有对齐、不含震动的镜头换算：PixelCamera 上小数倍数、小数滚动、正在震动时一样', () => {
  [Game.width, Game.height] = [1000, 1000];
  const tiles = new DungeonTilemap(level());
  const camera = new PixelCamera(2);
  tiles.camera = camera;
  camera.setZoom(2.5);
  camera.scroll.set(10.3, 5.7);
  const before = tiles.screenToTile(400, 300);
  // (400 ÷ 2.5 + 10.3) ÷ 16 = 10.6…，(300 ÷ 2.5 + 5.7) ÷ 16 = 7.8…
  expect(before).toBe(10 + 7 * 32);
  // 第 11 列从画布上的 (11 × 16 − 10.3) × 2.5 = 414.25 开始。
  expect([tiles.screenToTile(414, 300), tiles.screenToTile(415, 300)]).toEqual([234, 235]);

  Game.elapsed = 0;
  camera.shake(100, 1);
  camera.update();
  expect([tiles.screenToTile(414, 300), tiles.screenToTile(415, 300)]).toEqual([234, 235]);
  [Game.width, Game.height] = [0, 0];
});
