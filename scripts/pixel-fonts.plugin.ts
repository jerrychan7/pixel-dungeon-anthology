// 打包时核对像素字体装得下全部词条，并把许可文本放进产物；开发服务器按同样的路径提供它们。新写的。
// 字体和它们的许可在 public/ 下，打包时原样复制。

import { readFileSync, realpathSync } from 'node:fs';
import { join, posix } from 'node:path';
import type { Plugin } from 'vite';
import { LICENSES_PATH, SOURCE_URL } from '../src/shared/project-url.ts';
import { checkPixelFonts } from './lib/pixel-font/check.ts';

/**
 * docs/licenses.md 放进产物的 licenses/ 以后，相对链接指的地方不一样了：产物里有的文件改指产物里的那份，
 * 别的改指仓库网址。
 */
export function publishedLinks(markdown: string): string {
  return markdown.replaceAll(/\]\((?![a-z]+:|#)([^)\s]+)\)/g, (_match, link: string) => {
    const [path = '', anchor] = link.split('#');
    const file = posix.join('docs', path);
    const published =
      file === 'LICENSE'
        ? 'GPL-3.0.txt'
        : file.startsWith('public/licenses/')
          ? file.slice('public/licenses/'.length)
          : `${SOURCE_URL}/blob/main/${file}`;
    return `](${published}${anchor === undefined ? '' : `#${anchor}`})`;
  });
}

/** 产物里的文件名 → 内容。public/ 下的不在里面。 */
export function licenseFiles(root: string): Map<string, () => Buffer | string> {
  // pnpm 把一个包的依赖放在它自己旁边，要从真实位置找。
  const web = (): string => realpathSync(join(root, 'node_modules/@solidjs/web'));
  const solid = (): string => realpathSync(join(root, 'node_modules/solid-js'));
  const copy = (path: () => string) => () => readFileSync(path());
  return new Map<string, () => Buffer | string>([
    ['licenses/GPL-3.0.txt', copy(() => join(root, 'LICENSE'))],
    [LICENSES_PATH, () => publishedLinks(readFileSync(join(root, 'docs/licenses.md'), 'utf8'))],
    ['licenses/npm/solid-js.txt', copy(() => join(solid(), 'LICENSE'))],
    ['licenses/npm/solidjs-web.txt', copy(() => join(web(), 'LICENSE'))],
    ['licenses/npm/solidjs-signals.txt', copy(() => join(solid(), '../@solidjs/signals/LICENSE'))],
    ['licenses/npm/seroval.txt', copy(() => join(web(), '../../seroval/LICENSE'))],
    ['licenses/npm/seroval-plugins.txt', copy(() => join(web(), '../../seroval-plugins/LICENSE'))],
  ]);
}

export function pixelFonts(root: string): Plugin {
  return {
    name: 'pixel-fonts',
    configureServer(server) {
      const files = licenseFiles(root);
      server.middlewares.use((request, response, next) => {
        const path = (request.url ?? '').split('?')[0] ?? '';
        const read = files.get(path.slice(server.config.base.length));
        if (read === undefined) {
          next();
          return;
        }
        response.setHeader('Content-Type', 'text/plain; charset=utf-8');
        response.end(read());
      });
    },
    async buildStart() {
      if (this.environment.mode !== 'build') return;
      const problems = await checkPixelFonts(root);
      if (problems.length > 0) {
        this.error(`像素字体和词条对不上：\n${problems.join('\n')}`);
      }
      for (const [fileName, read] of licenseFiles(root)) {
        this.emitFile({ type: 'asset', fileName, source: read() });
      }
    },
  };
}
