// 这款游戏叫什么、移植自原版的哪个版本。标题页和关于页显示用。新写的。
// 合集里的每款游戏各有自己的一份。本项目自己的版本号是 package.json 的 version，不写在这里。

// 原版的版本号只记在 upstream.lock.json 里，这里直接读它，不另写一份。
import lock from '../../upstream.lock.json';

export const GAME_INFO = {
  name: 'Pixel Dungeon',
  /** 标题页角上版本号旁边写的简称。 */
  shortName: 'PD',
  originalVersion: lock['original/pixel-dungeon'].version,
} as const;
