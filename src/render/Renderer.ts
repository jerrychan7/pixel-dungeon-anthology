// 画图接口：场景树把每一帧要画的东西交给它，它负责画到画布上。这里只有类型，没有实现。
//
// 它代替原版引擎的这些作用：
// - [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java) 的 drawQuad、drawQuadSet、drawElements、lighting、camera：
//   画四边形、画三角形、传颜色、换镜头时设矩阵和裁剪范围。
// - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java) 的 onDrawFrame 里清屏的几行，和 onSurfaceCreated 里设混合方式的几行。
// - 各个类的 draw 里直接调用的 glBlendFunc，例如 [Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java)。
// - [Texture.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Texture.java) 的 bind、filter、wrap、pixels：
//   换成贴图上的几个普通字段，由实现自己决定何时上传。
//
// 坐标都是左上角为原点、向右向下为正。画布上的长度单位是画布自己的像素，不是页面像素。
// 传进来的对象和数组由调用方反复使用：实现在方法返回以后不能再读它们，要留下的内容自己复制。
// 只有 Texture 和 TileGrid 这两个对象本身可以留着当缓存的键。
// 用法、每种画面效果怎样用它表达，见 [场景树调研](/docs/research/original/noosa-scene-graph.md)。
// 模块边界、换一种画法要做什么，见 [画图接口和它的实现](/docs/architecture/renderer.md)。

/**
 * 混合方式。源颜色先按 ColorTransform 算好，每个分量截到 0 到 1，再混合：
 * - normal：结果 = 源颜色 × 源透明度 + 底色 × (1 − 源透明度)
 * - add：结果 = 源颜色 × 源透明度 + 底色
 */
export type BlendMode = 'normal' | 'add';

/**
 * 颜色变换：源颜色 = 贴图颜色 × (rm, gm, bm, am) + (ra, ga, ba, aa)，然后每个分量截到 0 到 1。
 * 贴图颜色没有预先乘透明度。八个数都可能小于 0 或大于 1，实现不能在相加之前截断。
 *
 * 地牢里实际只有下面这些组合，其余的实现可以抛错：
 * - 原样：三个颜色的乘是 1，加是 0。
 * - 染色：三个颜色的乘各不相同，加是 0。气体、光晕、光芒、飘字。
 * - 纯色：三个颜色的乘是 0，加任意。像素粒子。
 * - 三个颜色的乘是同一个数，加任意。发光、附魔、冰冻、金币翻转、受击闪白，和高亮模式的水、地砖。
 * 以上 aa 都是 0，am 任意。aa 不是 0 的只有两处：高亮模式的雾，颜色原样，am 是 2、aa 是 −1，普通混合；
 * 法杖匠的护罩，染色，am 从 −1 到 0，aa 是 −am，加法混合。
 */
export interface ColorTransform {
  readonly rm: number;
  readonly gm: number;
  readonly bm: number;
  readonly am: number;
  readonly ra: number;
  readonly ga: number;
  readonly ba: number;
  readonly aa: number;
}

/** 矩阵 [a, b, c, d, e, f]：x' = a·x + c·y + e，y' = b·x + d·y + f。 */
export type AffineMatrix = readonly [
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
];

