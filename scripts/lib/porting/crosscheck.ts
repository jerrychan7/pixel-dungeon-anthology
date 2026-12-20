// 互查的纯逻辑：清单里状态是「已移植」或「已验证」的每个条目，都要被 docs/research/ 下至少一条链接按调研规则指到。
// 怎样才算指到见 docs/conventions/references.md 的「调研文档怎样才算指到一个成员」，判断本身在 scripts/lib/refs（select.ts 的 research 规则）。
// 这里不读文件、不开索引：每个仓库的成员表、每个成员有没有被指到由 crosscheck-input.ts 备好（CrossCheckRepoInput），
// 这里只拿它们和清单比，再把结果拼成终端与 coverage.md 里那一段的文字。
import { isTypeItem } from '../refs/kinds.ts';
import type { FileMembers } from '../refs/repo-members.ts';
import { itemLabel, lineRange } from './report.ts';
import type { ItemCoverage, ItemStatus, Ledger, LedgerItem } from './types.ts';

/** 终端与 coverage.md 里这一段的标题：状态已经是已移植或已验证、但没有被任何调研链接指到的条目。 */
export const UNPOINTED_TITLE = '已移植或已验证、但没有调研文档指到的条目';

/** 要互查的状态：声明已经接到了条目上。排除和未开始的条目不查。 */
export type DeclaredStatus = Extract<ItemStatus, '已移植' | '已验证'>;

/** 一个已移植或已验证、但没有被任何调研链接指到的条目。 */
export interface UnpointedItem {
  /** upstream.lock.json 里的仓库键。 */
  readonly repo: string;
  /** 条目所在的 Java 文件，相对上游仓库的根。 */
  readonly file: string;
  /** 清单里的条目。 */
  readonly item: LedgerItem;
  /** 条目现在的状态：已移植或已验证。 */
  readonly status: DeclaredStatus;
}

/** 互查要的一个文件：它的成员表，和指向它的调研链接指到了哪些成员。 */
export interface CrossCheckFileInput {
  /** 从索引现算的成员表；文件不在索引里时是 null。 */
  readonly members: FileMembers | null;
  /** 指向这个文件的调研链接按调研规则指到的成员 id。 */
  readonly pointed: ReadonlySet<string>;
}

/** 互查要的一个仓库。 */
export interface CrossCheckRepoInput {
  /** upstream.lock.json 里的仓库键。 */
  readonly repo: string;
  /**
   * 成员表算不出来的原因，已经写成完整的一句话：哪个仓库、缺什么、按 README「目录」一节该怎么办。算得出来时是 null。
   */
  readonly unavailable: string | null;
  /** 算过成员表的文件，键是文件路径（相对仓库根）。只有需要的文件在这里，见 crosscheck-input.ts。 */
  readonly files: ReadonlyMap<string, CrossCheckFileInput>;
}

/** 互查的结果。 */
export interface CrossCheckResult {
  /** 已移植或已验证、但没有被调研文档指到的条目，按清单里的先后排。 */
  readonly unpointed: readonly UnpointedItem[];
  /**
   * 互查时发现的问题：清单和索引对不上，或者成员表算不出来。每个是一句完整的话；status 把它们记进错误，
   * 所以退出码是 1。有问题时对应文件的条目不列进 unpointed。
   */
  readonly errors: readonly string[];
}

/** 状态是已移植或已验证：这样的条目要被调研文档指到。 */
export function isDeclared(status: ItemStatus): status is DeclaredStatus {
  return status === '已移植' || status === '已验证';
}

/**
 * 互查。items 是每个清单条目现在的状态（computeCoverage 的结果），inputs 是每个仓库备好的成员表。
 * 有已移植或已验证条目的文件先核对清单里的条目和索引里的成员表是不是同一批：id、种类、起始行、结束行，
 * 类型还有类声明结束的那一行，个数也要相同。对不上时记一条问题，这个文件的条目不判断有没有被指到，
 * 因为这时清单和索引必有一个过期了，判断结果不可信。成员表算不出来的仓库同样只记问题，不列条目。
 */
export function crossCheck(
  ledger: Ledger,
  items: readonly ItemCoverage[],
  inputs: readonly CrossCheckRepoInput[],
): CrossCheckResult {
  const statuses = new Map(items.map((item) => [item.id, item.status]));
  const byRepo = new Map(inputs.map((input) => [input.repo, input]));
  const unpointed: UnpointedItem[] = [];
  const errors: string[] = [];
  for (const repo of ledger.repos) {
    const input = byRepo.get(repo.repo);
    // 没有备好成员表的仓库不列条目：列出来的会缺一部分，看起来像是都查过了。
    if (input === undefined) {
      errors.push(`算不了互查：${repo.repo} 没有算成员表。`);
      continue;
    }
    if (input.unavailable !== null) {
      errors.push(input.unavailable);
      continue;
    }
    const check: Checking = { repo: repo.repo, statuses, files: input.files, unpointed, errors };
    for (const file of repo.java) crossCheckFile(check, file.file, file.items);
  }
  return { unpointed, errors };
}

/** 互查一个仓库时要用的东西：仓库键、清单里每个条目的状态、备好的成员表，以及往里记的结果。 */
interface Checking {
  readonly repo: string;
  readonly statuses: ReadonlyMap<string, ItemStatus>;
  readonly files: ReadonlyMap<string, CrossCheckFileInput>;
  readonly unpointed: UnpointedItem[];
  readonly errors: string[];
}

