// 样式表里和图块有关的规则。页面里的图块只写类名（components/Sprite.tsx），从大图的哪里切、多大、放大
// 几倍都在这里，所以大图的地址和尺寸全站只写一次。打包后的检查（scripts/wiki/built.ts）按下面这几种写法
// 读它们，改了这里要一起改。新写的。

import { SPRITE_SCALES, spriteCorner, type SpriteAtlas } from '../../core/sprite-atlas';
import type { SpriteRef } from '../../core/types';

const SIZE = 16;

// 五个声明加 !important：它们决定画出来是哪一块，别的规则（例如 .layers > *）匹配到图块时不能盖掉。
// 大图的地址写在声明里，不放进变量：这样它按样式表自己的地址解析，页面在第几层目录都一样。
function baseRule({ path, width, height }: SpriteAtlas): string {
  return (
    `.sprite{--s:2;--x:0;--y:0;--w:${SIZE};--h:${SIZE};` +
    'width:calc(var(--w)*var(--s)*1px)!important;' +
    'height:calc(var(--h)*var(--s)*1px)!important;' +
    `background-image:url(../${path})!important;` +
    'background-position:calc((var(--l) + var(--x))*var(--s)*-1px) calc((var(--t) + var(--y))*var(--s)*-1px)!important;' +
    `background-size:calc(${width}px*var(--s)) calc(${height}px*var(--s))!important}`
  );
}

// 每张原图一条：它在大图里左上角的位置，选中从它上面切的全部图块。选择器里的 .a-原图名 页面里不写，
// 只用来说明这一组是哪张原图，打包后的检查按它查坐标和范围。
function sheetRule(atlas: SpriteAtlas, sheet: string, names: readonly string[]): string {
  const stem = sheet.replace(/\.png$/, '');
  if (!/^\w+$/.test(stem)) {
    throw new Error(`原图名 ${sheet} 不能当类名。`);
  }
  const [left, top] = spriteCorner(atlas, { name: '', sheet, x: 0, y: 0, width: 0, height: 0 });
  return `${[`.a-${stem}`, ...names.map((name) => `.${name}`)].join(',')}{--l:${left};--t:${top}}`;
}

// 一种图块：在它那张原图里的位置，宽高不是 16 时再写宽高。
function spriteRule({ name, x, y, width, height }: SpriteRef): string {
  const w = width === SIZE ? '' : `;--w:${width}`;
  const h = height === SIZE ? '' : `;--h:${height}`;
  return `.${name}{--x:${x};--y:${y}${w}${h}}`;
}

/** 这几条要排在别的规则后面：图块的规则和 .sprite 里的默认值一样具体，靠次序盖过它。 */
export function spriteStyle(atlas: SpriteAtlas, sprites: Iterable<SpriteRef>): string {
  const sorted = [...sprites].toSorted((a, b) => (a.name < b.name ? -1 : 1));
  const sheets = Map.groupBy(sorted, (ref) => ref.sheet);
  return [
    baseRule(atlas),
    ...SPRITE_SCALES.filter((scale) => scale !== 2).map((n) => `.sprite.x${n}{--s:${n}}`),
    ...[...sheets.keys()]
      .toSorted((a, b) => a.localeCompare(b))
      .map((sheet) =>
        sheetRule(
          atlas,
          sheet,
          (sheets.get(sheet) ?? []).map((ref) => ref.name),
        ),
      ),
    ...sorted.map(spriteRule),
  ].join('\n');
}
