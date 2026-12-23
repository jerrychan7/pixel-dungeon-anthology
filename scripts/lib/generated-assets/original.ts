// 原版《像素地牢》的源素材放在哪里，和直接由它们得到产物的几个生成器。新写的。

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FONT_SHEETS } from '../../../src/shared/bitmap-font.ts';
import { ASSET_PATH } from '../../../src/ui/asset-path.ts';
import { buildWoff2 } from '../bitmap-font/woff2.ts';
import type { AssetGenerator } from './cache.ts';
import { codeFiles } from './code-files.ts';

/** 版本库里的源素材目录，见 assets/README.md。开发、测试、打包都从这里读。 */
export const ORIGINAL_ASSETS = fileURLToPath(
  new URL('../../../assets/original/pixel-dungeon/', import.meta.url),
);

/** 目录里这种扩展名的文件名，按名字排序。 */
export function sourceFiles(directory: string, extension: string): string[] {
  return readdirSync(directory)
    .filter((name) => name.endsWith(extension))
    .toSorted();
}

/** 把源素材原样放到 original-assets/ 下。 */
export function copiedFiles(
  name: string,
  extension: string,
  directory = ORIGINAL_ASSETS,
): AssetGenerator {
  const files = (): string[] => sourceFiles(directory, extension);
  return {
    name,
    owns: (path) => path.startsWith(ASSET_PATH) && path.endsWith(extension),
    inputs: () => files().map((file) => join(directory, file)),
    cache: false,
    generate: async () =>
      new Map(files().map((file) => [`${ASSET_PATH}${file}`, readFileSync(join(directory, file))])),
  };
}

// 改了这个文件或它引用的任何文件，字体都要重新生成。
const FONT_CODE = codeFiles(fileURLToPath(new URL('./original.ts', import.meta.url)));

/** 五个界面字体，由原版的字体图生成。 */
export function uiFonts(directory = ORIGINAL_ASSETS): AssetGenerator {
  const sheets = Object.values(FONT_SHEETS);
  const paths = new Set(sheets.map(({ name }) => `${ASSET_PATH}${name}.woff2`));
  return {
    name: 'ui-fonts',
    hashed: () => [...paths],
    salt: `brotli ${process.versions['brotli']}`,
    owns: (path) => paths.has(path),
    inputs: () => [...sheets.map(({ name }) => join(directory, `${name}.png`)), ...FONT_CODE],
    generate: async () =>
      new Map(
        sheets.map((sheet) => [
          `${ASSET_PATH}${sheet.name}.woff2`,
          buildWoff2(readFileSync(join(directory, `${sheet.name}.png`)), sheet),
        ]),
      ),
  };
}
