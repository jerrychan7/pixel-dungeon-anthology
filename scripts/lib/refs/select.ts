// 从一个 Java 文件的成员表里，选出链接片段指到的成员。片段是 `#` 后面的原文，逗号分开的若干项；各项分别选，最后取并集。
// 两套规则，各对应一份文档里的一节：
// - research：调研文档里的链接怎样才算指到一个成员，见 docs/conventions/references.md 的「调研文档怎样才算指到一个成员」。
//   链接要整个落在一个方法里面，或者整个盖住一个类声明、字段、常量、枚举常量，才算指到；横跨几个方法、比方法大的都不算。
// - declaration：源文件和测试文件开头的「对应」「覆盖：」声明，见 docs/porting/README.md 的「声明怎么写」。比调研的宽：
//   行号段整个落在某个条目里面时算这个条目，被整个盖住的条目就算同时盖住了别的条目的一部分也照样算。
// 这里只管选出成员、记下问题，不拼报错的话，报不报、怎么报由调用方决定。
import { lineItem, splitItems, symbolItem } from './items.ts';
import { isTypeKind } from './kinds.ts';

/** 一段行号：起始行与结束行，都从 1 起。 */
export type LineSpan = readonly [number, number];

/** 选成员时要看的字段，清单里的条目都有。 */
export interface MemberLike {
  readonly id: string;
  readonly kind: string;
  readonly name: string;
  readonly startLine: number;
  readonly endLine: number;
  /** 只有类型有：类声明到左花括号那一行为止的结束行；读不到文件内容时是 null。 */
  readonly declEndLine?: number | null;
}

/** 一个 Java 文件的成员表。 */
export interface MemberTable<M extends MemberLike> {
  /** 文件里的成员，按起始行排序。 */
  readonly members: readonly M[];
  /**
   * 匿名类里的方法和构造器的行段。它们不是成员，但调研规则把它们和成员里的方法一样看待：
   * 链接伸进它们时不算指到任何成员。省略时当作没有。
   */
  readonly anonymousMethods?: readonly LineSpan[];
}

export type SelectionRule = 'research' | 'declaration';

/** 这一项遇到的问题。算不算错由调用方定：调研覆盖一律不报，声明把每一种都报出来。 */
export type SelectionProblem<M> =
  // 行号段的起小于 1，或者起大于止。
  | { readonly kind: 'invalidRange'; readonly range: LineSpan }
  // 片段里有空项，例如连续两个逗号。
  | { readonly kind: 'emptyItem' }
  // 既不是行号段，也不是名字或带行号段的名字。
  | { readonly kind: 'malformedItem'; readonly item: string }
  // 找不到这个名字的成员。raw 是原文；range 是名字后面带的行号段，没带时是 null；
  // methodsOnly 为 true 表示是在「含 a()、b()」的写法里找，只找方法和构造器。
  | {
      readonly kind: 'nameNotFound';
      readonly raw: string;
      readonly range: LineSpan | null;
      readonly methodsOnly: boolean;
    }
  // 行号段和这个成员交叉，谁也没把谁整个盖住。同一项里还有别的成员被整个盖住时 selectedOthers 是 true。
  | {
      readonly kind: 'partlyCovered';
      readonly member: M;
      readonly range: LineSpan;
      readonly selectedOthers: boolean;
    }
  // 行号段里没有任何成员，也不在任何一个成员里面。只有声明规则会记这一种。
  | { readonly kind: 'noMember'; readonly range: LineSpan };

export interface FragmentSelection<M> {
  /** 选中的成员，按第一次被选到的先后排；同一个成员只出现一次。 */
  readonly selected: readonly M[];
  readonly problems: readonly SelectionProblem<M>[];
}

export interface SelectOptions {
  /** 只选方法和构造器：文件头声明里「含 a()、b()」的写法，同名的类型、字段、常量、枚举常量不算。 */
  readonly methodsOnly?: boolean;
}

/**
 * 按片段原文选。fragment 是 `#` 后面的部分。空片段什么都不选，也不记问题；
 * 不带片段的链接指整个文件，那不在选成员的范围里，由调用方自己处理。
 */
export function selectFragment<M extends MemberLike>(
  table: MemberTable<M>,
  fragment: string,
  rule: SelectionRule,
): FragmentSelection<M> {
  return selectItems(table, splitItems(fragment), rule);
}

