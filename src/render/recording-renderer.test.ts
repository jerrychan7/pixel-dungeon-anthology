import { expect, test } from 'vitest';
import type {
  AffineMatrix,
  BlendMode,
  CameraView,
  ColorTransform,
  QuadDraw,
  RaysDraw,
  Texture,
  TileGrid,
  TilesDraw,
} from './Renderer';
import { RecordingRenderer } from './recording-renderer';

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

const identity: AffineMatrix = [1, 0, 0, 1, 0, 0];
const plain: ColorTransform = { rm: 1, gm: 1, bm: 1, am: 1, ra: 0, ga: 0, ba: 0, aa: 0 };
const camera: CameraView = { matrix: identity, x: 1, y: 2, screenWidth: 30, screenHeight: 40 };
const texture: Texture = {
  width: 8,
  height: 8,
  filter: 'nearest',
  wrap: 'clamp',
  source: { kind: 'image', name: 'a.png' },
};

function quad(overrides: Partial<QuadDraw> = {}): Mutable<QuadDraw> {
  return {
    texture,
    uv: { left: 0, top: 0.25, right: 0.5, bottom: 1 },
    x: 1,
    y: 2,
    width: 3,
    height: 4,
    matrix: identity,
    color: plain,
    ...overrides,
  };
}

// 3 列 2 行。
function grid(): TileGrid {
  return {
    texture,
    columns: 3,
    rows: 2,
    cellWidth: 16,
    cellHeight: 16,
    uvs: new Float32Array(24),
  };
}

function tiles(g: TileGrid, changed: TilesDraw['changed'] = null): TilesDraw {
  return { grid: g, changed, matrix: identity, color: plain };
}

function rays(overrides: Partial<RaysDraw> = {}): RaysDraw {
  return { count: 5, radius: 20, matrix: identity, color: plain, ...overrides };
}

function started(): RecordingRenderer {
  const r = new RecordingRenderer();
  r.beginFrame(100, 200);
  r.setCamera(camera);
  return r;
}

test('按先后记下每次绘制，附上当时的镜头和混合方式', () => {
  const r = started();
  r.drawQuad(quad());
  r.setBlend('add');
  r.drawRays(rays());
  r.setBlend('normal');
  r.setCamera({ ...camera, x: 9 });
  const g = grid();
  r.drawTiles(tiles(g, { left: 0, top: 0, right: 3, bottom: 2 }));
  r.endFrame();
  const textureState = { filter: 'nearest', wrap: 'clamp', version: null };
  expect(r.draws).toEqual([
    { kind: 'quad', camera, blend: 'normal', textureState, ...quad() },
    { kind: 'rays', camera, blend: 'add', ...rays() },
    {
      kind: 'tiles',
      camera: { ...camera, x: 9 },
      blend: 'normal',
      textureState,
      uvs: new Float32Array(24),
      ...tiles(g, { left: 0, top: 0, right: 3, bottom: 2 }),
    },
  ]);
  expect(r.size).toEqual({ width: 100, height: 200 });
});

test('记下的是当时的值，调用方之后改自己的对象不影响记录；贴图和地图记原来的对象', () => {
  const r = new RecordingRenderer();
  r.beginFrame(1, 1);
  const matrix: Mutable<AffineMatrix> = [1, 0, 0, 1, 0, 0];
  const color = { ...plain, extra: '物体自己的别的字段' };
  const uv = { left: 0, top: 0, right: 1, bottom: 1 };
  const changed = { left: 0, top: 0, right: 1, bottom: 1 };
  const view = { ...camera, matrix };
  const g = grid();
  r.setCamera(view);
  r.drawQuad(quad({ matrix, color, uv }));
  r.drawTiles({ grid: g, changed, matrix, color });
  r.drawRays(rays({ matrix, color }));
  matrix[4] = 99;
  color.rm = 99;
  uv.left = 99;
  changed.left = 99;
  view.x = 99;
  g.uvs[0] = 99;
  const [q, t, y] = r.draws;
  if (q?.kind !== 'quad' || t?.kind !== 'tiles' || y?.kind !== 'rays') {
    throw new Error('记录的种类不对');
  }
  for (const draw of [q, t, y]) {
    expect(draw.matrix).toEqual(identity);
    expect(draw.color).toStrictEqual(plain);
    expect(draw.camera).toEqual(camera);
  }
  expect(q.uv.left).toBe(0);
  expect(t.changed?.left).toBe(0);
  expect(t.uvs[0]).toBe(0);
  expect(q.texture).toBe(texture);
  expect(t.grid).toBe(g);
});