/** 四条边。left 大于 right 表示左右翻转，top 大于 bottom 表示上下翻转。 */
export interface Edges {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

/**
 * 贴图的内容从哪里来。
 * - image：图片文件，name 是资源文件名。实现用创建它时收到的 ImageLookup 取解码好的图片，画之前必须已经载入，否则抛错。
 *   原图里透明度是 0 的像素，颜色也要当成 0。
 * - solid：1×1 的纯色，color 是 0xAARRGGBB。
 * - pixels：程序算出来的像素，每个像素依次是红、绿、蓝、透明度四个字节，颜色没有预先乘透明度。
 *   改了 data 的内容以后把 version 加一，实现看到 version 变了就重新读整张。
 */
export type TextureSource =
  | { readonly kind: 'image'; readonly name: string }
  | { readonly kind: 'solid'; readonly color: number }
  | { readonly kind: 'pixels'; readonly data: Uint8ClampedArray; readonly version: number };

/**
 * 按资源文件名取解码好的图片，还没有载入时返回 undefined。创建画图实现时传进去。
 * 画图实现销毁以前，取到过的名字要一直能取到，位图不能 close：实现会在任何一帧重新读它，例如显存丢失以后。
 * 图片要用 createImageBitmap 的 premultiplyAlpha: 'none' 和 colorSpaceConversion: 'none' 解码。
 */
export type ImageLookup = (name: string) => ImageBitmap | undefined;

/** 贴图。实现按对象本身缓存，不按内容比较。filter 和 wrap 以每次画的时候的值为准。 */
export interface Texture {
  readonly width: number;
  readonly height: number;
  /**
   * 放大时怎样取色：nearest 取最近的像素；linear 在相邻像素之间插值，插值发生在颜色变换之前，并且不预先乘透明度。
   * 地牢里只有雾用 linear，来源是 pixels，不翻转也不旋转。另外标题页火把的图片用 linear，会旋转。其余的 linear 实现可以抛错。
   */
  readonly filter: 'nearest' | 'linear';
  /** 贴图坐标超出 0 到 1 时怎样取色：clamp 取边上的像素，repeat 重复平铺。地牢里只有水面用 repeat，不翻转也不旋转。 */
  readonly wrap: 'clamp' | 'repeat';
  readonly source: TextureSource;
}

/**
 * 镜头：matrix 把地牢坐标换算成画布像素；画出来的东西裁剪在后四个数给出的矩形里，单位是画布像素。
 * 这四个数是整数。x、y 可以是负数，矩形可以比画布大。
 */
export interface CameraView {
  readonly matrix: AffineMatrix;
  readonly x: number;
  readonly y: number;
  readonly screenWidth: number;
  readonly screenHeight: number;
}

/** 画贴图的一块。先用 matrix 换算到地牢坐标，再用当前镜头换算到画布。 */
export interface QuadDraw {
  readonly texture: Texture;
  /** 取贴图的哪一块，0 到 1 是整张。wrap 是 repeat 时可以远远超出 0 到 1，也可以是负数。 */
  readonly uv: Edges;
  /** 画到哪里，用物体自己的坐标，还没有乘 matrix。 */
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly matrix: AffineMatrix;
  readonly color: ColorTransform;
}

/** 一张由同样大小的格子拼成的地图。同一张地图从头到尾用同一个对象，实现可以按对象缓存。 */
export interface TileGrid {
  readonly texture: Texture;
  readonly columns: number;
  readonly rows: number;
  readonly cellWidth: number;
  readonly cellHeight: number;
  /** 每格四个数：左、上、右、下的贴图坐标。先从左到右，再从上到下。 */
  readonly uvs: Float32Array;
}

export interface TilesDraw {
  readonly grid: TileGrid;
  /**
   * 上一次画这张地图以后，uvs 里哪些格子变了：列从 left 到 right − 1，行从 top 到 bottom − 1；没有变化时是 null。
   * 实现第一次见到这张地图，或者自己的缓存丢了，要读整个 uvs。
   */
  readonly changed: Edges | null;
  readonly matrix: AffineMatrix;
  readonly color: ColorTransform;
}

/**
 * 从物体的原点射出的一圈光芒，每条是一个三角形。第 i 条（从 0 起）的三个顶点是原点，
 * 和半径 radius 上角度为 2πi ÷ count、2πi ÷ count + π ÷ count 的两点。
 * 贴图颜色的四个分量都等于 t：原点处 t 是 1，外侧那条边上 t 是 0，中间按直线变化。之后照常做颜色变换和混合。
 */
export interface RaysDraw {
  readonly count: number;
  readonly radius: number;
  readonly matrix: AffineMatrix;
  readonly color: ColorTransform;
}

/**
 * 每帧的次序：beginFrame，然后任意次 setCamera、setBlend 和各个 draw 方法，最后 endFrame。
 * 次序不对要抛错：一帧没有结束又 beginFrame；不在一帧里调 setCamera、setBlend、各个 draw 或 endFrame；
 * 这一帧还没有 setCamera 就调 draw。
 * 先画的在下面，后画的盖在上面；实现可以合并或调换绘制，但结果要和逐个画的一样。
 */
export interface Renderer {
  /** 开始一帧。整张画布清成不透明的黑色，混合方式回到 normal，没有镜头。width 和 height 是画布的像素尺寸。 */
  beginFrame(width: number, height: number): void;
  /** 换镜头，对后面的绘制有效。 */
  setCamera(camera: CameraView): void;
  /** 换混合方式，对后面的绘制有效，直到再次设置或者下一帧开始。 */
  setBlend(mode: BlendMode): void;
  drawQuad(quad: QuadDraw): void;
  drawTiles(tiles: TilesDraw): void;
  drawRays(rays: RaysDraw): void;
  endFrame(): void;
  /** 释放实现占用的资源。之后只能再调 destroy，它什么也不做；别的方法都抛错。 */
  destroy(): void;
}

/** 这个浏览器用不了画图实现时抛的错误。界面按类认出它，换成玩家的语言。 */
export class RendererUnavailableError extends Error {
  override readonly name = 'RendererUnavailableError';
}
