// 互查的纯逻辑：清单里状态是「已移植」或「已验证」的每个条目，都要被 docs/research/<变体>/ 下至少一条链接按调研规则指到。
// 怎样才算指到见 docs/conventions/references.md 的「调研文档怎样才算指到一个成员」，判断本身在 scripts/lib/refs（select.ts 的 research 规则）。
// 类型条目自己的状态是未开始、它的成员里却已经有已移植或已验证的条目时，这个类型条目也要查（docs/porting/README.md「统计覆盖率」）。
// 这里不读文件、不开索引：每个文件从索引现算的成员表（docs/porting/README.md「统计覆盖率」里定义）、每个成员有没有被指到
// 由 crosscheck-input.ts 备好（CrossCheckRepoInput），这里只拿它们和清单逐个字段比，再把结果拼成终端与 coverage.md 里那一段的文字。
import { isTypeItem } from '../refs/kinds.ts';
import { variantOf } from '../variants.ts';
import type { FileMembers } from '../refs/repo-members.ts';
import { itemLabel, itemTitle, lineRange } from './label.ts';
import type {
  ItemCoverage,
  ItemStatus,
  Ledger,
  LedgerItem,
  MethodItem,
  TypeItem,
} from './types.ts';

/** 终端与 coverage.md 里这一段的标题：状态已经是已移植或已验证、但没有被任何调研链接指到的条目。 */
export const UNPOINTED_TITLE = '已移植或已验证、但没有调研文档指到的条目';

/** 要互查的状态：声明已经接到了条目上。排除和未开始的条目不查。 */
export type DeclaredStatus = Extract<ItemStatus, '已移植' | '已验证'>;

/** 一个要被调研链接指到、但没有被指到的条目：已移植或已验证的条目，或者成员里已经有已移植或已验证条目的类型。 */
export interface UnpointedItem {
  /** upstream.lock.json 里的仓库键。 */
  readonly repo: string;
  /** 条目所在的 Java 文件，相对上游仓库的根。 */
  readonly file: string;
  /** 清单里的条目。 */
  readonly item: LedgerItem;
  /** 条目现在的状态：已移植、已验证，或者未开始（成员里已经有已移植或已验证条目的类型，见 checkedItemsOf）。 */
  readonly status: ItemStatus;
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
   * 这个仓库算不了互查的原因，已经写成完整的一句话：哪个仓库、缺什么、该怎么做。算得出来时是 null。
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
   * 互查时发现的问题：清单和索引对不上，或者算不了互查。每个是一句完整的话；status 把它们记进错误，
   * 所以退出码是 1。有问题时对应文件（或仓库）的条目不列进 unpointed。
   */
  readonly errors: readonly string[];
}

/**
 * 「清单和索引对不上」后面接的做法。对不上只有这一种原因：索引和钉住提交是不是同一份内容，crosscheck-input.ts
 * 算成员表时已经核对过，对不上就报「算不了互查」，走不到这里；所以剩下的只能是清单和现在的索引不是同一次算出来的。
 */
function generateCommand(repo: string): string {
  const variant = variantOf(repo);
  return `pnpm run porting generate${variant !== undefined && variant !== 'original' ? ` --variant ${variant}` : ''}`;
}

/** 状态是已移植或已验证：这样的条目要被调研文档指到。 */
export function isDeclared(status: ItemStatus): status is DeclaredStatus {
  return status === '已移植' || status === '已验证';
}

/**
 * 一个文件里要查有没有被指到的条目，按清单里的先后：状态是已移植或已验证的，加上成员里已经有已移植或已验证条目的类型。
 * 类型自己的状态是未开始、它的成员里却已经有已移植或已验证的条目时，这个类型也要查：类已经在移植，它的类声明同样要有调研文档；
 * 排除的类型不查。
 * 成员按条目的 owner 认：owner 是所属类型的名字链（点分形式），顶层类型的名字链就是它的名字。
 */
export function checkedItemsOf(
  items: readonly LedgerItem[],
  statuses: ReadonlyMap<string, ItemStatus>,
): LedgerItem[] {
  const declared = new Set(
    items.filter((item) => isDeclared(statuses.get(item.id) ?? '未开始')).map((item) => item.id),
  );
  // 有已移植或已验证条目的类型，按这些条目的 owner 记。
  const started = new Set<string>();
  for (const item of items)
    if (declared.has(item.id) && item.owner !== null) started.add(item.owner);
  return items.filter((item) => {
    if (declared.has(item.id)) return true;
    return (
      isTypeItem(item) &&
      statuses.get(item.id) === '未开始' &&
      started.has(item.owner === null ? item.name : `${item.owner}.${item.name}`)
    );
  });
}