test('记下贴图会变的字段；version 只有 pixels 贴图才有', () => {
  const r = started();
  const source = { kind: 'pixels' as const, data: new Uint8ClampedArray(4), version: 3 };
  const t: Mutable<Texture> = { ...texture, filter: 'linear', wrap: 'repeat', source };
  r.drawQuad(quad({ texture: t }));
  source.version = 4;
  t.filter = 'nearest';
  r.drawQuad(quad({ texture: t }));
  expect(r.draws.map((d) => (d.kind === 'quad' ? d.textureState : null))).toEqual([
    { filter: 'linear', wrap: 'repeat', version: 3 },
    { filter: 'nearest', wrap: 'repeat', version: 4 },
  ]);
});

test('beginFrame 清掉上一帧的记录和镜头，混合方式回到 normal', () => {
  const r = started();
  expect(new RecordingRenderer().size).toBeNull();
  r.drawQuad(quad());
  r.setBlend('add');
  expect(() => {
    r.endFrame();
  }).toThrow('没有改回 normal');
  r.beginFrame(5, 6);
  expect(r.draws).toEqual([]);
  expect(r.size).toEqual({ width: 5, height: 6 });
  expect(() => {
    r.drawQuad(quad());
  }).toThrow('setCamera');
  r.setCamera(camera);
  r.drawQuad(quad());
  expect(r.draws[0]?.blend).toBe('normal');
  r.endFrame();
});

test('不在一帧里时，除了 beginFrame 都抛错', () => {
  const calls: ((r: RecordingRenderer) => void)[] = [
    (r) => {
      r.setCamera(camera);
    },
    (r) => {
      r.setBlend('add');
    },
    (r) => {
      r.drawQuad(quad());
    },
    (r) => {
      r.drawTiles(tiles(grid()));
    },
    (r) => {
      r.drawRays(rays());
    },
    (r) => {
      r.endFrame();
    },
  ];
  const ended = started();
  ended.endFrame();
  for (const call of calls) {
    for (const r of [new RecordingRenderer(), ended]) {
      expect(() => {
        call(r);
      }).toThrow('beginFrame');
      expect(r.draws).toEqual([]);
    }
  }
});

test('上一帧没有结束就开始新的一帧时抛错', () => {
  const r = started();
  expect(() => {
    r.beginFrame(1, 1);
  }).toThrow('endFrame');
});

test.each<[string, (r: RecordingRenderer) => void]>([
  [
    '四边形',
    (r) => {
      r.drawQuad(quad());
    },
  ],
  [
    '地图',
    (r) => {
      r.drawTiles(tiles(grid()));
    },
  ],
  [
    '光芒',
    (r) => {
      r.drawRays(rays());
    },
  ],
])('没有设镜头就画%s时抛错', (_name, draw) => {
  const r = new RecordingRenderer();
  r.beginFrame(1, 1);
  expect(() => {
    draw(r);
  }).toThrow('setCamera');
});

test('已经是 add 时再设 add 就抛错；改回 normal 可以重复', () => {
  const r = started();
  const set = (...modes: BlendMode[]): void => {
    for (const mode of modes) {
      r.setBlend(mode);
    }
  };
  set('normal', 'normal', 'add', 'normal', 'add');
  expect(() => {
    set('add');
  }).toThrow('已经是 add');
  set('normal');
  r.endFrame();
});

