// 开发时改了这些模块就整页刷新，不做热更新。
// 原因：类的编号登记、存档的锁、画布和每帧循环都是整个页面做一次的事，一局的状态又放在类的静态字段里。
// 热更新会重新执行模块和最外层组件，再登记一次就报重复，启动失败。
// 样式表和别处的组件（.tsx）照常热更新。

import type { Plugin } from 'vite';

const RELOAD = /\/src\/(?:.*\.ts|ui\/App\.tsx|ui\/main\.tsx)$/;

/** file 是绝对路径。 */
export function needsFullReload(file: string): boolean {
  return RELOAD.test(file.replaceAll('\\', '/'));
}

export function fullReload(): Plugin {
  return {
    name: 'full-reload',
    hotUpdate({ file }) {
      if (!needsFullReload(file)) {
        return undefined;
      }
      this.environment.hot.send({ type: 'full-reload' });
      return [];
    },
  };
}
