// 覆盖：[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#FogOfWar,VISIBLE,VISITED,MAPPED,INVISIBLE,pixels,pWidth,pHeight,width2,height2,updateVisibility,FogTexture,FogTexture:109-113)。

import { afterEach, beforeEach, expect, test } from 'vitest';
import { FogOfWar } from './FogOfWar';
import { Camera } from './noosa/Camera';
import { RecordingRenderer } from './recording-renderer';
import { TextureCache } from './textures/TextureCache';

beforeEach(() => {
  Camera.main = new Camera(0, 0, 100, 100, 1);
});

afterEach(() => {
  Camera.main = null;
});

const NAMES = new Map([
  ['0,0,0,0', ' '],
  ['17,17,17,204', 'v'],
  ['17,34,68,204', 'm'],
  ['0,0,0,255', '#'],
]);

// 每行一个字符串：空格是透明，v 是看过，m 是从地图上知道，# 是全黑。
function rows(fog: FogOfWar): string[] {
  const { width, height, source } = fog.texture;
  if (source.kind !== 'pixels') {
    throw new Error('雾的贴图应当是 pixels。');
  }
  expect(source.data).toHaveLength(width * height * 4);
  return Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_x, x) => {
      const start = (y * width + x) * 4;
      return NAMES.get(source.data.slice(start, start + 4).join(',')) ?? '?';
    }).join(''),
  );
}

function version(fog: FogOfWar): number {
  const { source } = fog.texture;
  return source.kind === 'pixels' ? source.version : NaN;
}

// 「#」是真。
function cells(...lines: string[]): boolean[] {
  return lines
    .join('')
    .split('')
    .map((char) => char === '#');
}

const none = (count: number): boolean[] => Array.from({ length: count }, () => false);
const every = (count: number): boolean[] => Array.from({ length: count }, () => true);

test('贴图的宽高取到比地图各多 1 的 2 的幂，用线性过滤', () => {
  const size = (w: number, h: number): number[] => {
    const { width, height } = new FogOfWar(w, h).texture;
    return [width, height];
  };
  expect(size(32, 32)).toEqual([64, 64]);
  expect(size(3, 4)).toEqual([4, 8]);
  expect(size(4, 3)).toEqual([8, 4]);
  const fog = new FogOfWar(3, 3);
  expect([fog.texture.filter, fog.texture.wrap]).toEqual(['linear', 'clamp']);
  expect(TextureCache.get(FogOfWar)).toBe(fog.texture);
});

test('一个像素画成 16×16，左上角偏移半格', () => {
  const fog = new FogOfWar(3, 5);
  const renderer = new RecordingRenderer();
  renderer.beginFrame(100, 100);
  fog.draw(renderer);
  renderer.endFrame();
  expect(renderer.draws).toMatchObject([
    {
      width: 4,
      height: 8,
      uv: { left: 0, top: 0, right: 1, bottom: 1 },
      matrix: [16, 0, 0, 16, -8, -8],
    },
  ]);
});

test('第一次算视野以前是透明的', () => {
  expect(rows(new FogOfWar(3, 3))).toEqual(['    ', '    ', '    ', '    ']);
});

test('全都看得见时，最外面一圈和多出来的部分仍然全黑', () => {
  const fog = new FogOfWar(4, 3);
  fog.updateVisibility(every(12), none(12), none(12));
  expect(rows(fog)).toEqual(['########', '#   ####', '#   ####', '########']);
});

test('一个角只看相邻的四格，四格都是才算', () => {
  const fog = new FogOfWar(4, 4);
  const seen = cells(
    '....', //
    '.##.',
    '.##.',
    '....',
  );
  fog.updateVisibility(seen, none(16), none(16));
  expect(rows(fog).slice(0, 5)).toEqual([
    '########',
    '########',
    '## #####',
    '########',
    '########',
  ]);
  // 四格里缺任何一格都不行。
  for (const missing of [5, 6, 9, 10]) {
    fog.updateVisibility(
      seen.map((value, i) => value && i !== missing),
      none(16),
      none(16),
    );
    expect(rows(fog).join('')).toBe('#'.repeat(64));
  }
});

test('看得见优先于看过，看过优先于从地图上知道，三种分开判断', () => {
  const fog = new FogOfWar(4, 2);
  fog.updateVisibility(cells('##..', '##..'), cells('###.', '###.'), cells('####', '####'));
  expect(rows(fog)[1]).toBe('# vm####');
  // 三格看得见、一格只是看过，看得见的没有标成看过：两种都不算。
  fog.updateVisibility(cells('##..', '#...'), cells('....', '.#..'), none(8));
  expect(rows(fog)[1]).toBe('########');
});

test('每次整张重算，看不见的变回去；version 每次加一', () => {
  const fog = new FogOfWar(3, 3);
  const before = version(fog);
  fog.updateVisibility(every(9), none(9), none(9));
  expect(version(fog)).toBe(before + 1);
  fog.updateVisibility(none(9), every(9), none(9));
  expect(rows(fog)).toEqual(['####', '#vv#', '#vv#', '####']);
  fog.updateVisibility(none(9), none(9), none(9));
  expect(rows(fog)[1]).toBe('####');
  expect(version(fog)).toBe(before + 3);
});

test('数组比地图长时，多出来的不读', () => {
  const fog = new FogOfWar(4, 3);
  fog.updateVisibility(every(16), none(16), none(16));
  expect(rows(fog)[3]).toBe('########');
});

test('数组比地图短时抛错', () => {
  const fog = new FogOfWar(3, 3);
  for (const short of [0, 1, 2]) {
    const [a = [], b = [], c = []] = [0, 1, 2].map((i) => none(i === short ? 8 : 9));
    expect(() => {
      fog.updateVisibility(a, b, c);
    }).toThrow(RangeError);
  }
});
