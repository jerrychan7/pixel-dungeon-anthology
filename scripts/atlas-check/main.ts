// 在真实浏览器里核对从大图切出的每一张图和原版的 PNG 是否一样。打开方法见
// [原版的图片和声音从哪里来](/docs/architecture/tech-stack.md#原版的图片和声音从哪里来)。
// 只由开发服务器打开，不进正式构建。原版的图从版本库的 assets/ 里读。

import { Assets } from '../../src/content/Assets';
import { AtlasImages } from '../../src/platform/atlas-images';
import { browserAtlas } from '../../src/platform/browser-images';
import { parseAtlasManifest } from '../../src/shared/atlas';
import { ASSET_PATH } from '../../src/ui/asset-path';

const ORIGINALS = '/assets/original/pixel-dungeon/';
const EXACT = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' } as const;

function present<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) {
    throw new Error('核对页面：需要的东西拿不到。');
  }
  return value;
}

const gl = present(document.createElement('canvas').getContext('webgl2'));

/** 图片里存的原值：传进贴图，从帧缓冲读回来，不经过二维画布。 */
function raw(image: ImageBitmap): Uint8Array {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  const buffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  const out = new Uint8Array(image.width * image.height * 4);
  gl.readPixels(0, 0, image.width, image.height, gl.RGBA, gl.UNSIGNED_BYTE, out);
  gl.deleteFramebuffer(buffer);
  gl.deleteTexture(texture);
  return out;
}

/** 页面上 <img> 和 CSS 背景看到的像素：浏览器按自己的默认办法解码网址，再画到二维画布上。 */
async function shown(url: string): Promise<Uint8ClampedArray> {
  const element = new Image();
  element.src = url;
  await element.decode();
  const context = present(
    new OffscreenCanvas(element.naturalWidth, element.naturalHeight).getContext('2d', {
      willReadFrequently: true,
    }),
  );
  context.drawImage(element, 0, 0);
  return context.getImageData(0, 0, element.naturalWidth, element.naturalHeight).data;
}

function differences(a: ArrayLike<number>, b: ArrayLike<number>): number {
  if (a.length !== b.length) {
    return Math.max(a.length, b.length);
  }
  let count = 0;
  for (let i = 0; i < a.length; i += 1) {
    count += a[i] === b[i] ? 0 : 1;
  }
  return count;
}

const output = present(document.querySelector('pre'));
const lines: string[] = [];
let failures = 0;
try {
  const atlas = new AtlasImages(
    (file) => `${import.meta.env.BASE_URL}${ASSET_PATH}${file}`,
    browserAtlas,
  );
  const names = Object.values(Assets).filter(
    (value): value is string => typeof value === 'string' && value.endsWith('.png'),
  );
  const table = await fetch(`${import.meta.env.BASE_URL}${ASSET_PATH}atlas.json`);
  const listed = Object.keys(parseAtlasManifest(await table.json()).images);
  // 游戏用到的名字和表里有的名字都查。
  for (const name of new Set([...listed, ...names])) {
    const cut = await atlas.decode(name);
    const blob = await (await fetch(`${ORIGINALS}${name}`)).blob();
    const original = await createImageBitmap(blob, EXACT);
    const stored = differences(raw(cut), raw(original));
    const url = URL.createObjectURL(blob);
    const visible = differences(await shown(atlas.url(name)), await shown(url));
    URL.revokeObjectURL(url);
    const passed = stored === 0 && visible === 0;
    failures += passed ? 0 : 1;
    lines.push(`${passed ? 'ok  ' : 'FAIL'} ${name} 原值不同 ${stored}，显示不同 ${visible}`);
  }
} catch (error) {
  failures += 1;
  lines.push(`FAIL 核对中途出错 — ${String(error)}`);
}
lines.push(`info 共 ${lines.length} 张，失败 ${failures} 项`);
output.textContent = lines.join('\n');
