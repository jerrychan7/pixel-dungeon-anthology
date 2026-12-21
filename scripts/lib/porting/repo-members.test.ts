// 从索引现算的成员和移植清单（porting.ignore/ledger.json）逐个对账：两边算出来的必须一样。
// 两个生成物都不进版本库：索引（pd.ignore/original/.codegraph）或 ledger.json 哪个不在就跳过。
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { locateRepo } from '../refs/lock.ts';
import type { LedgerItem } from '../refs/members.ts';
import { openMemberSource } from '../refs/repo-members.ts';
import { isLedger } from './shape.ts';

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const HAS_INDEX = existsSync(join(repoRoot, 'pd.ignore', 'original', '.codegraph'));
const HAS_LEDGER = existsSync(join(repoRoot, 'porting.ignore', 'ledger.json'));

describe.skipIf(!HAS_INDEX || !HAS_LEDGER)(
  '和移植清单对账（索引或 porting.ignore/ledger.json 不存在时跳过）',
  () => {
    it('原版两个仓库每个文件的成员，新路径算出来的和 porting.ignore/ledger.json 里的逐个相同', async () => {
      const parsed: unknown = JSON.parse(
        readFileSync(join(repoRoot, 'porting.ignore', 'ledger.json'), 'utf8'),
      );
      if (!isLedger(parsed)) throw new Error('porting.ignore/ledger.json 的形状不对');
      const ledger = parsed;
      const source = await openMemberSource();
      try {
        expect(ledger.repos.map((repo) => repo.repo)).toEqual([
          'original/PD-classes',
          'original/pixel-dungeon',
        ]);
        for (const repo of ledger.repos) {
          const files = repo.java.map((entry) => entry.file);
          const members = await source.repo(
            locateRepo(repoRoot, repo.repo),
            repo.commit,
            files,
            files,
          );
          expect(members.unavailable).toBeNull();
          // 只数个数的那条路（memberCountOf）和把条目完整折出来的那条路，每个文件上都必须相等。
          for (const entry of repo.java)
            expect(members.memberCountOf(entry.file), `${repo.repo} ${entry.file} 的成员个数`).toBe(
              entry.items.length,
            );
          expect(members.total).toBe(repo.java.reduce((sum, entry) => sum + entry.items.length, 0));
          expect(members.files).toEqual(files);
          for (const entry of repo.java) {
            const table = members.membersOf(entry.file);
            expect(table, `${repo.repo} ${entry.file} 的成员表`).not.toBeNull();
            expect(strip(entry.file, table?.items ?? [])).toEqual(strip(entry.file, entry.items));
          }
        }
      } finally {
        source.close();
      }
    }, 60_000);
  },
);

/** 只留要核对的几个字段；file 只用在报错信息里。 */
function strip(file: string, items: readonly LedgerItem[]) {
  return items.map((item) => ({
    id: item.id,
    kind: item.kind,
    name: item.name,
    startLine: item.startLine,
    endLine: item.endLine,
    ...('declEndLine' in item ? { declEndLine: item.declEndLine } : {}),
  }));
}
