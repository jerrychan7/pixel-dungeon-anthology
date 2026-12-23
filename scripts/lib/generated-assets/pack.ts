// 把多张图拼成一张大图。新写的。

import type { AtlasRect } from '../../../src/shared/atlas.ts';
import { present } from '../../../src/shared/at.ts';
import type { RawImage } from '../../../src/shared/encode-png.ts';

/** 试过的几种宽度里编出的文件最小。原版最宽的图 font3x.png 是 2048，大图不能更窄。 */
export const ATLAS_WIDTH = 2560;

/**
 * 图按面积从大到小、名字排序，从左到右放，放不下另起一行，图之间不留空隙。同样的输入得到同样的结果。
 * 这个次序和宽度是试过的十几种里编出文件最小的。
 */
export function packImages(
  images: ReadonlyMap<string, RawImage>,
  width = ATLAS_WIDTH,
): { image: RawImage; rects: Map<string, AtlasRect> } {
  const order = [...images].toSorted(
    ([a, one], [b, two]) => two.width * two.height - one.width * one.height || (a < b ? -1 : 1),
  );
  const rects = new Map<string, AtlasRect>();
  let [x, y, row] = [0, 0, 0];
  for (const [name, image] of order) {
    if (image.width > width) {
      throw new Error(`${name} 比大图还宽。`);
    }
    if (x + image.width > width) {
      [x, y, row] = [0, y + row, 0];
    }
    rects.set(name, [x, y, image.width, image.height]);
    x += image.width;
    row = Math.max(row, image.height);
  }

  const height = y + row;
  const data = new Uint8Array(width * height * 4);
  for (const [name, [left, top, w, h]] of rects) {
    const source = present(images.get(name), name).data;
    for (let line = 0; line < h; line += 1) {
      data.set(
        source.subarray(line * w * 4, (line + 1) * w * 4),
        ((top + line) * width + left) * 4,
      );
    }
  }
  return { image: { width, height, data }, rects };
}
