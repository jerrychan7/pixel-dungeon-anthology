// vite 插件：首页和游戏页的 HTML 不靠脚本也要写着移植自哪一版（首页还有本项目的版本号），打包和开发服务器处理它们时
// 从 upstream.lock.json 和 package.json 填进去。新写的。

import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { PAGES } from './pages.plugin.ts';
import { projectVersion } from './lib/project-version.ts';

export interface Versions {
  /** 移植自原版的哪一版。 */
  readonly ported: string;
  /** 本项目的版本号。 */
  readonly project: string;
}

export function readVersions(root: string): Versions {
  const json = (file: string): unknown => JSON.parse(readFileSync(join(root, file), 'utf8'));
  const field = (value: unknown, key: string): unknown =>
    typeof value === 'object' && value !== null ? (Reflect.get(value, key) as unknown) : undefined;
  const ported = field(field(json('upstream.lock.json'), 'original/pixel-dungeon'), 'ported');
  if (typeof ported !== 'string') {
    throw new Error('读不到原版的版本号。');
  }
  return { ported, project: projectVersion(root) };
}

export function insertVersions(html: string, { ported, project }: Versions): string {
  return html.replaceAll('__PORTED_VERSION__', ported).replaceAll('__PROJECT_VERSION__', project);
}

export function hubPage(directory: string): Plugin {
  const root = resolve(directory);
  return {
    name: 'hub-page',
    transformIndexHtml: {
      order: 'pre',
      handler: (html, context) =>
        Object.values(PAGES).some((file) => resolve(context.filename) === join(root, file))
          ? insertVersions(html, readVersions(root))
          : html,
    },
  };
}
