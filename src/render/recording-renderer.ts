// 测试用的假实现：不画图，把每次绘制连同当时的镜头和混合方式记下来，供断言。
// 记下的是当时的值；只有贴图和地图记的是原来的对象，方便用 toBe 判断是不是同一个，它们会变的字段另外记一份。
// 它还检查场景树有没有用错接口，用错了就抛错。

import type {
  AffineMatrix,
  BlendMode,
  CameraView,
  ColorTransform,
  Edges,
  QuadDraw,
  RaysDraw,
  Renderer,
  Texture,
  TileGrid,
  TilesDraw,
} from './Renderer';

interface DrawState {
  readonly camera: CameraView;
  readonly blend: BlendMode;
}

/** 贴图对象上会变的字段在画的时候的值。version 只有 pixels 贴图才有，别的是 null。 */
export interface TextureState {
  readonly filter: Texture['filter'];
  readonly wrap: Texture['wrap'];
  readonly version: number | null;
}

export type RecordedDraw = DrawState &
  (
    | ({ readonly kind: 'quad'; readonly textureState: TextureState } & QuadDraw)
    // uvs 是画的时候 grid.uvs 的副本：grid 是同一个对象，里面的数以后还会变。
    | ({
        readonly kind: 'tiles';
        readonly uvs: Float32Array;
        readonly textureState: TextureState;
      } & TilesDraw)
    | ({ readonly kind: 'rays' } & RaysDraw)
  );

// NaN 和无穷大画不出东西，真的实现也不会报错，在这里拦下。
function checkFinite(what: string, values: Iterable<number>): void {
  for (const value of values) {
    if (!Number.isFinite(value)) {
      throw new RangeError(`RecordingRenderer：${what}里有 ${value}。`);
    }
  }
}

function copyMatrix(m: AffineMatrix): AffineMatrix {
  checkFinite('矩阵', m);
  return [m[0], m[1], m[2], m[3], m[4], m[5]];
}

function copyEdges(what: string, e: Edges): Edges {
  checkFinite(what, [e.left, e.top, e.right, e.bottom]);
  return { left: e.left, top: e.top, right: e.right, bottom: e.bottom };
}

// 场景树会直接把物体自己当成颜色传进来，所以逐个字段取，不能整个复制。
function copyColor(c: ColorTransform): ColorTransform {
  checkFinite('颜色', [c.rm, c.gm, c.bm, c.am, c.ra, c.ga, c.ba, c.aa]);
  return { rm: c.rm, gm: c.gm, bm: c.bm, am: c.am, ra: c.ra, ga: c.ga, ba: c.ba, aa: c.aa };
}

function textureState(texture: Texture): TextureState {
  const { filter, wrap, source } = texture;
  return { filter, wrap, version: source.kind === 'pixels' ? source.version : null };
}

// 真的实现只重画 changed 里的格子。别的格子也变了，说明场景树漏报，画面上会留着旧的样子。
function checkChanged(grid: TileGrid, before: Float32Array, changed: Edges | null): void {
  for (let i = 0; i < grid.uvs.length; i += 1) {
    if (grid.uvs[i] === before[i]) {
      continue;
    }
    const cell = Math.trunc(i / 4);
    const column = cell % grid.columns;
    const row = Math.trunc(cell / grid.columns);
    const reported =
      changed !== null &&
      column >= changed.left &&
      column < changed.right &&
      row >= changed.top &&
      row < changed.bottom;
    if (!reported) {
      throw new Error(
        `RecordingRenderer：第 ${column} 列第 ${row} 行的格子变了，但是不在 changed 里。`,
      );
    }
  }
}

export class RecordingRenderer implements Renderer {
  /** 从上一次 beginFrame 起的全部绘制，按先后排列。 */
  public draws: RecordedDraw[] = [];
  /** 上一次 beginFrame 收到的画布尺寸；还没有开始过是 null。 */
  public size: { readonly width: number; readonly height: number } | null = null;

