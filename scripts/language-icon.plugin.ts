// 标题页和首页语言按钮的图标：从 espd 的图标图里切出那一块，做成 data: 网址编进用到它的各个脚本。新写的。
// 页面从 `virtual:language-icon` 拿到网址。源文件的出处和许可见 assets/README.md。

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { encodePng, type RawImage } from '../src/shared/encode-png.ts';
import { decodePng } from './lib/bitmap-font/png.ts';

const VIRTUAL = 'virtual:language-icon';
const RESOLVED = `\0${VIRTUAL}`;

export const ICON_SOURCE = fileURLToPath(new URL('../assets/espd/icons.png', import.meta.url));

// espd 的 Icons.LANGS 是 uvRect(78, 16, 94, 32)。
const LEFT = 78;
const TOP = 16;
const SIZE = 16;

export function cropIcon(sheet: RawImage): RawImage {
  const data = new Uint8Array(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y += 1) {
    const from = ((TOP + y) * sheet.width + LEFT) * 4;
    data.set(sheet.data.subarray(from, from + SIZE * 4), y * SIZE * 4);
  }
  return { width: SIZE, height: SIZE, data };
}

export function languageIcon(): Plugin {
  return {
    name: 'language-icon',
    resolveId(id) {
      return id === VIRTUAL ? RESOLVED : undefined;
    },
    load: {
      filter: { id: /virtual:language-icon$/ },
      async handler(id) {
        if (id !== RESOLVED) {
          return undefined;
        }
        this.addWatchFile(ICON_SOURCE);
        const png = await encodePng(cropIcon(decodePng(readFileSync(ICON_SOURCE))));
        const base64 = Buffer.from(await png.arrayBuffer()).toString('base64');
        return `export default "data:image/png;base64,${base64}";`;
      },
    },
  };
}
