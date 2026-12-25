// 这款游戏叫什么、移植自原版的哪个版本。标题页和关于页显示用。新写的。
// 合集里的每款游戏各有自己的一份。本项目自己的版本号取自发布的标签，见 scripts/lib/project-version.ts，不写在这里。

// 移植自哪一版只记在 upstream.lock.json 的 ported 里，这里直接读它，不另写一份。
// 同一条里的 version 和 commit 说的是钉住的源码：官方没有公开 1.9.2a 的源码，钉住的仍是 1.9.1。
import lock from '../../upstream.lock.json';

export const GAME_INFO = {
  /** 这款游戏的编号：浏览器里存东西的名字带着它。定下以后不改，改了读不到以前的存档。 */
  id: 'original',
  name: 'Pixel Dungeon',
  /** 标题页角上版本号旁边写的简称。 */
  shortName: 'PD',
  originalVersion: lock['original/pixel-dungeon'].ported,
} as const;