  private destroyed = false;
  private inFrame = false;
  private camera: CameraView | null = null;
  private blend: BlendMode = 'normal';
  /** 每张地图上一次画的时候的 uvs。 */
  private readonly drawnUvs = new WeakMap<TileGrid, Float32Array>();

  beginFrame(width: number, height: number): void {
    this.checkAlive();
    if (this.inFrame) {
      throw new Error('RecordingRenderer：上一帧还没有 endFrame。');
    }
    this.inFrame = true;
    this.draws = [];
    this.size = { width, height };
    this.camera = null;
    this.blend = 'normal';
  }

  setCamera(camera: CameraView): void {
    this.checkInFrame();
    const clip = [camera.x, camera.y, camera.screenWidth, camera.screenHeight];
    if (!clip.every((value) => Number.isInteger(value))) {
      throw new RangeError(`RecordingRenderer：镜头的裁剪矩形要是整数，收到 ${clip.join('、')}。`);
    }
    this.camera = {
      matrix: copyMatrix(camera.matrix),
      x: camera.x,
      y: camera.y,
      screenWidth: camera.screenWidth,
      screenHeight: camera.screenHeight,
    };
  }

  // 内层画完会改回 normal，外层剩下的部分就不再是加法。原版的地牢里没有两层加法套在一起的。
  setBlend(mode: BlendMode): void {
    this.checkInFrame();
    if (mode === 'add' && this.blend === 'add') {
      throw new Error('RecordingRenderer：混合方式已经是 add，不能再设一次。');
    }
    this.blend = mode;
  }

  drawQuad(quad: QuadDraw): void {
    checkFinite('位置和大小', [quad.x, quad.y, quad.width, quad.height]);
    this.draws.push({
      kind: 'quad',
      ...this.state(),
      texture: quad.texture,
      textureState: textureState(quad.texture),
      uv: copyEdges('贴图坐标', quad.uv),
      x: quad.x,
      y: quad.y,
      width: quad.width,
      height: quad.height,
      matrix: copyMatrix(quad.matrix),
      color: copyColor(quad.color),
    });
  }

  drawTiles(tiles: TilesDraw): void {
    const { grid, changed } = tiles;
    checkFinite('地图的贴图坐标', grid.uvs);
    const before = this.drawnUvs.get(grid);
    if (before !== undefined) {
      checkChanged(grid, before, changed);
    }
    const uvs = grid.uvs.slice();
    this.draws.push({
      kind: 'tiles',
      ...this.state(),
      grid,
      uvs,
      textureState: textureState(grid.texture),
      changed: changed === null ? null : copyEdges('changed ', changed),
      matrix: copyMatrix(tiles.matrix),
      color: copyColor(tiles.color),
    });
    this.drawnUvs.set(grid, uvs.slice());
  }

  drawRays(rays: RaysDraw): void {
    checkFinite('光芒', [rays.count, rays.radius]);
    this.draws.push({
      kind: 'rays',
      ...this.state(),
      count: rays.count,
      radius: rays.radius,
      matrix: copyMatrix(rays.matrix),
      color: copyColor(rays.color),
    });
  }

  // 原版每个改成加法混合的地方，画完都会改回普通混合。一帧结束时不是普通混合，说明有地方漏了。
  endFrame(): void {
    this.checkInFrame();
    this.inFrame = false;
    if (this.blend !== 'normal') {
      throw new Error('RecordingRenderer：一帧结束时混合方式没有改回 normal。');
    }
  }

  destroy(): void {
    this.destroyed = true;
    this.inFrame = false;
  }

  private checkAlive(): void {
    if (this.destroyed) {
      throw new Error('RecordingRenderer：已经销毁了。');
    }
  }

  private checkInFrame(): void {
    this.checkAlive();
    if (!this.inFrame) {
      throw new Error('RecordingRenderer：要先调用 beginFrame。');
    }
  }

  private state(): DrawState {
    this.checkInFrame();
    if (this.camera === null) {
      throw new Error('RecordingRenderer：画之前要先调用 setCamera。');
    }
    return { camera: this.camera, blend: this.blend };
  }
}
