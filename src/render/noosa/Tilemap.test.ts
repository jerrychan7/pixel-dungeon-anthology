// 覆盖：[Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#Tilemap,texture,tileset,data,mapWidth,mapHeight,size,cellW,cellH,vertices,quads,updated,map,updateVertices,draw)。

import { RectF } from '@shared/RectF';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { type RecordedDraw, RecordingRenderer } from '../recording-renderer';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache } from '../textures/TextureCache';
import { Camera } from './Camera';
import { Group } from './Group';
import { TextureFilm } from './TextureFilm';
import { Tilemap } from './Tilemap';

// 4 列 2 行的切图，每格宽 16、高 8。第 n 格的左边是 n % 4 ÷ 4，上边是 n ≥ 4 时 0.5。
const texture = new SmartTexture(64, 16, { kind: 'image', name: 'tiles.png' });
const film = new TextureFilm(texture, 16, 8);

let renderer: RecordingRenderer;
let main: Camera;

beforeEach(() => {
  renderer = new RecordingRenderer();
  main = new Camera(0, 0, 100, 100, 1);
  Camera.main = main;
});

afterEach(() => {
  Camera.main = null;
});

type TilesRecord = Extract<RecordedDraw, { kind: 'tiles' }>;

function draw(target: Tilemap | Group): TilesRecord {
  renderer.beginFrame(100, 100);
  target.draw(renderer);
  renderer.endFrame();
  const [record, ...rest] = renderer.draws;
  if (record?.kind !== 'tiles' || rest.length > 0) {
    throw new Error('应当正好画一次地图。');
  }
  return record;
}

// 从贴图坐标反推每格画的是切图表的第几格，顺便核对四条边。
function tiles(record: TilesRecord): number[] {
  const result: number[] = [];
  for (let i = 0; i < record.uvs.length; i += 4) {
    const [left = NaN, top = NaN, right, bottom] = record.uvs.slice(i, i + 4);
    expect([right, bottom]).toEqual([left + 0.25, top + 0.5]);
    result.push(left * 4 + top * 8);
  }
  return result;
}

function tilemap(data: ArrayLike<number>, cols: number): Tilemap {
  const map = new Tilemap(texture, film);
  map.map(data, cols);
  return map;
}

test('第一次画整张：格子按先列后行排，大小取自切图表的第 0 格', () => {
  const map = tilemap([0, 1, 2, 5, 6, 7], 3);
  expect([map.x, map.y, map.width, map.height]).toEqual([0, 0, 48, 16]);
  const record = draw(map);
  expect(record.grid).toMatchObject({ columns: 3, rows: 2, cellWidth: 16, cellHeight: 8 });
  expect(record.grid.texture).toBe(texture);
  expect(tiles(record)).toEqual([0, 1, 2, 5, 6, 7]);
  expect(record.changed).toEqual({ left: 0, top: 0, right: 3, bottom: 2 });
});

test('各格大小不同时，全部按第 0 格的大小排', () => {
  const uneven = new TextureFilm(texture, 16, 8);
  uneven.add(1, new RectF(0, 0, 1, 1));
  const map = new Tilemap(texture, uneven);
  map.map([1, 1], 2);
  expect([map.width, map.height]).toEqual([32, 8]);
  expect(draw(map).grid).toMatchObject({ cellWidth: 16, cellHeight: 8 });
});

test('没有改动时 changed 是 null，grid 一直是同一个对象', () => {
  const map = tilemap([0, 1], 2);
  const first = draw(map);
  expect(map.updated.isEmpty()).toBe(true);
  const second = draw(map);
  expect(second.changed).toBeNull();
  expect(second.grid).toBe(first.grid);
  expect(tiles(second)).toEqual([0, 1]);
});

test('只重算 updated 里的格子，用画的时候数组里的值，画完清空', () => {
  const data = Array.from({ length: 12 }, () => 0);
  const map = tilemap(data, 4);
  draw(map);

  data.fill(3);
  map.updated.union(1, 1);
  map.updated.union(2, 2);
  data.fill(5);
  const record = draw(map);
  expect(record.changed).toEqual({ left: 1, top: 1, right: 3, bottom: 3 });
  expect(tiles(record)).toEqual([0, 0, 0, 0, 0, 5, 5, 0, 0, 5, 5, 0]);
  expect(map.updated.isEmpty()).toBe(true);
});

test('数组改了但没有登记，画面上还是旧的', () => {
  const data = [0, 0];
  const map = tilemap(data, 2);
  draw(map);
  data[1] = 4;
  expect(tiles(draw(map))).toEqual([0, 0]);
  map.updated.union(1, 0);
  expect(tiles(draw(map))).toEqual([0, 4]);
});

test('不画的时候登记的格子攒着，到画的时候一起重算', () => {
  const data = [0, 0, 0];
  const map = tilemap(data, 3);
  const group = new Group();
  group.add(map);
  draw(group);

  map.visible = false;
  data[0] = 1;
  map.updated.union(0, 0);
  group.draw(renderer);
  data[2] = 2;
  map.updated.union(2, 0);
  map.visible = true;
  const record = draw(group);
  expect(record.changed).toEqual({ left: 0, top: 0, right: 3, bottom: 1 });
  expect(tiles(record)).toEqual([1, 0, 2]);
});