/** 片段已经按逗号拆开时用这个：items 是拆开的各项，URL 编码已经解开。 */
export function selectItems<M extends MemberLike>(
  table: MemberTable<M>,
  items: readonly string[],
  rule: SelectionRule,
  options: SelectOptions = {},
): FragmentSelection<M> {
  const picked = new Set<M>();
  const problems: SelectionProblem<M>[] = [];
  for (const item of items) {
    const one = selectItem(table, item, rule, options);
    for (const member of one.selected) picked.add(member);
    problems.push(...one.problems);
  }
  return { selected: [...picked], problems };
}

/** 片段里的一项：行号段、名字、带行号段的名字、空项，或者写法不对的项。 */
function selectItem<M extends MemberLike>(
  table: MemberTable<M>,
  item: string,
  rule: SelectionRule,
  options: SelectOptions,
): FragmentSelection<M> {
  if (item.length === 0) return { selected: [], problems: [{ kind: 'emptyItem' }] };
  const range = lineItem(item);
  if (range !== null) return selectLineRange(table, range, rule);
  const symbol = symbolItem(item);
  if (symbol === null) return { selected: [], problems: [{ kind: 'malformedItem', item }] };
  return selectName(table, symbol.name, symbol.range, rule, options);
}

/**
 * 只写名字：选中这个名字的全部成员，类型、方法（重载都算）、字段、常量、枚举常量都算。
 * 名字后面带一对空括号的写法（`ready()`）只在声明规则下当作这个名字：文件头「含 a()、b()」就是这样写的。
 * 调研规则下名字要和成员的名字一字不差，带括号的一个都找不到，记 nameNotFound。
 * options.methodsOnly 时只选方法和构造器。
 * raw 是原文，报错时原样用；range 是名字后面带的行号段，没带时是 null。
 */
export function selectName<M extends MemberLike>(
  table: MemberTable<M>,
  raw: string,
  range: LineSpan | null,
  rule: SelectionRule,
  options: SelectOptions = {},
): FragmentSelection<M> {
  // 名字带行号段：在同名的成员里选行段包含它的；一个都没有时记 nameNotFound。
  const name = rule === 'declaration' ? raw.replace(/\(\s*\)$/, '') : raw;
  const sameName = table.members.filter(
    (member) => member.name === name && (options.methodsOnly !== true || member.kind === 'method'),
  );
  if (sameName.length === 0)
    return {
      selected: [],
      problems: [{ kind: 'nameNotFound', raw, range, methodsOnly: options.methodsOnly === true }],
    };
  if (range === null) return { selected: sameName, problems: [] };
  const found = sameName.filter((member) => contains(spanOf(member, rule), range));
  if (found.length === 0)
    return {
      selected: [],
      problems: [{ kind: 'nameNotFound', raw, range, methodsOnly: options.methodsOnly === true }],
    };
  // 调研规则只算最里层的一个；声明规则同名的都要。
  return {
    selected: rule === 'research' ? [innermostContaining(found, 'research')] : found,
    problems: [],
  };
}

/**
 * 行号段 L起-L止（只写 L起 时止等于起）。
 * 调研规则：有方法的行段包含它时只选其中最里层的那个方法；没有方法包含它、但它和某个方法条目有交集时什么都不选；
 * 否则选中所有被它盖住的非方法成员。
 * 声明规则：整个落在行号段里的成员都算；一个都没有时，看是被谁盖住一部分，还是整个在某个成员里面，都不沾就是 noMember。
 * 起小于 1 或起大于止时什么都不选，记 invalidRange。
 */
export function selectLineRange<M extends MemberLike>(
  table: MemberTable<M>,
  range: LineSpan,
  rule: SelectionRule,
): FragmentSelection<M> {
  const [from, to] = range;
  if (from < 1 || to < from) return { selected: [], problems: [{ kind: 'invalidRange', range }] };
  const inside = table.members.filter((member) => contains(range, spanOf(member, rule)));
  return rule === 'research'
    ? researchRange(table, range, inside)
    : declarationRange(table, range, inside);
}

/**
 * 调研规则的行号段。inside 是已经被行号段整个盖住的成员（按调研规则的行段算）。
 */
