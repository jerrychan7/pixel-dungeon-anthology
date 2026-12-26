// 原版沿用旧目录。范围只限制本次计算，不另存清单或进度。
import { matchesScope, parseSelection, VARIANT_IDS, type VariantId } from '../variants.ts';
import type { Ledger } from './types.ts';

export type Game = Exclude<VariantId, 'gdx'>;
export const GAMES = VARIANT_IDS.filter((id) => id !== 'gdx');

export function portingSelection(args: readonly string[]) {
  const { variant = 'original', all, scope, rest } = parseSelection(args);
  if (variant === 'gdx') throw new Error('gdx 只供参考，不统计移植进度。');
  return { games: all ? GAMES : [variant], all, scope, rest };
}

export function variantFlag(game: Game): string {
  return game === 'original' ? '' : ` --variant ${game}`;
}

export function scopedLedger(ledger: Ledger, scope?: string): Ledger {
  if (scope === undefined) return ledger;
  const repos = ledger.repos.flatMap((repo) => {
    const java = repo.java.filter(({ file }) => matchesScope(repo.repo, file, scope));
    if (java.length === 0) return [];
    return [
      { ...repo, java, files: java.length, resources: [], byExtension: { java: java.length } },
    ];
  });
  return { repos };
}

export function noFiles(scope?: string): string {
  return scope === undefined ? '清单里没有 Java 文件。' : `--scope ${scope} 没有匹配的 Java 文件。`;
}
