// 显卡上的资源：着色器程序、四边形和光芒的缓冲、取样器、贴图和地图。
// 上下文丢失以后整个对象丢掉，恢复以后重新建一个。

import type { ImageLookup, Texture, TileGrid } from '../Renderer';
import { ExpiringCache, uploadAction, type UploadedState } from './cache';
import { QUAD_FLOATS } from './quad-data';
import { QUAD_VERTEX, RAY_FRAGMENT, RAY_VERTEX, TEXTURE_FRAGMENT, TILE_VERTEX } from './shaders';

/** 一次绘制调用最多画几个四边形。 */
export const BATCH_QUADS = 2048;

// 这么多帧没有用到的贴图和地图从显存里删掉，下次用到时重新上传。
const LIFETIME_FRAMES = 600;

export interface Program {
  readonly handle: WebGLProgram;
  uniform(name: string): WebGLUniformLocation | null;
}

export interface GpuTexture extends UploadedState {
  readonly handle: WebGLTexture;
  version: number;
}

export interface GpuTiles {
  readonly vao: WebGLVertexArrayObject;
  readonly buffer: WebGLBuffer;
}

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (shader === null) {
    throw new Error('WebGL2：建不出着色器。');
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function link(gl: WebGL2RenderingContext, vertex: string, fragment: string): Program {
  const handle = gl.createProgram();
  const shaders = [
    compile(gl, gl.VERTEX_SHADER, vertex),
    compile(gl, gl.FRAGMENT_SHADER, fragment),
  ];
  for (const shader of shaders) {
    gl.attachShader(handle, shader);
  }
  gl.linkProgram(handle);
  if (gl.getProgramParameter(handle, gl.LINK_STATUS) !== true && !gl.isContextLost()) {
    const logs = [
      gl.getProgramInfoLog(handle),
      ...shaders.map((shader) => gl.getShaderInfoLog(shader)),
    ];
    for (const shader of shaders) {
      gl.deleteShader(shader);
    }
    gl.deleteProgram(handle);
    throw new Error(`WebGL2：着色器编译或链接失败。${logs.join('\n')}`);
  }
  for (const shader of shaders) {
    gl.deleteShader(shader);
  }
  const locations = new Map<string, WebGLUniformLocation | null>();
  return {
    handle,
    uniform(name) {
      let location = locations.get(name);
      if (location === undefined) {
        location = gl.getUniformLocation(handle, name);
        locations.set(name, location);
      }
      return location;
    },
  };
}

// 依次建这几个程序。有一个失败时删掉已经建好的，再把错误抛出去。
function linkAll(
  gl: WebGL2RenderingContext,
  sources: readonly (readonly [vertex: string, fragment: string])[],
): Program[] {
  const programs: Program[] = [];
  try {
    for (const [vertex, fragment] of sources) {
      programs.push(link(gl, vertex, fragment));
    }
  } catch (error) {
    for (const { handle } of programs) {
      gl.deleteProgram(handle);
    }
    throw error;
  }
  return programs;
}

// 每个实例一份的顶点属性，几个属性紧挨着放在同一个缓冲里。
function instanced(gl: WebGL2RenderingContext, sizes: readonly number[]): void {
  const stride = sizes.reduce((sum, size) => sum + size, 0) * 4;
  let offset = 0;
  for (const [location, size] of sizes.entries()) {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
    gl.vertexAttribDivisor(location, 1);
    offset += size * 4;
  }
}

export class Gpu {
  public readonly quadProgram: Program;
  public readonly tileProgram: Program;
  public readonly rayProgram: Program;
  public readonly quadVao: WebGLVertexArrayObject;
  public readonly quadBuffer: WebGLBuffer;
  public readonly rayVao: WebGLVertexArrayObject;
  public readonly rayBuffer: WebGLBuffer;
  /** 一批里全是纯色时绑它：没有贴图可绑时取样会有警告。 */
  public readonly blank: WebGLTexture;

  private readonly gl: WebGL2RenderingContext;
  private readonly images: ImageLookup;
  private readonly maxTextureSize: number;
  private readonly samplers = new Map<string, WebGLSampler>();
  private readonly textures: ExpiringCache<Texture, GpuTexture>;
  private readonly tiles: ExpiringCache<TileGrid, GpuTiles>;

  constructor(gl: WebGL2RenderingContext, images: ImageLookup) {
    this.gl = gl;
    this.images = images;
    this.maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE));
    this.textures = new ExpiringCache(LIFETIME_FRAMES, ({ handle }) => {
      gl.deleteTexture(handle);
    });
    this.tiles = new ExpiringCache(LIFETIME_FRAMES, ({ vao, buffer }) => {
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(buffer);
    });

    // 程序最先建：只有它们会失败，失败时别的资源还没有建。
    const [quadProgram, tileProgram, rayProgram] = linkAll(gl, [
      [QUAD_VERTEX, TEXTURE_FRAGMENT],
      [TILE_VERTEX, TEXTURE_FRAGMENT],
      [RAY_VERTEX, RAY_FRAGMENT],
    ]);
    if (quadProgram === undefined || tileProgram === undefined || rayProgram === undefined) {
      throw new Error('WebGL2：着色器程序的个数不对。');
    }
    this.quadProgram = quadProgram;
    this.tileProgram = tileProgram;
    this.rayProgram = rayProgram;

    this.quadVao = gl.createVertexArray();
    this.quadBuffer = gl.createBuffer();
    gl.bindVertexArray(this.quadVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, BATCH_QUADS * QUAD_FLOATS * 4, gl.STREAM_DRAW);
    instanced(gl, [4, 2, 4, 4, 4, 1]);

    this.rayVao = gl.createVertexArray();
    this.rayBuffer = gl.createBuffer();
    gl.bindVertexArray(this.rayVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.rayBuffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    this.blank = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.blank);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  /**
   * 返回这张贴图在显存里的样子，需要时先上传。beforeChange 在改掉已经上传过的内容之前调用：
   * 攒着没画的四边形可能用的是旧内容，要先画掉。
   */
  texture(texture: Texture, beforeChange: () => void): GpuTexture {
    const { gl } = this;
    const { source, width, height } = texture;
    const wanted = { width, height, version: source.kind === 'pixels' ? source.version : 0 };
    const old = this.textures.get(texture);
    const action = uploadAction(old, wanted);
    if (action === 'keep' && old !== undefined) {
      return old;
    }
    if (source.kind === 'solid') {
      // 纯色由调用方算进颜色里，绑什么贴图都一样。
      return { ...wanted, handle: this.blank };
    }

    // 先检查尺寸和内容，不对就在动显存之前抛错。
    this.checkSize(width, height);
    const content = source.kind === 'image' ? this.image(source.name, texture) : source.data;
    if (content instanceof Uint8ClampedArray && content.length !== width * height * 4) {
      throw new RangeError(`WebGL2：${width}×${height} 的贴图收到 ${content.length} 个字节。`);
    }

    if (old !== undefined) {
      beforeChange();
    }
    const handle = action === 'update' && old !== undefined ? old.handle : gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, handle);
    if (content instanceof Uint8ClampedArray) {
      if (action === 'create') {
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA8,
          width,
          height,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          content,
        );
      } else {
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, content);
      }
    } else {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, content);
    }
    // 只改了内容时仍是缓存里原来那一项：换一项的话，缓存会把旧的那项连同这张贴图一起删掉。
    if (action === 'update' && old !== undefined) {
      old.version = wanted.version;
      return old;
    }
    const uploaded = { ...wanted, handle };
    this.textures.set(texture, uploaded);
    return uploaded;
  }

  // 超过上限时 WebGL 只记一个错误码，画出来是黑的。
  private checkSize(width: number, height: number): void {
    const max = this.maxTextureSize;
    if (width > max || height > max) {
      throw new RangeError(`WebGL2：贴图是 ${width}×${height}，这块显卡每边最多 ${max}。`);
    }
  }

  private image(name: string, { width, height }: Texture): ImageBitmap {
    const image = this.images(name);
    if (image === undefined) {
      throw new Error(`WebGL2：图片「${name}」还没有载入。`);
    }
    if (image.width !== width || image.height !== height) {
      throw new Error(
        `WebGL2：图片「${name}」是 ${image.width}×${image.height}，贴图写的是 ${width}×${height}。`,
      );
    }
    return image;
  }

  /** 取样方式由贴图现在的 filter 和 wrap 决定，和贴图内容分开存。 */
  sampler(filter: Texture['filter'], wrap: Texture['wrap']): WebGLSampler {
    const key = `${filter} ${wrap}`;
    let sampler = this.samplers.get(key);
    if (sampler === undefined) {
      const { gl } = this;
      sampler = gl.createSampler();
      const by = filter === 'linear' ? gl.LINEAR : gl.NEAREST;
      const edge = wrap === 'repeat' ? gl.REPEAT : gl.CLAMP_TO_EDGE;
      gl.samplerParameteri(sampler, gl.TEXTURE_MIN_FILTER, by);
      gl.samplerParameteri(sampler, gl.TEXTURE_MAG_FILTER, by);
      gl.samplerParameteri(sampler, gl.TEXTURE_WRAP_S, edge);
      gl.samplerParameteri(sampler, gl.TEXTURE_WRAP_T, edge);
      this.samplers.set(key, sampler);
    }
    return sampler;
  }

  /** 返回这张地图的缓冲，第一次见到时整张上传，之后只传 changed 里的格子。 */
  tileBuffer(
    grid: TileGrid,
    changed: { left: number; top: number; right: number; bottom: number } | null,
  ): GpuTiles {
    const { gl } = this;
    let entry = this.tiles.get(grid);
    if (entry === undefined) {
      entry = { vao: gl.createVertexArray(), buffer: gl.createBuffer() };
      gl.bindVertexArray(entry.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, entry.buffer);
      gl.bufferData(gl.ARRAY_BUFFER, grid.uvs, gl.DYNAMIC_DRAW);
      instanced(gl, [4]);
      this.tiles.set(grid, entry);
    } else if (changed !== null) {
      gl.bindBuffer(gl.ARRAY_BUFFER, entry.buffer);
      const length = (changed.right - changed.left) * 4;
      for (let row = changed.top; row < changed.bottom && length > 0; row += 1) {
        const start = (row * grid.columns + changed.left) * 4;
        gl.bufferSubData(gl.ARRAY_BUFFER, start * 4, grid.uvs, start, length);
      }
    }
    return entry;
  }

  endFrame(): void {
    this.textures.tick();
    this.tiles.tick();
  }

  destroy(): void {
    const { gl } = this;
    this.textures.clear(true);
    this.tiles.clear(true);
    for (const sampler of this.samplers.values()) {
      gl.deleteSampler(sampler);
    }
    this.samplers.clear();
    gl.deleteTexture(this.blank);
    for (const { handle } of [this.quadProgram, this.tileProgram, this.rayProgram]) {
      gl.deleteProgram(handle);
    }
    for (const vao of [this.quadVao, this.rayVao]) {
      gl.deleteVertexArray(vao);
    }
    for (const buffer of [this.quadBuffer, this.rayBuffer]) {
      gl.deleteBuffer(buffer);
    }
  }
}
