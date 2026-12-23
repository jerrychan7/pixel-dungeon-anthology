// 声音的两个生成器：短声音拼成一个声音包，别的原样复制。格式和哪些进包见
// [sound-pack.ts](/src/shared/sound-pack.ts)。新写的。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  encodeSoundPack,
  isPacked,
  PACK_ORDER,
  SOUND_PACK,
} from '../../../src/shared/sound-pack.ts';
import { ASSET_PATH } from '../../../src/ui/asset-path.ts';
import type { AssetGenerator } from './cache.ts';
import { snapshotCode } from './code-files.ts';
import { ORIGINAL_ASSETS, sourceFiles } from './original.ts';

// 改了这个文件或它引用的任何文件，声音包都要重新生成。
const PACK_CODE = snapshotCode(fileURLToPath(new URL('./audio.ts', import.meta.url)));

const soundFiles = (directory: string, packed: boolean): string[] =>
  sourceFiles(directory, '.mp3').filter((name) => isPacked(name) === packed);

export function soundPack(directory = ORIGINAL_ASSETS): AssetGenerator {
  const path = `${ASSET_PATH}${SOUND_PACK}`;
  const sources = () => soundFiles(directory, true).map((name) => join(directory, name));
  return {
    name: 'sound-pack',
    hashed: () => [path],
    owns: (requested) => requested === path,
    inputs: sources,
    code: PACK_CODE,
    generate: async () => {
      const files = soundFiles(directory, true).map(
        (name) => [name, readFileSync(join(directory, name))] as const,
      );
      const names = new Set(files.map(([name]) => name));
      // 排序表里写错的名字不会报错，只是那个声音悄悄排到后面去。
      const unknown = PACK_ORDER.filter((name) => !names.has(name));
      if (unknown.length > 0) {
        throw new Error(`PACK_ORDER 里有不在声音包里的文件名：${unknown.join('、')}`);
      }
      return new Map([[path, Buffer.from(encodeSoundPack(new Map(files)))]]);
    },
  };
}

/** 不进包的声音文件，原样放到素材目录下。 */
export function looseSounds(directory = ORIGINAL_ASSETS): AssetGenerator {
  const files = () => soundFiles(directory, false);
  return {
    name: 'loose-sounds',
    hashed: () => files().map((name) => `${ASSET_PATH}${name}`),
    owns: (path) => path.startsWith(ASSET_PATH) && path.endsWith('.mp3'),
    inputs: () => files().map((name) => join(directory, name)),
    cache: false,
    generate: async () =>
      new Map(files().map((name) => [`${ASSET_PATH}${name}`, readFileSync(join(directory, name))])),
  };
}
