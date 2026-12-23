// 开发服务器不监听的文件：项目里不进版本库的目录，和覆盖率报告。新写的。
//
// 这些目录里放着别的检出、上游源码和生成的报告。监听它们的话，里面的 .html 一改，
// 开发服务器就整页刷新正在玩的页面。

import { realpathSync } from 'node:fs';

/**
 * server.watch.ignored 的值。从项目根目录起匹配：项目本身放在 plans.ignore/ 下的独立检出里时，
 * 不会把整个项目排除掉。
 */
export function unwatchedPaths(root: string): string[] {
  const base = realpathSync(root)
    .replaceAll('\\', '/')
    .replace(/\/$/, '')
    .replace(/[()[\]{}*?!+@|]/g, '\\$&');
  return ['*.ignore', '*.ignore/**', 'coverage/**'].map((pattern) => `${base}/${pattern}`);
}