/**
 * 互查。items 是每个清单条目现在的状态（computeCoverage 的结果），inputs 是每个仓库备好的成员表。
 * 每个文件先核对清单里的条目和索引里的成员表是不是一样的：条目的每个字段（id、种类、名字、所属类型、行号段、
 * 类型的类声明结束行和各种计数、方法的签名等）逐个比，个数也要相同。对不上时记一条问题，这个文件的条目不判断有没有被指到，
 * 因为清单里的行号已经不可信。算不了互查的仓库同样只记问题，不列条目。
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
      errors.push(`算不了互查：${repo.repo} 没有从索引算出要查的文件里的类、字段、方法。`);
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
        `算不了互查：${repo} 的 ${file} 有 ${declared.length} 个已移植或已验证的条目，但没有从索引算出这个文件里的类、字段、方法。`,
      );
    return;
  }
  const problem = problemOf(repo, file, ledgerItems, table.members);
  if (problem !== null) {
    errors.push(problem);
    return;
  }
  for (const item of checkedItemsOf(ledgerItems, statuses)) {
    if (table.pointed.has(item.id)) continue;
    const status = statuses.get(item.id);
    // checkedItemsOf 只挑状态是已移植、已验证或未开始的条目，状态一定有。
    if (status === undefined) continue;
    unpointed.push({ repo, file, item, status });
  }
}

/**
 * 一个文件的问题：清单里的条目和成员表对不上时报「清单和索引对不上」，类型有一边读不到类声明结束行时报「算不了互查」；
 * 都没有时是 null。
 */
function problemOf(
  repo: string,
  file: string,
  ledgerItems: readonly LedgerItem[],
  members: FileMembers | null,
): string | null {
  const regenerate = `清单比索引旧，或者不是用这个索引生成的，先跑 ${generateCommand(repo)}。`;
  if (members === null)
    return `清单和索引对不上：${repo} 的 ${file} 在清单里有 ${ledgerItems.length} 个条目，索引里没有这个文件。${regenerate}`;
  if (members.items.length !== ledgerItems.length)
    return `清单和索引对不上：${repo} 的 ${file} 在清单里有 ${ledgerItems.length} 个条目，索引里有 ${members.items.length} 个。${regenerate}`;
  for (const [index, item] of ledgerItems.entries()) {
    const member = members.items[index];
    // 个数上面比过，这里一定有。
    if (member === undefined) continue;
    const difference = differenceOf(item, member);
    if (difference !== null)
      return `清单和索引对不上：${repo} 的 ${file} 第 ${index + 1} 个条目（${itemLabel(item)}）${difference}。${regenerate}`;
  }
  return unreadableDeclEnd(repo, file, ledgerItems, members.items);
}

/**
 * 类型有一边没有类声明结束行（是 null）时的那句话；每个类型两边都有行号时是 null。
 * 索引这边没有：算成员表时读不到钉住提交里的文件内容（或者从起始行起找不到类体的左花括号），判断不了调研链接有没有盖住类声明。
 * 清单这边没有：生成清单时同样算不出这一行，没法核对清单和索引是不是同一次算出来的；现在索引算得出来，说明内容读得到了，重新生成清单就有。
 * 两边都有行号而不同的情况在 differenceOf 里，按对不上报。
 */
function unreadableDeclEnd(
  repo: string,
  file: string,
  ledgerItems: readonly LedgerItem[],
  members: readonly LedgerItem[],
): string | null {
  for (const [index, item] of ledgerItems.entries()) {
    const member = members[index];
    if (!isTypeItem(item) || member === undefined || !isTypeItem(member)) continue;
    if (item.declEndLine !== null && member.declEndLine !== null) continue;
    if (member.declEndLine === null) {
      const ledgerSide =
        item.declEndLine === null ? '，清单里也没有' : `，清单里是第 ${item.declEndLine} 行`;
      return `算不了互查：${repo} 的 ${file} 里类型 ${item.name} 读不到类声明结束的那一行，索引里没有${ledgerSide}，判断不了调研链接有没有指到它的类声明。pd.ignore/${repo} 要在 upstream.lock.json 记的提交上，再按 DEV.md「目录」一节重建索引。`;
    }
    return `算不了互查：${repo} 的 ${file} 里类型 ${item.name} 的类声明结束的那一行清单里没有记（索引里是第 ${member.declEndLine} 行），没法核对清单和索引是不是同一次算出来的。先跑 ${generateCommand(repo)}。`;
  }
  return null;
}