test.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
  '每个数是 %s 时都抛错，并且不留下记录',
  (bad) => {
    const r = started();
    const rejects = (call: () => void): void => {
      expect(call).toThrow(RangeError);
      expect(r.draws).toEqual([]);
    };
    const matrices = [0, 1, 2, 3, 4, 5].map((i): AffineMatrix => {
      const m: Mutable<AffineMatrix> = [1, 0, 0, 1, 0, 0];
      m[i] = bad;
      return m;
    });
    const colors = (['rm', 'gm', 'bm', 'am', 'ra', 'ga', 'ba', 'aa'] as const).map((key) => ({
      ...plain,
      [key]: bad,
    }));
    const edges = (['left', 'top', 'right', 'bottom'] as const).map((key) => ({
      left: 0,
      top: 0,
      right: 1,
      bottom: 1,
      [key]: bad,
    }));
    for (const key of ['x', 'y', 'screenWidth', 'screenHeight'] as const) {
      rejects(() => {
        r.setCamera({ ...camera, [key]: bad });
      });
    }
    for (const key of ['x', 'y', 'width', 'height'] as const) {
      rejects(() => {
        r.drawQuad(quad({ [key]: bad }));
      });
    }
    for (const key of ['count', 'radius'] as const) {
      rejects(() => {
        r.drawRays(rays({ [key]: bad }));
      });
    }
    for (const matrix of matrices) {
      rejects(() => {
        r.setCamera({ ...camera, matrix });
      });
      rejects(() => {
        r.drawQuad(quad({ matrix }));
      });
      rejects(() => {
        r.drawTiles({ ...tiles(grid()), matrix });
      });
      rejects(() => {
        r.drawRays(rays({ matrix }));
      });
    }
    for (const color of colors) {
      rejects(() => {
        r.drawQuad(quad({ color }));
      });
      rejects(() => {
        r.drawTiles({ ...tiles(grid()), color });
      });
      rejects(() => {
        r.drawRays(rays({ color }));
      });
    }
    for (const edge of edges) {
      rejects(() => {
        r.drawQuad(quad({ uv: edge }));
      });
      rejects(() => {
        r.drawTiles(tiles(grid(), edge));
      });
    }
    const g = grid();
    g.uvs[23] = bad;
    rejects(() => {
      r.drawTiles(tiles(g));
    });
  },
);

// 第 4 格是第 1 列第 1 行，它的四个数从下标 16 开始。
test.each([
  { name: '没有报', changed: null, ok: false },
  { name: '正好报了这一格', changed: { left: 1, top: 1, right: 2, bottom: 2 }, ok: true },
  { name: '报了整张', changed: { left: 0, top: 0, right: 3, bottom: 2 }, ok: true },
  { name: '只到它左边', changed: { left: 0, top: 0, right: 1, bottom: 2 }, ok: false },
  { name: '从它右边开始', changed: { left: 2, top: 0, right: 3, bottom: 2 }, ok: false },
  { name: '只到它上边', changed: { left: 0, top: 0, right: 3, bottom: 1 }, ok: false },
  { name: '从它下边开始', changed: { left: 0, top: 2, right: 3, bottom: 3 }, ok: false },
])('地图里变了一格，$name', ({ changed, ok }) => {
  for (const index of [16, 19]) {
    const r = started();
    const g = grid();
    r.drawTiles(tiles(g));
    g.uvs[index] = 0.5;
    const draw = (): void => {
      r.drawTiles(tiles(g, changed));
    };
    if (ok) {
      draw();
      // 已经画过的变化不用再报。
      r.drawTiles(tiles(g));
      expect(r.draws).toHaveLength(3);
    } else {
      expect(draw).toThrow('第 1 列第 1 行');
    }
  }
});

test('漏报的格子跨帧也能发现；第一次画、没有变化、另一张地图都不用报', () => {
  const r = started();
  const g = grid();
  g.uvs.fill(0.25);
  r.drawTiles(tiles(g));
  r.drawTiles(tiles(grid()));
  r.endFrame();
  r.beginFrame(1, 1);
  r.setCamera(camera);
  r.drawTiles(tiles(g));
  r.endFrame();
  g.uvs[0] = 0.5;
  r.beginFrame(1, 1);
  r.setCamera(camera);
  expect(() => {
    r.drawTiles(tiles(g));
  }).toThrow('第 0 列第 0 行');
});

test('改记录里的 uvs 不影响下一次的核对', () => {
  const r = started();
  const g = grid();
  r.drawTiles(tiles(g));
  const [first] = r.draws;
  if (first?.kind === 'tiles') {
    first.uvs[0] = 9;
  }
  r.drawTiles(tiles(g));
  expect(r.draws).toHaveLength(2);
});

test.each(['x', 'y', 'screenWidth', 'screenHeight'] as const)(
  '镜头的 %s 不是整数时抛错',
  (field) => {
    const renderer = new RecordingRenderer();
    renderer.beginFrame(10, 10);
    for (const value of [1.5, Number.NaN]) {
      expect(() => {
        renderer.setCamera({ ...camera, [field]: value });
      }).toThrow('整数');
    }
  },
);