test('再次 map 换成新的 grid，整张重画', () => {
  const map = tilemap([0, 1], 2);
  const first = draw(map);
  map.map([2, 3, 4], 1);
  expect([map.width, map.height]).toEqual([16, 24]);
  const second = draw(map);
  expect(second.grid).not.toBe(first.grid);
  expect(second.grid).toMatchObject({ columns: 1, rows: 3 });
  expect(second.changed).toEqual({ left: 0, top: 0, right: 1, bottom: 3 });
  expect(tiles(second)).toEqual([2, 3, 4]);
});

test('不够一行的部分不画', () => {
  const map = tilemap([1, 2, 3, 4, 5], 2);
  expect(map.height).toBe(16);
  expect(tiles(draw(map))).toEqual([1, 2, 3, 4]);
});

test('矩阵和颜色用自己的，画的时候才算', () => {
  const map = tilemap([0], 1);
  map.x = 5;
  map.y = 6;
  map.brightness(1.5);
  map.ra = 0.25;
  const record = draw(map);
  expect(record.matrix).toEqual([1, 0, 0, 1, 5, 6]);
  expect(record.color).toMatchObject({ rm: 1.5, gm: 1.5, bm: 1.5, am: 1, ra: 0.25, ga: 0 });
});

test('镜头只看自己的 camera 字段，不看父节点的，是空就用主镜头', () => {
  const map = tilemap([0], 1);
  const group = new Group();
  group.camera = new Camera(20, 0, 10, 10, 1);
  group.add(map);
  main.x = 10;
  expect(draw(group).camera.x).toBe(10);
  map.camera = new Camera(30, 0, 10, 10, 1);
  expect(draw(group).camera.x).toBe(30);
});

test('贴图可以用登记的名字取', () => {
  TextureCache.add('tilemap-by-name.png', texture);
  const map = new Tilemap('tilemap-by-name.png', film);
  map.map([1], 1);
  expect(draw(map).grid.texture).toBe(texture);
});

test('切图表里没有的格子抛错；没有清空 updated，改对以后照样重画', () => {
  const data = [0, 8];
  const map = tilemap(data, 2);
  renderer.beginFrame(100, 100);
  expect(() => {
    map.draw(renderer);
  }).toThrow('第 8 格');
  renderer.endFrame();
  data[1] = 7;
  expect(tiles(draw(map))).toEqual([0, 7]);
});

test('updated 超出地图的任何一边都抛错', () => {
  const map = tilemap([0, 0, 0, 0], 2);
  draw(map);
  renderer.beginFrame(100, 100);
  for (const [left, top, right, bottom] of [
    [-1, 1, 1, 2],
    [0, -1, 1, 1],
    [0, 0, 3, 1],
    [0, 0, 1, 3],
  ] as const) {
    map.updated.set(left, top, right, bottom);
    expect(() => {
      map.draw(renderer);
    }).toThrow('超出地图');
  }
});

test('updated 的边是小数或 NaN 时抛错', () => {
  const map = tilemap([0, 0, 0, 0, 0, 0, 0, 0, 0], 3);
  draw(map);
  renderer.beginFrame(100, 100);
  for (const bad of [0.5, NaN]) {
    for (const [left, top, right, bottom] of [
      [bad, 0, 2, 2],
      [0, bad, 2, 2],
      [0, 0, bad, 2],
      [0, 0, 2, bad],
    ] as const) {
      map.updated.set(left, top, right, bottom);
      expect(() => {
        map.draw(renderer);
      }).toThrow('要是整数');
    }
  }
});

test('没有镜头时抛错，登记的格子不丢，有了镜头照样重画', () => {
  const data = [0, 0];
  const map = tilemap(data, 2);
  draw(map);
  data[1] = 4;
  map.updated.union(1, 0);
  Camera.main = null;
  renderer.beginFrame(100, 100);
  expect(() => {
    map.draw(renderer);
  }).toThrow('主镜头');
  renderer.endFrame();
  Camera.main = main;
  const record = draw(map);
  expect(record.changed).toEqual({ left: 1, top: 0, right: 2, bottom: 1 });
  expect(tiles(record)).toEqual([0, 4]);
});

test('地形数组在 map 之后变短时抛错', () => {
  const data = [0, 0];
  const map = tilemap(data, 2);
  data.pop();
  renderer.beginFrame(100, 100);
  expect(() => {
    map.draw(renderer);
  }).toThrow('第 1 项');
});

test('没有第 0 格、列数不对、没有调用 map 就画，都抛错', () => {
  expect(() => new Tilemap(texture, new TextureFilm(texture))).toThrow('第 0 格');
  const map = new Tilemap(texture, film);
  renderer.beginFrame(100, 100);
  expect(() => {
    map.draw(renderer);
  }).toThrow('要先调用 map');
  for (const cols of [0, -1, 1.5, NaN]) {
    expect(() => {
      map.map([0, 0], cols);
    }).toThrow(RangeError);
  }
});
