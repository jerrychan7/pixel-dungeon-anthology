// 各分类交出的共用数据里，编号和词条的键要存在。

import { ANCHORS, SAME_AS } from './anchors';
import type { Draft } from './draft-format';
import type { CategoryName, EntryId, SharedData, TextRef } from './types';

export function sharedProblems(
  shared: Partial<SharedData>,
  drafts: ReadonlyMap<CategoryName, Draft>,
): string[] {
  const problems: string[] = [];
  const entry = (where: string, id: EntryId): void => {
    if (ANCHORS[SAME_AS[id] ?? id] === undefined) {
      problems.push(`${where}：没有编号是 ${id} 的条目`);
    }
  };
  const text = (where: string, ref: TextRef | null): void => {
    if (ref === null) {
      return;
    }
    if (drafts.get(ref.draft)?.[ref.key] === undefined) {
      problems.push(`${where}：${ref.draft} 的词条里没有 ${ref.key}`);
    }
    for (const value of Object.values(ref.params ?? {})) {
      if (typeof value === 'object' && 'entry' in value) {
        entry(where, value.entry);
      }
    }
  };
  for (const drop of shared.drops ?? []) {
    entry('drops', drop.source);
    entry('drops', drop.item);
    text('drops', drop.condition);
  }
  for (const found of shared.found ?? []) {
    entry('found', found.item);
  }
  for (const source of shared.buffSources ?? []) {
    entry('buffSources', source.buff);
    if (ANCHORS[source.buff]?.[0] !== 'effects') {
      problems.push(`buffSources：${source.buff} 不是状态页上的条目`);
    }
    if (typeof source.from === 'string') {
      entry('buffSources', source.from);
    } else {
      text('buffSources', source.from);
    }
    text('buffSources', source.condition);
  }
  return problems;
}
