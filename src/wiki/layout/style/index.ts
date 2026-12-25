// 全站的样式表：各个 .css 文件去掉注释拼成一张，三种样子都在里面。为什么不分开见
// docs/architecture/wiki-looks.md。

import { readFileSync } from 'node:fs';
import { LANGUAGE_CODES } from '@shared/languages';
import type { SpriteAtlas } from '../../core/sprite-atlas';
import type { SpriteRef } from '../../core/types';
import { headingFont, headingFontCss } from '../fonts';
import { spriteStyle } from './sprites';

// 三种样子的次序不影响结果：每种只在自己的 [data-look] 下生效。
const FILES = ['art', 'base', 'switch', 'dungeon', 'night', 'parchment'] as const;

/** 一个样式文件的内容，不含注释。 */
export function readStyle(name: (typeof FILES)[number]): string {
  return readFileSync(new URL(`./${name}.css`, import.meta.url), 'utf8').replaceAll(
    /\/\*[\s\S]*?\*\//g,
    '',
  );
}

// 标题字体里的黑边换成透明的。写法见 base.css 的 h1。
function plainPalette(): string {
  const fonts = [...new Set(LANGUAGE_CODES.map((code) => headingFont(code).name))].join(', ');
  return `@font-palette-values --plain { font-family: ${fonts}; override-colors: 0 transparent, 1 transparent; }`;
}

/** 行首的缩进和空行去掉。 */
const compact = (css: string): string => css.replaceAll(/\n\s*/g, '\n').trim();

/** atlas 是图块从哪张大图上切，sprites 是页面里画过的每种图块。 */
export function stylesheet(atlas: SpriteAtlas, sprites: Iterable<SpriteRef>): string {
  return [
    headingFontCss(),
    plainPalette(),
    ...FILES.map((name) => compact(readStyle(name))),
    spriteStyle(atlas, sprites),
  ].join('\n');
}
