// 只给测试用：从 pd.ignore/ 下的原版仓库读出常量表，和移植后的表对照。只有测试 import 它，所以不进产物。

import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const upstream = join(import.meta.dirname, '../../pd.ignore/original/pixel-dungeon');

// 没有准备上游仓库的机器上是假，这时跳过对照。
export const hasUpstream = existsSync(upstream);

// path 从 com.watabou.pixeldungeon 这个包的目录算起，例如 sprites/ItemSpriteSheet.java。
export function readJava(path: string): string {
  return readFileSync(join(upstream, 'src/com/watabou/pixeldungeon', path), 'utf8');
}

// 原版 assets 目录里的文件名。以点开头的是操作系统留下的文件，不算。
export function upstreamAssets(): string[] {
  return readdirSync(join(upstream, 'assets')).filter((file) => !file.startsWith('.'));
}

// 按声明顺序列出 [名字, 值]，只认值是一个字符串或者一个整数的常量。
export function javaConstants(java: string): [string, string | number][] {
  const pattern = /public static final (?:String|int) (\w+)\s*=\s*(?:"([^"]*)"|(\d+));/g;
  return [...java.matchAll(pattern)].map(([, name = '', text, digits]) => [
    name,
    text ?? Number(digits),
  ]);
}

// 源码里一共声明了几个常量。和 javaConstants 的个数对一遍，防止漏掉写法不同的行。
export function countConstants(java: string): number {
  return java.split('public static final').length - 1;
}

export function sha256(table: readonly (readonly [string, unknown])[]): string {
  return createHash('sha256').update(JSON.stringify(table)).digest('hex');
}
