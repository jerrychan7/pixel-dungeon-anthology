// 互查要读的东西：docs/research/ 下指向各仓库 Java 文件的链接，和这些文件从索引现算的成员表（每个文件里有哪些成员，见 crosscheck.ts）。
// 读文档、开索引、读钉住提交里的文件内容都在这里；拿它们算结果在 crosscheck.ts。
// 一条链接指到了哪些成员用 scripts/lib/refs/coverage.ts 的 pointedIdsOf，和 pnpm run refs -- coverage 是同一份代码。
// 只对需要的文件算成员表：有已移植或已验证条目的文件，和被调研链接指到的文件；没有这种文件的仓库不开索引、不读 git。
import { existsSync } from 'node:fs';
import { pointedIdsOf, researchLinks, type JavaTree } from '../refs/coverage.ts';
import { errorText } from '../refs/errors.ts';
import { indexStateOf, noIndexSentence, rebuildIndexRemedy } from '../refs/index-problems.ts';
import { locateRepo, type RepoLocation } from '../refs/lock.ts';
import { openMemberSource, type MemberSource, type RepoMembers } from '../refs/repo-members.ts';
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
 * 读互查要的东西并算出结果。上游仓库和索引没准备好时（仓库目录不存在、索引不存在或打不开、钉住的提交读不到内容、
 * 索引不是按钉住的提交建的）不抛出去：原因记进结果的 errors，status 照样把自己的汇总写完，退出码是 1，
 * 错误里写着是哪个仓库、是什么原因、该怎么做，别的仓库照算。这些以外的地方出了错（工具自己的缺陷）原样抛出，
 * 由 scripts/porting.ts 打成「porting 出错：…」、退出码 2，不冒充成环境问题。
 */
export async function crossCheckOf(
  repoRoot: string,
  ledger: Ledger,
  items: readonly ItemCoverage[],
): Promise<CrossCheckResult> {
  return crossCheck(ledger, items, await collectCrossCheckInput(repoRoot, ledger, items));
}

/**
 * 每个仓库备好的成员表和被指到的成员（CrossCheckRepoInput），按清单里的顺序。
 * 读调研文档（buildIndex）读的是本仓库自己的文档和源码，和哪个上游仓库都没关系，读不了就原样抛出，不记成某一个仓库算不了互查。
 */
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
  const index = location.indexDir;
  // 这几句的做法和 pnpm run refs -- coverage 报同样情况时是同一句文字（docs/porting/README.md「统计覆盖率」），
  // 都取自 scripts/lib/refs/index-problems.ts。
  if (!existsSync(location.repoPath))
    return {
      ...empty,
      unavailable: `算不了互查：${repo.repo} 的仓库目录 pd.ignore/${repo.repo} 不存在。按 README「目录」一节准备它。`,
    };
  const state = indexStateOf(location.indexRoot);
  if (state === 'missing')
    return {
      ...empty,
      unavailable: `算不了互查：${repo.repo} 用的索引 ${index}/.codegraph 不存在。${rebuildIndexRemedy(index)}。`,
    };
  // .codegraph 目录在、里面没有建好的索引：原因是 index-problems.ts 里那句，不转述 codegraph 的「下没有 .codegraph 索引」。
  if (state === 'noDatabase')
    return {
      ...empty,
      unavailable: `算不了互查：${noIndexSentence(index)}。${rebuildIndexRemedy(index)}。`,
    };
  // 要查的文件全部一次读出内容：成员表里类型的类声明结束行要读文件内容才找得到，一个文件一次 git 太慢。
  const members = await readMembers(source, location, repo.commit, [...files].sort());
  if (typeof members === 'string') return { ...empty, unavailable: members };
  // 成员算不出来（索引打不开、读不到内容、索引不是按钉住的提交建的）：原因和做法都由 refs 给出（repo-members.ts），
  // 和 pnpm run refs -- coverage 用同一份文字。
  if (members.unavailable !== null)
    return { ...empty, unavailable: unavailableText(repo.repo, members) };
  const tables = new Map<string, CrossCheckFileInput>();
  for (const file of members.files) {
    const table = members.membersOf(file);
    tables.set(file, {
      members: table,
      pointed: table === null ? new Set<string>() : pointedIdsOf(table, fragments.get(file) ?? []),
    });
  }
  return { ...empty, files: tables };
}

/**
 * 一个仓库要查的文件的成员数据。打开索引、读钉住提交里的文件内容都在这一个 try 里：这些读操作出了错，
 * 记成这个仓库算不了互查，别的仓库照算。refs 自己已经把索引打不开、git 读不了这些情况接住并写进 unavailable，
 * 这里接的是它没接住的。返回值是字符串时就是那句「算不了互查：…」。
 */
async function readMembers(
  source: MemberSource,
  location: RepoLocation,
  commit: string,
  files: readonly string[],
): Promise<RepoMembers | string> {
  try {
    const members = await source.repo(location, commit, files, files);
    // 没预先读过的文件，membersOf 会再去读索引和钉住提交的内容：把要查的文件都问一遍，读操作就都留在这个 try 里，
    // unavailable 里记的原因（读内容、查索引、核对内容哈希时发现的）到这时也都记全了。
    for (const file of files) members.membersOf(file);
    return members;
  } catch (error) {
    return `算不了互查：${location.repoKey}：读索引或钉住提交时出错：${errorText(error)}。这不是准备仓库或索引能解决的问题：把这条错误原样记下来，反馈给维护这套脚本的人。`;
  }
}

/** 一个仓库算不了互查的那句话：仓库键、refs 给的原因、refs 按原因给的做法。原因的文字结尾带句号时去掉，不出现「.。」。 */
function unavailableText(repo: string, members: RepoMembers): string {
  const text = members.unavailable;
  const remedy = members.remedy === null ? '' : `${members.remedy}。`;
  return `算不了互查：${repo}：${errorText(text)}。${remedy}`;
}
