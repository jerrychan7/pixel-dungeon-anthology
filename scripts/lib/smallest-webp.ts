// 把一张浏览器截图存成无损 WebP：几种编码里取解出来和截图逐像素相同、又最小的。
// 界面指南的截图和分享链接的预览图共用。新写的。

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Page } from 'playwright';
import type { RawImage } from '../../src/shared/encode-png.ts';
import { decodeWebp } from '../../src/shared/webp.ts';
import type { Encoder } from './generated-assets/encoder.ts';

export interface Screenshot extends RawImage {
  /** 浏览器给的 PNG，像素和 data 相同 */
  readonly png: Buffer;
}

/** 在页面里把 PNG 解成 RGBA 像素。下面这段写成文本，免得类型检查按 Node 去解析浏览器的接口。 */
export async function decodeInPage(page: Page, png: Buffer): Promise<RawImage> {
  const image = await page.evaluate<{ width: number; height: number; base64: string }>(
    `(async () => {
       const blob = await (await fetch('data:image/png;base64,${png.toString('base64')}')).blob();
       const bitmap = await createImageBitmap(blob, { colorSpaceConversion: 'none' });
       const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
       const context = canvas.getContext('2d', { willReadFrequently: true });
       context.drawImage(bitmap, 0, 0);
       const { data } = context.getImageData(0, 0, bitmap.width, bitmap.height);
       return { width: bitmap.width, height: bitmap.height, base64: new Uint8Array(data.buffer).toBase64() };
     })()`,
  );
  const data = new Uint8Array(Buffer.from(image.base64, 'base64'));
  return { width: image.width, height: image.height, data };
}

// cwebp 压得最狠的参数；一种带透明通道，一种去掉（图本来就是不透明的）。没装 cwebp 时一种都没有。
function cwebpCandidates(png: Buffer): { name: string; webp: Buffer }[] {
  const temporary = mkdtempSync(join(tmpdir(), 'smallest-webp-'));
  try {
    const source = join(temporary, 'source.png');
    writeFileSync(source, png);
    return [[], ['-noalpha']].map((extra, index) => {
      const file = join(temporary, `${index}.webp`);
      const args = ['-quiet', '-lossless', '-z', '9', '-m', '6', '-q', '100', ...extra];
      execFileSync('cwebp', [...args, source, '-o', file]);
      return { name: ['cwebp', ...extra].join(' '), webp: readFileSync(file) };
    });
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      console.log('没有装 cwebp，只用项目的编码器。');
      return [];
    }
    throw error;
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

/**
 * 几种无损编码里取解出来和截图逐像素相同、又最小的。颜色不超过 256 种时 libwebp 自己会用调色板，
 * 没有单独的开关。
 */
export async function smallestWebp(encoder: Encoder, shot: Screenshot): Promise<Buffer> {
  const candidates = [
    { name: encoder.id, webp: await encoder.encode(shot) },
    ...cwebpCandidates(shot.png),
  ];
  const same = candidates.filter(({ webp }) =>
    Buffer.from(decodeWebp(webp).data).equals(Buffer.from(shot.data)),
  );
  const colours = new Set(new Uint32Array(shot.data.slice().buffer)).size;
  console.log(
    `${colours} 种颜色；` +
      candidates.map(({ name, webp }) => `${name}: ${webp.length} 字节`).join('，'),
  );
  const [best] = same.toSorted((a, b) => a.webp.length - b.webp.length);
  if (best === undefined) {
    throw new Error('没有一种编码解出来和截图相同。');
  }
  return best.webp;
}