function researchRange<M extends MemberLike>(
  table: MemberTable<M>,
  range: LineSpan,
  inside: readonly M[],
): FragmentSelection<M> {
  const [from, to] = range;
  const hosts = table.members.filter(
    (member) => member.kind === 'method' && member.startLine <= from && to <= member.endLine,
  );
  if (hosts.length > 0) return { selected: [innermostContaining(hosts, 'research')], problems: [] };
  const methodSpans: LineSpan[] = [
    ...table.members.filter((member) => member.kind === 'method').map(methodSpan),
    ...(table.anonymousMethods ?? []),
  ];
  if (methodSpans.some((span) => overlaps(span, range))) return { selected: [], problems: [] };
  // 没有方法包含它、也不伸进任何方法条目：被它盖住的非方法成员都算。
  return { selected: inside.filter((member) => member.kind !== 'method'), problems: [] };
}

/**
 * 声明规则的行号段。inside 是已经整个落在行号段里的成员。
 * 一个都没有时，有成员被盖住一部分就只记 partlyCovered；行号段整个在某个成员里面就算包住它的最里层那个；都不沾就记 noMember。
 * 已经有成员整个落在里面时，被盖住一部分的方法和属性照样记 partlyCovered，只是不算进去。
 */
function declarationRange<M extends MemberLike>(
  table: MemberTable<M>,
  range: LineSpan,
  inside: readonly M[],
): FragmentSelection<M> {
  const [from, to] = range;
  if (inside.length === 0) {
    const cut = table.members.filter((member) => straddles(member, range));
    if (cut.length > 0)
      return {
        selected: [],
        problems: cut.map((member) => ({
          kind: 'partlyCovered',
          member,
          range,
          selectedOthers: false,
        })),
      };
    const hosts = table.members.filter(
      (member) => member.startLine <= from && to <= member.endLine,
    );
    if (hosts.length === 0) return { selected: [], problems: [{ kind: 'noMember', range }] };
    return { selected: [innermostContaining(hosts, 'declaration')], problems: [] };
  }
  const partial = table.members.filter(
    (member) => !isTypeKind(member.kind) && straddles(member, range),
  );
  return {
    selected: inside,
    problems: partial.map((member) => ({
      kind: 'partlyCovered',
      member,
      range,
      selectedOthers: true,
    })),
  };
}

/**
 * 按规则算一个成员的行段。调研规则下类型只算类声明那几行（起始行到 declEndLine），读不到 declEndLine 时是 null；
 * 声明规则下，以及其余的成员，都是起始行到结束行。
 */
function spanOf(member: MemberLike, rule: SelectionRule): LineSpan | null {
  if (rule === 'research' && isTypeKind(member.kind))
    return member.declEndLine === undefined || member.declEndLine === null
      ? null
      : [member.startLine, member.declEndLine];
  return [member.startLine, member.endLine];
}

function methodSpan(member: MemberLike): LineSpan {
  return [member.startLine, member.endLine];
}

/** outer 整个盖住 inner；哪一边是 null（没有行段，例如读不到类声明结束行的类型）时都是 false。 */
function contains(outer: LineSpan | null, inner: LineSpan | null): boolean {
  return outer !== null && inner !== null && outer[0] <= inner[0] && inner[1] <= outer[1];
}

/** 两段行号有交集。 */
function overlaps(left: LineSpan, right: LineSpan): boolean {
  return left[0] <= right[1] && right[0] <= left[1];
}

/** 成员和行号段有交集，但谁也没把谁整个盖住：成员被盖住了一部分。 */
function straddles(member: MemberLike, range: LineSpan): boolean {
  const span: LineSpan = [member.startLine, member.endLine];
  return overlaps(span, range) && !contains(span, range) && !contains(range, span);
}

/**
 * 几个成员的行段都包含同一段行号时最里层的那个：起始行最大。调研规则在起始行相同时取行段最小的；
 * 声明规则保持原来的做法，起始行相同就取排在前的。调用方保证 candidates 不为空。
 */
function innermostContaining<M extends MemberLike>(
  candidates: readonly M[],
  rule: SelectionRule,
): M {
  return candidates.reduce((best, candidate) =>
    candidate.startLine > best.startLine ||
    (rule === 'research' &&
      candidate.startLine === best.startLine &&
      candidate.endLine < best.endLine)
      ? candidate
      : best,
  );
}