/** 一个文件：核对清单和成员表，再把已移植或已验证、没有被指到的条目记下来。 */
function crossCheckFile(check: Checking, file: string, ledgerItems: readonly LedgerItem[]): void {
  const { repo, statuses, unpointed, errors } = check;
  const table = check.files.get(file);
  if (table === undefined) {
    // 没有备成员表的文件本来不该有要查的条目；有就是漏算了，不能悄悄放过。
    const declared = ledgerItems.filter((item) => isDeclared(statuses.get(item.id) ?? '未开始'));
    if (declared.length > 0)
      errors.push(
        `算不了互查：${repo} 的 ${file} 有 ${declared.length} 个已移植或已验证的条目，但没有算它的成员表。`,
      );
    return;
  }
  const problem = problemOf(repo, file, ledgerItems, table.members);
  if (problem !== null) {
    errors.push(problem);
    return;
  }
  for (const item of ledgerItems) {
    const status = statuses.get(item.id);
    if (status === undefined || !isDeclared(status) || table.pointed.has(item.id)) continue;
    unpointed.push({ repo, file, item, status });
  }
}

/** 清单里的条目和成员表对不上，或者成员表里读不到类声明结束行时的问题；都对得上时是 null。 */
function problemOf(
  repo: string,
  file: string,
  ledgerItems: readonly LedgerItem[],
  members: FileMembers | null,
): string | null {
  if (members === null)
    return `清单和索引对不上：${repo} 的 ${file} 在清单里有 ${ledgerItems.length} 个条目，索引里没有这个文件。先跑 pnpm run porting generate。`;
  if (members.items.length !== ledgerItems.length)
    return `清单和索引对不上：${repo} 的 ${file} 在清单里有 ${ledgerItems.length} 个条目，索引里有 ${members.items.length} 个。先跑 pnpm run porting generate。`;
  for (const [index, item] of ledgerItems.entries()) {
    const difference = differenceOf(item, members.items[index]);
    if (difference !== null)
      return `清单和索引对不上：${repo} 的 ${file} 第 ${index + 1} 个条目（${itemLabel(item)}）${difference}。先跑 pnpm run porting generate。`;
  }
  const unreadable = members.items.find(
    (member) => isTypeItem(member) && member.declEndLine === null,
  );
  // 类声明结束的那一行要读钉住提交里的文件内容才找得到；读不到时判断不了链接有没有盖住类声明。
  return unreadable === undefined
    ? null
    : `算不了互查：${repo} 的 ${file} 里类型 ${unreadable.name} 读不到类声明结束的那一行，判断不了调研链接有没有指到它。pd.ignore/${repo} 要在 upstream.lock.json 记的提交上，再按 README「目录」一节重建索引。`;
}

/** 清单里的条目和索引里的成员在哪一项上不一样；完全一样时是 null。 */
function differenceOf(item: LedgerItem, member: LedgerItem | undefined): string | null {
  if (member === undefined) return '索引里没有这一项';
  if (item.id !== member.id) return `条目 id 不同：清单里是 ${item.id}，索引里是 ${member.id}`;
  if (item.kind !== member.kind) return `种类不同：清单里是 ${item.kind}，索引里是 ${member.kind}`;
  if (item.startLine !== member.startLine || item.endLine !== member.endLine)
    return `行号段不同：清单里是 ${lineRange(item.startLine, item.endLine)}，索引里是 ${lineRange(member.startLine, member.endLine)}`;
  // 种类相同时两边要么都是类型，要么都不是。
  if (isTypeItem(item) && isTypeItem(member) && item.declEndLine !== member.declEndLine)
    return `类声明结束行不同：清单里是${declEndText(item.declEndLine)}，索引里是${declEndText(member.declEndLine)}`;
  return null;
}

function declEndText(line: number | null): string {
  return line === null ? ' null' : `第 ${line} 行`;
}

/** 互查的那一段在终端上的一个条目：仓库键、文件、条目的种类和名字、行段、状态。 */
export function unpointedLine(entry: UnpointedItem): string {
  // itemLabel 里方法和构造器不带「方法」二字，别的前面已经带了种类（类、接口、枚举、字段、常量、枚举常量）。
  const label =
    entry.item.kind === 'method' && !entry.item.constructor
      ? `方法 ${itemLabel(entry.item)}`
      : itemLabel(entry.item);
  return [entry.repo, entry.file, label, entry.status].join('  ');
}

/** 最后一句：一共多少个条目没有被指到，互查通过还是不通过。有问题时互查没有算完，指向上面的错误。 */
function verdictOf(result: CrossCheckResult): string {
  const total = `共 ${result.unpointed.length} 个条目没有被调研文档指到`;
  if (result.errors.length > 0)
    return `${total}；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。`;
  return result.unpointed.length === 0 ? `${total}，互查通过。` : `${total}，互查不通过。`;
}

/** status 在现有汇总后面加的那一段：标题一行，每个条目一行，最后一句是总数和互查通不通过。 */
export function crossCheckLines(result: CrossCheckResult): string[] {
  return [
    `${UNPOINTED_TITLE}：${result.unpointed.length} 个`,
    ...result.unpointed.map((entry) => `  ${unpointedLine(entry)}`),
    verdictOf(result),
  ];
}

/** coverage.md 末尾的那一节，内容和终端上那一段相同：标题、最后一句、条目列表。 */
export function crossCheckMdLines(result: CrossCheckResult): string[] {
  return [
    `## ${UNPOINTED_TITLE}`,
    '',
    verdictOf(result),
    ...(result.unpointed.length === 0
      ? []
      : ['', ...result.unpointed.map((entry) => `- ${unpointedLine(entry)}`)]),
  ];
}
