// 把配上的译文写成 <代码>.ts 和 <代码>.sources.ts。已经存在的文件一个字不动。新写的。

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { LanguageCode } from '../../../src/shared/languages.ts';
import { textAt } from './load.ts';

export interface Line {
  readonly key: string;
  readonly text: string;
  readonly origin: unknown;
}

type Tree = Map<string, string | Tree>;

/** 把点分的键还原成嵌套对象。 */
function nest(lines: readonly Line[]): Tree {
  const root: Tree = new Map();
  for (const { key, text } of lines) {
    const parts = key.split('.');
    const last = parts.pop() ?? '';
    let node = root;
    for (const part of parts) {
      const next = node.get(part);
      const child: Tree = next instanceof Map ? next : new Map();
      node.set(part, child);
      node = child;
    }
    node.set(last, text);
  }
  return root;
}

function print(tree: Tree): string {
  const inner = [...tree].map(
    ([key, value]) =>
      `${JSON.stringify(key)}: ${value instanceof Map ? print(value) : JSON.stringify(value)},`,
  );
  return `{\n${inner.join('\n')}\n}`;
}

export function translationFile(
  code: LanguageCode,
  lines: readonly Line[],
  header: string,
): string {
  return `${header}

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default ${print(nest(lines))} satisfies Translation<typeof en, '${code}'>;
`;
}

export function sourcesFile(lines: readonly Line[], name: string): string {
  const inner = lines.map(
    ({ key, origin }) => `${JSON.stringify(key)}: ${JSON.stringify(origin)},`,
  );
  return `// 每条${name}出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
${inner.join('\n')}
} satisfies TranslationSources<typeof en>;
`;
}

export interface Draft {
  readonly root: string;
  /** 写到哪个目录下；等于 root 时直接写进 src。 */
  readonly out: string;
  readonly code: LanguageCode;
  readonly name: string;
  readonly header: string;
  /** out 是专放草稿的目录时覆盖上一次的草稿；写进项目时已经有的文件一个字不动。 */
  readonly overwrite?: boolean;
}

/** 写一个词条目录的两个文件。目标文件已经存在又不许覆盖时返回说明。 */
export function writeDraft(draft: Draft, dir: string, lines: readonly Line[]): string {
  const folder = join(draft.out, dir);
  const table = join(folder, `${draft.code}.ts`);
  const listed = join(folder, `${draft.code}.sources.ts`);
  const where = relative(draft.root, folder);
  if (draft.overwrite !== true && (existsSync(table) || existsSync(listed))) {
    return `${where}：已经有 ${draft.code} 的文件，没有改`;
  }
  mkdirSync(folder, { recursive: true });
  writeFileSync(table, translationFile(draft.code, lines, draft.header));
  writeFileSync(listed, sourcesFile(lines, draft.name));
  return `${where}：写了 ${lines.length} 条`;
}

/**
 * 写到 out 时能不能覆盖已经有的文件。只有专放草稿的目录可以；out 本身是一个项目的根目录
 * （不论是不是正在读的这一个，别的检出也算）时不可以，免得用只含缺键的草稿盖掉人工改过的译文。
 */
export function mayOverwrite(out: string): boolean {
  return !existsSync(join(out, 'src', 'shared', 'languages.ts'));
}

/** 目录里现在缺这个键。 */
export function lacks(table: unknown, key: string): boolean {
  return textAt(table, key) === undefined;
}
