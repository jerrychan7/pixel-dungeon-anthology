// 把一个 Java 文件拼成清单里的一条记录（LedgerJavaFile）：成员本身由 scripts/lib/refs/java-members.ts 从索引节点里抽出来，
// 这里再加上文件路径、行数和几种计数。
import type { IndexNode } from '../refs/index-reader.ts';
import { fileItemsOf } from '../refs/java-members.ts';
import { isTypeItem } from '../refs/kinds.ts';
import type { LedgerJavaFile } from './types.ts';
import { countLines } from './upstream.ts';

export interface JavaFileBuild {
  readonly record: LedgerJavaFile;
  /** 这个文件的全部问题：建条目时发现的，加上一个条目都解析不出来。 */
  readonly problems: readonly string[];
}

/**
 * 一个 Java 文件的清单记录。nodes 给 null 表示索引里没有这个文件。
 * content 是钉住提交里这个文件的内容，用来数行数、找类声明的结束行；给 null 时行数用索引记的，结束行记 null。
 * 一个条目都解析不出来时也算问题：这个文件的条目在清单里是缺的。
 */
export function javaFileOf(
  prefix: string,
  file: string,
  nodes: readonly IndexNode[] | null,
  content: string | null,
): JavaFileBuild {
  const built = fileItemsOf(prefix, nodes ?? [], content);
  const record: LedgerJavaFile = {
    file,
    lines: content === null ? built.lines : countLines(content),
    parsed: built.items.length > 0,
    types: built.items.filter(isTypeItem).length,
    methods: built.items.filter((item) => item.kind === 'method').length,
    fields: built.fields,
    constants: built.constants,
    enumMembers: built.enumMembers,
    anonymousClasses: built.anonymousClasses,
    anonymousMethods: built.anonymousMethods,
    items: built.items,
  };
  const problems = built.problems.map((problem) => `${file}：${problem}`);
  return {
    record,
    problems: record.parsed ? problems : [`解析不出任何条目：${file}`, ...problems],
  };
}
