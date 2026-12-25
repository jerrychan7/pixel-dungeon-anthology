// 存下的两张图没有过时，地牢画面里的组件都有说明，编号不盖住东西。新写的。
// 位置和页面上是不是还一样，在 src/ui/testing/wiki-picture.ui.test.tsx 里量。

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { decodeWebp } from '../../shared/webp';
import { BADGE, badges, HUD_COMPONENTS, PARTS } from './parts';
import { inputDigest, pictureFile, readPictureData, type Rect } from './picture';

const here = fileURLToPath(new URL('./', import.meta.url));
const data = readPictureData();
const byName = (a: string, b: string): number => a.localeCompare(b, 'en');
const DIRECTIONS = ['ltr', 'rtl'] as const;

const overlap = (a: Rect, b: Rect): boolean =>
  a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];

describe('地牢画面的图', () => {
  it('依据的文件没有改；改了就重跑脚本，看过两张图再提交', () => {
    expect(data.digest, '重跑 node scripts/wiki/interface-picture.ts').toBe(inputDigest());
  });

  it.each(DIRECTIONS)('%s 是无损 WebP，大小和记下的一样', (direction) => {
    const image = decodeWebp(readFileSync(here + pictureFile(direction)));
    expect([image.width, image.height]).toEqual([data.width, data.height]);
    expect(statSync(here + pictureFile(direction)).size).toBeLessThan(20 * 1024);
  });

  it.each(DIRECTIONS)('%s 的编号不压住别的编号，也不盖住任何部分', (direction) => {
    const placed = badges(data, direction);
    const boxes = placed.map(({ id, x, y }) => ({
      id,
      box: [x - BADGE / 2, y - BADGE / 2, BADGE, BADGE] as const,
    }));
    const bad = boxes.flatMap(({ id, box }, index) => [
      ...boxes
        .slice(index + 1)
        .filter((other) => overlap(box, other.box))
        .map((o) => `${id}/${o.id}`),
      ...Object.entries(data.parts[direction])
        .filter(([, rect]) => overlap(box, rect))
        .map(([part]) => `${id} 盖住 ${part}`),
      ...(box[0] < 0 || box[0] + BADGE > data.width ? [`${id} 出了图的左右`] : []),
    ]);
    expect(bad).toEqual([]);
  });

  it('地牢画面的每个组件要么在编号列表里，要么写明为什么没有', () => {
    const files = readdirSync(`${here}../../ui/hud`)
      .filter((file) => file.endsWith('.tsx') && !file.endsWith('.test.tsx'))
      .map((file) => file.slice(0, -'.tsx'.length));
    expect(Object.keys(HUD_COMPONENTS).toSorted(byName)).toEqual(files.toSorted(byName));
    const listed = Object.values(HUD_COMPONENTS).flatMap((one) =>
      typeof one === 'string' ? [] : one,
    );
    // 每个编号都归一个组件。
    expect(listed.toSorted(byName)).toEqual(PARTS.map((part) => part.id).toSorted(byName));
  });
});
