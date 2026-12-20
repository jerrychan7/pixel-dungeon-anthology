// 互查要读的东西：docs/research/ 下指向各仓库 Java 文件的链接，和这些文件从索引现算的成员表。
// 读文档、开索引、读钉住提交里的文件内容都在这里；拿它们算结果在 crosscheck.ts。
// 一条链接指到了哪些成员用 scripts/lib/refs/coverage.ts 的 pointedIdsOf，和 pnpm run refs -- coverage 是同一份代码。
// 只对需要的文件算成员表：有已移植或已验证条目的文件，和被调研链接指到的文件；没有这种文件的仓库不开索引、不读 git。
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pointedIdsOf, researchLinks, type JavaTree } from '../refs/coverage.ts';
import { locateRepo } from '../refs/lock.ts';
import { repoRelOf } from '../refs/paths.ts';
import { openMemberSource, type MemberSource } from '../refs/repo-members.ts';
import { buildIndex } from '../refs/query.ts';
import {
  crossCheck,
  isDeclared,
  type CrossCheckFileInput,
  type CrossCheckRepoInput,
  type CrossCheckResult,
} from './crosscheck.ts';
import type { ItemCoverage, Ledger, LedgerRepo } from './types.ts';

/** 各仓库的调研链接：researchLinks 的结果，键是仓库键，再按 Java 文件分组，值是每条链接里 # 后面的原文。 */
type ResearchLinks = Map<string, Map<string, string[]>>;

/**
 * 要算成员表的文件，按仓库键分开：有已移植或已验证条目的文件，加上被调研链接指到的文件。
 * 链接指到、但不在清单里的 Java 文件（测试源码、生成物）不算：那里没有清单条目，查不出什么。
 */
export function filesToCheck(
  ledger: Ledger,
  items: readonly ItemCoverage[],
  links: ResearchLinks,
): Map<string, Set<string>> {
  const declared = new Set(items.filter((item) => isDeclared(item.status)).map((item) => item.id));
  const needed = new Map<string, Set<string>>();
  for (const repo of ledger.repos) {
    const listed = new Set(repo.java.map((file) => file.file));
    const files = new Set<string>();
    for (const file of repo.java)
      if (file.items.some((item) => declared.has(item.id))) files.add(file.file);
    for (const file of links.get(repo.repo)?.keys() ?? []) if (listed.has(file)) files.add(file);
    needed.set(repo.repo, files);
  }
  return needed;
}

/**
 * 读互查要的东西并算出结果。读不了时把原因记进结果的 errors，不抛出去：
 * status 照样把自己的汇总写完，退出码是 1，错误里写着是哪个仓库、缺什么、该怎么办。
 */
export async function crossCheckOf(
  repoRoot: string,
  ledger: Ledger,
  items: readonly ItemCoverage[],
): Promise<CrossCheckResult> {
  try {
    return crossCheck(ledger, items, await collectCrossCheckInput(repoRoot, ledger, items));
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    return {
      unpointed: [],
      errors: [
        `算不了互查：读不了调研文档或者索引：${reason}。先按 README「目录」一节准备 pd.ignore/ 下的仓库和索引。`,
      ],
    };
  }
}

/** 每个仓库备好的成员表和被指到的成员（CrossCheckRepoInput），按清单里的顺序。 */
export async function collectCrossCheckInput(
  repoRoot: string,
  ledger: Ledger,
  items: readonly ItemCoverage[],
): Promise<CrossCheckRepoInput[]> {
  const trees: readonly JavaTree[] = ledger.repos.map((repo) => ({
    repoKey: repo.repo,
    files: repo.java.map((file) => file.file),
  }));
  const links = researchLinks(buildIndex(repoRoot), trees);
  const needed = filesToCheck(ledger, items, links);
  const source = await openMemberSource();
  try {
    const inputs: CrossCheckRepoInput[] = [];
    for (const repo of ledger.repos)
      inputs.push(
        await inputOfRepo(
          repoRoot,
          repo,
          needed.get(repo.repo) ?? new Set<string>(),
          links.get(repo.repo) ?? new Map<string, string[]>(),
          source,
        ),
      );
    return inputs;
  } finally {
    source.close();
  }
}

async function inputOfRepo(
  repoRoot: string,
  repo: LedgerRepo,
  files: ReadonlySet<string>,
  fragments: ReadonlyMap<string, readonly string[]>,
  source: MemberSource,
): Promise<CrossCheckRepoInput> {
  const empty: CrossCheckRepoInput = { repo: repo.repo, unavailable: null, files: new Map() };
  // 没有要查的文件：这个仓库不开索引，也不读 git。
  if (files.size === 0) return empty;
  const location = locateRepo(repoRoot, repo.repo);
  const index = repoRelOf(repoRoot, location.indexRoot);
  if (!existsSync(location.repoPath))
    return {
      ...empty,
      unavailable: `算不了互查：${repo.repo} 的仓库目录 pd.ignore/${repo.repo} 不存在。先按 README「目录」一节把它 clone 到这个目录、切到 upstream.lock.json 记的提交，再建索引：cd ${index} && pnpm exec codegraph init --yes --local-only。`,
    };
  if (!existsSync(join(location.indexRoot, '.codegraph')))
    return {
      ...empty,
      unavailable: `算不了互查：${repo.repo} 用的索引 ${index}/.codegraph 不存在。先按 README「目录」一节建索引：cd ${index} && pnpm exec codegraph init --yes --local-only。`,
    };
  // 要查的文件全部一次读出内容：成员表里类型的类声明结束行要读文件内容才找得到，一个文件一次 git 太慢。
  const sorted = [...files].sort();
  const members = await source.repo(location, repo.commit, sorted, sorted);
  const tables = new Map<string, CrossCheckFileInput>();
  for (const file of sorted) {
    const table = members.membersOf(file);
    tables.set(file, {
      members: table,
      pointed: table === null ? new Set<string>() : pointedIdsOf(table, fragments.get(file) ?? []),
    });
  }
  if (members.unavailable === null) return { ...empty, files: tables };
  return {
    ...empty,
    files: tables,
    unavailable: `算不了互查：${repo.repo} 的成员表算不出来：${members.unavailable}。先按 README「目录」一节核对 pd.ignore/ 下的仓库和索引：仓库在 upstream.lock.json 记的提交上，索引按这个提交建（cd ${index} && pnpm exec codegraph init --yes --local-only）。`,
  };
}
