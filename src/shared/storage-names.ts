// 本项目在浏览器里存东西用的名字。github.io 上同一个域名下的所有项目共用 localStorage、IndexedDB 和锁，
// 和路径无关，所以每个名字都以本项目开头。一款游戏自己的名字里还带它的编号。新写的。

const PROJECT = 'pixel-dungeon-anthology';

/** 全站共用的 localStorage 键。 */
export function siteKey(key: string): string {
  return `${PROJECT}:${key}`;
}

/** 一款游戏自己的 localStorage 键。 */
export function gameKey(game: string, key: string): string {
  return `${PROJECT}:${game}:${key}`;
}

/** 一款游戏的存档数据库。 */
export function saveDatabaseName(game: string): string {
  return `${PROJECT}:${game}`;
}

/** 一款游戏的存档独占锁。 */
export function saveLockName(game: string): string {
  return `${PROJECT}:${game}:saves`;
}
