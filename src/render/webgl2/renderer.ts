// 画图接口的 WebGL2 实现。连续的、贴图和裁剪范围相同的四边形攒成一批，一次画完。

import {
  RendererUnavailableError,
  type AffineMatrix,
  type BlendMode,
  type CameraView,
  type ColorTransform,
  type Edges,
  type ImageLookup,
  type QuadDraw,
  type RaysDraw,
  type Renderer,
  type Texture,
  type TilesDraw,
} from '../Renderer';
import { BATCH_QUADS, Gpu, type Program } from './gpu';
import {
  QUAD_FLOATS,
  foldSolid,
  multiply,
  rayVertices,
  wrapUv,
  writeQuad,
  type MutableColor,
} from './quad-data';

// 这一批四边形要绑的贴图。纯色四边形不挑贴图，不改它。
interface BatchTexture {
  readonly handle: WebGLTexture;
  readonly filter: Texture['filter'];
  readonly wrap: Texture['wrap'];
  readonly clearTransparent: boolean;
}

interface Camera {
  readonly matrix: AffineMatrix;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface Frame {
  readonly width: number;
  readonly height: number;
  camera: Camera | null;
  blend: BlendMode;
}

// 不取消默认行为，浏览器就不会再恢复这个上下文。这个监听跟着画布走，destroy 不摘：
// 同一块画布以后还要再建实现，没有实现的时候丢失了也要能恢复。同一个函数重复登记只算一次。
function keepRestorable(event: Event): void {
  event.preventDefault();
}

class WebGL2Renderer implements Renderer {
  private readonly canvas: HTMLCanvasElement | OffscreenCanvas;
  private readonly gl: WebGL2RenderingContext;
  private readonly images: ImageLookup;
  /** 上下文丢失以后是 null，恢复以后的第一帧重新建。 */
  private gpu: Gpu | null = null;
  private destroyed = false;
  private frame: Frame | null = null;

  private readonly batch = new Float32Array(BATCH_QUADS * QUAD_FLOATS);
  private count = 0;
  private batchTexture: BatchTexture | null = null;
  private readonly folded: MutableColor = {
    rm: 0,
    gm: 0,
    bm: 0,
    am: 0,
    ra: 0,
    ga: 0,
    ba: 0,
    aa: 0,
  };

  private readonly onLost = (): void => {
    this.gpu = null;
    this.count = 0;
    this.batchTexture = null;
  };

  constructor(
    canvas: HTMLCanvasElement | OffscreenCanvas,
    gl: WebGL2RenderingContext,
    images: ImageLookup,
  ) {
    this.canvas = canvas;
    this.gl = gl;
    this.images = images;
    // 建资源失败时抛错，监听放在后面，失败时画布上什么也不留下。
    if (!gl.isContextLost()) {
      this.gpu = new Gpu(gl, images);
    }
    canvas.addEventListener('webglcontextlost', this.onLost);
  }