/** 清单里的条目和索引里的成员在哪一项上不一样；完全一样时是 null。类声明结束行有一边是 null 时不在这里报，见 unreadableDeclEnd。 */
function differenceOf(item: LedgerItem, member: LedgerItem): string | null {
  const common =
    fieldDifference('条目 id 不同', item.id, member.id) ??
    fieldDifference('种类不同', item.kind, member.kind) ??
    fieldDifference('名字不同', item.name, member.name) ??
    fieldDifference('所属类型不同', item.owner, member.owner);
  if (common !== null) return common;
  if (item.startLine !== member.startLine || item.endLine !== member.endLine)
    return `行号段不同：清单里是 ${lineRange(item.startLine, item.endLine)}，索引里是 ${lineRange(member.startLine, member.endLine)}`;
  // 种类上面比过，到这里两边一样：要么都是类型，要么都是方法，要么都是属性（属性没有别的字段）。
  if (isTypeItem(item) && isTypeItem(member)) return typeDifference(item, member);
  if (isMethodItem(item) && isMethodItem(member)) return methodDifference(item, member);
  return null;
}

/** 类型条目自己的字段。两边都有类声明结束行才比；一边是 null 的情况由 unreadableDeclEnd 报。 */
function typeDifference(item: TypeItem, member: TypeItem): string | null {
  if (item.declEndLine !== null && member.declEndLine !== null)
    if (item.declEndLine !== member.declEndLine)
      return `类声明结束行不同：清单里是第 ${item.declEndLine} 行，索引里是第 ${member.declEndLine} 行`;
  return (
    fieldDifference('字段数不同', item.fields, member.fields) ??
    fieldDifference('常量数不同', item.constants, member.constants) ??
    fieldDifference('枚举常量数不同', item.enumMembers, member.enumMembers) ??
    fieldDifference('匿名类及方法的个数不同', item.anonymous, member.anonymous)
  );
}

/** 方法条目自己的字段。 */
function methodDifference(item: MethodItem, member: MethodItem): string | null {
  return (
    fieldDifference('是不是构造器不同', item.constructor, member.constructor) ??
    fieldDifference('签名不同', item.signature, member.signature) ??
    fieldDifference('有没有方法体不同', item.hasBody, member.hasBody) ??
    fieldDifference('匿名类及方法的个数不同', item.anonymous, member.anonymous)
  );
}

function isMethodItem(item: LedgerItem): item is MethodItem {
  return item.kind === 'method';
}

type FieldValue = string | number | boolean | null;

/** 一个字段两边不一样时的那半句，difference 是「签名不同」这样带「不同」的半句；一样时是 null。 */
function fieldDifference(difference: string, left: FieldValue, right: FieldValue): string | null {
  return left === right
    ? null
    : `${difference}：清单里是 ${fieldText(left)}，索引里是 ${fieldText(right)}`;
}

/** 字段值在句子里的写法：字符串（id、名字、签名这些）放进反引号，null 照写，数字和布尔照 JavaScript 的写法。 */
function fieldText(value: FieldValue): string {
  return typeof value === 'string' ? `\`${value}\`` : String(value);
}

/** 互查的那一段在终端上的一个条目：仓库键、文件、条目的种类和名字、行段、状态。 */
export function unpointedLine(entry: UnpointedItem): string {
  // itemTitle 里方法带「方法」二字，别的前面已经带了种类（类、接口、枚举、字段、常量、枚举常量）；构造器自己写「构造器」。
  return [entry.repo, entry.file, itemTitle(entry.item), entry.status].join('  ');
}

/** 最后一句：一共多少个条目没有被指到，互查通过还是不通过。有问题时互查没有算完，指向上面的错误。 */
function verdictOf(result: CrossCheckResult): string {
  const total = `共 ${result.unpointed.length} 个条目没有被调研文档指到`;
  if (result.errors.length > 0)
    return `${total}；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。`;
  return result.unpointed.length === 0 ? `${total}，互查通过。` : `${total}，互查不通过。`;
}

/**
 * status 在现有汇总后面加的那一段：标题一行，每个条目一行，最后一句是总数和互查通不通过。
 * 有对不上或算不了互查的问题时只有标题和最后一句（docs/porting/README.md「统计覆盖率」）：这时能列的只是查过的文件里的条目，
 * 列出来会像是都查过了；标题和最后一句里的个数照写查过的文件里数出来的个数。
 */
export function crossCheckLines(result: CrossCheckResult): string[] {
  return [
    `${UNPOINTED_TITLE}：${result.unpointed.length} 个`,
    ...(result.errors.length === 0
      ? result.unpointed.map((entry) => `  ${unpointedLine(entry)}`)
      : []),
    verdictOf(result),
  ];
}

/** coverage.md 末尾的那一节，内容和终端上那一段相同：标题、最后一句、条目列表；有问题时同样只有标题和最后一句。 */
export function crossCheckMdLines(result: CrossCheckResult): string[] {
  return [
    `## ${UNPOINTED_TITLE}`,
    '',
    verdictOf(result),
    ...(result.errors.length > 0 || result.unpointed.length === 0
      ? []
      : ['', ...result.unpointed.map((entry) => `- ${unpointedLine(entry)}`)]),
  ];
}