  beginFrame(width: number, height: number): void {
    this.checkAlive();
    if (this.frame !== null) {
      throw new Error('WebGL2：上一帧还没有 endFrame。');
    }
    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }
    const { gl } = this;
    const lost = gl.isContextLost();
    if (!lost) {
      this.gpu ??= new Gpu(gl, this.images);
    }
    // 建资源抛错时这一帧不算开始。
    this.frame = { width, height, camera: null, blend: 'normal' };
    if (lost) {
      return;
    }
    gl.viewport(0, 0, width, height);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);
    this.count = 0;
    this.batchTexture = null;
  }

  setCamera(camera: CameraView): void {
    const frame = this.current();
    const old = frame.camera;
    const next: Camera = {
      matrix: [...camera.matrix],
      x: camera.x,
      y: camera.y,
      width: camera.screenWidth,
      height: camera.screenHeight,
    };
    frame.camera = next;
    // 矩阵在写进缓冲时就乘进去了，换矩阵不用结束这一批；只有裁剪范围变了才要。
    const sameClip =
      old !== null &&
      old.x === next.x &&
      old.y === next.y &&
      old.width === next.width &&
      old.height === next.height;
    if (!sameClip) {
      this.flush();
      // WebGL 的裁剪矩形以左下角为原点。
      this.gl.scissor(
        next.x,
        frame.height - next.y - next.height,
        Math.max(0, next.width),
        Math.max(0, next.height),
      );
    }
  }

  setBlend(mode: BlendMode): void {
    this.current().blend = mode;
  }

  drawQuad(quad: QuadDraw): void {
    const { camera, blend } = this.drawing();
    const { gpu } = this;
    if (gpu === null || this.gl.isContextLost()) {
      return;
    }
    const { texture } = quad;
    const { source } = texture;
    let color: ColorTransform = quad.color;
    if (source.kind === 'solid') {
      color = foldSolid(source.color, color, this.folded);
    } else {
      this.useTexture(gpu, texture);
    }
    if (this.count === BATCH_QUADS) {
      this.flush();
    }
    const uv: Edges = texture.wrap === 'repeat' ? wrapUv(quad.uv) : quad.uv;
    writeQuad(this.batch, this.count, camera.matrix, quad, { uv, color, add: blend === 'add' });
    this.count += 1;
  }

  drawTiles(tiles: TilesDraw): void {
    const { camera, blend } = this.drawing();
    const { gpu, gl } = this;
    if (gpu === null || gl.isContextLost()) {
      return;
    }
    this.flush();
    const { grid } = tiles;
    const { texture } = grid;
    const uploaded = gpu.texture(texture, () => {});
    const { vao } = gpu.tileBuffer(grid, tiles.changed);
    const program = gpu.tileProgram;
    this.use(program);
    const { source } = texture;
    const color =
      source.kind === 'solid' ? foldSolid(source.color, tiles.color, this.folded) : tiles.color;
    this.setTransform(program, multiply(camera.matrix, tiles.matrix));
    this.setColor(program, color, blend);
    gl.uniform2f(program.uniform('uCell'), grid.cellWidth, grid.cellHeight);
    gl.uniform1i(program.uniform('uColumns'), grid.columns);
    this.bind(
      program,
      {
        handle: uploaded.handle,
        filter: texture.filter,
        wrap: texture.wrap,
        clearTransparent: source.kind === 'image',
      },
      gpu,
    );
    gl.bindVertexArray(vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, grid.columns * grid.rows);
  }

  drawRays(rays: RaysDraw): void {
    const { camera, blend } = this.drawing();
    const { gpu, gl } = this;
    if (gpu === null || gl.isContextLost()) {
      return;
    }
    this.flush();
    const vertices = rayVertices(rays.count, rays.radius);
    const program = gpu.rayProgram;
    this.use(program);
    this.setTransform(program, multiply(camera.matrix, rays.matrix));
    this.setColor(program, rays.color, blend);
    gl.bindVertexArray(gpu.rayVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.rayBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STREAM_DRAW);
    gl.drawArrays(gl.TRIANGLES, 0, vertices.length / 3);
  }

  endFrame(): void {
    this.current();
    this.flush();
    this.gpu?.endFrame();
    this.frame = null;
  }

  destroy(): void {
    if (this.destroyed) {
      return;
    }
    this.destroyed = true;
    this.frame = null;
    this.canvas.removeEventListener('webglcontextlost', this.onLost);
    this.gpu?.destroy();
    this.gpu = null;
  }

  private checkAlive(): void {
    if (this.destroyed) {
      throw new Error('WebGL2：已经销毁了。');
    }
  }

  private current(): Frame {
    this.checkAlive();
    if (this.frame === null) {
      throw new Error('WebGL2：要先调用 beginFrame。');
    }
    return this.frame;
  }

  private drawing(): { readonly camera: Camera; readonly blend: BlendMode } {
    const { camera, blend } = this.current();
    if (camera === null) {
      throw new Error('WebGL2：画之前要先调用 setCamera。');
    }
    return { camera, blend };
  }

  private useTexture(gpu: Gpu, texture: Texture): void {
    const { handle } = gpu.texture(texture, () => {
      this.flush();
    });
    const old = this.batchTexture;
    const { filter, wrap } = texture;
    if (old?.handle === handle && old.filter === filter && old.wrap === wrap) {
      return;
    }
    if (old !== null) {
      this.flush();
    }
    // 这一批里前面只有纯色四边形时不用画掉：它们取到什么像素都一样。
    this.batchTexture = {
      handle,
      filter,
      wrap,
      clearTransparent: texture.source.kind === 'image',
    };
  }

  private flush(): void {
    const { gpu, gl, count } = this;
    if (count === 0 || gpu === null) {
      return;
    }
    this.count = 0;
    const program = gpu.quadProgram;
    this.use(program);
    this.bind(
      program,
      this.batchTexture ?? {
        handle: gpu.blank,
        filter: 'nearest',
        wrap: 'clamp',
        clearTransparent: false,
      },
      gpu,
    );
    gl.bindVertexArray(gpu.quadVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.quadBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.batch, 0, count * QUAD_FLOATS);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
  }

  private use(program: Program): void {
    const { gl } = this;
    const frame = this.current();
    gl.useProgram(program.handle);
    gl.uniform2f(program.uniform('uViewport'), frame.width, frame.height);
  }

  private bind(program: Program, texture: BatchTexture, gpu: Gpu): void {
    const { gl } = this;
    gl.bindTexture(gl.TEXTURE_2D, texture.handle);
    gl.bindSampler(0, gpu.sampler(texture.filter, texture.wrap));
    gl.uniform1i(program.uniform('uClearTransparent'), texture.clearTransparent ? 1 : 0);
  }

  private setTransform(program: Program, m: AffineMatrix): void {
    this.gl.uniform4f(program.uniform('uMatrix'), m[0], m[1], m[2], m[3]);
    this.gl.uniform2f(program.uniform('uTranslate'), m[4], m[5]);
  }

  private setColor(program: Program, c: ColorTransform, blend: BlendMode): void {
    this.gl.uniform4f(program.uniform('uMul'), c.rm, c.gm, c.bm, c.am);
    this.gl.uniform4f(program.uniform('uAdd'), c.ra, c.ga, c.ba, c.aa);
    this.gl.uniform1f(program.uniform('uLight'), blend === 'add' ? 1 : 0);
  }
}

/**
 * 在画布上建一个 WebGL2 的画图实现。images 按文件名给出解码好的图片。
 * 浏览器不给 WebGL2 时抛错。一个画布只建一个。
 */
export function createWebGL2Renderer(
  canvas: HTMLCanvasElement | OffscreenCanvas,
  images: ImageLookup,
): Renderer {
  // 不要抗锯齿，像素画的边才是硬的。画布不透明：加法混合不改画布的透明度，页面不会从后面透出来。
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
  });
  if (gl === null || !('drawArraysInstanced' in gl)) {
    throw new RendererUnavailableError(
      '这个浏览器打不开 WebGL2，画不出地牢。请换用新版的浏览器，或者在浏览器设置里打开硬件加速。',
    );
  }
  const renderer = new WebGL2Renderer(canvas, gl, images);
  canvas.addEventListener('webglcontextlost', keepRestorable);
  return renderer;
}
