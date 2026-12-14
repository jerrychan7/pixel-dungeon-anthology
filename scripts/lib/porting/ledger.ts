// 把索引节点折成清单条目：有名类型与有名方法（含构造器）一项一条，字段与常量记在所属类型上。
// 匿名类和匿名类里的方法不单列，只计个数并归到包含它的方法或类型上；
// 匿名类里声明的字段与常量只算进所在文件的计数，不记到任何类型上。
import type { IndexNode } from './index-reader.ts';
import type { LedgerItem, LedgerJavaFile, MethodItem, TypeItem, TypeKind } from './types.ts';

const TYPE_KINDS: ReadonlySet<string> = new Set<TypeKind>(['class', 'interface', 'enum']);
/** 字段、常量、枚举常量：不单列，按所属类型计数。 */
const MEMBER_KINDS: ReadonlySet<string> = new Set(['field', 'constant', 'enum_member']);
const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/**
 * 条目 id：<仓库键>:<仓库内路径>#<名字>，重名时再带 @<起始行>。
 * 方法一律带起始行，重载才分得开；类型只在同一文件里另有同名类型时才带。
 */
export function itemId(prefix: string, name: string, startLine: number, byLine: boolean): string {
  return byLine ? `${prefix}#${name}@${startLine}` : `${prefix}#${name}`;
}

/** qualifiedName 形如 com.watabou.pixeldungeon::Room::Door::Type，去掉包名后按 :: 拆开就是名字链。 */
export function chainOf(qualifiedName: string): readonly string[] {
  const cut = qualifiedName.indexOf('::');
  return (cut === -1 ? qualifiedName : qualifiedName.slice(cut + 2)).split('::');
}

/** 名字链的点分形式，如 Room.Door.Type。 */
function chainKey(chain: readonly string[]): string {
  return chain.join('.');
}

/** 一个声明节点。名字链的最后一段是自己的名字，前面是所属的类型。 */
interface Decl {
  readonly kind: string;
  readonly name: string;
  readonly chain: readonly string[];
  readonly startLine: number;
  readonly endLine: number;
  /** 参数表：返回类型加括号里的参数，构造器只有括号部分。 */
  readonly signature: string;
}

/** 条目和它的名字链：类型的名字链是它自己，方法的是它所属的类型。归并匿名类时用来比谁在里面。 */
interface Owned {
  readonly chain: string;
  readonly item: LedgerItem;
}

export interface FileItems {
  /** 文件的行数，取自索引的 file 节点。 */
  readonly lines: number;
  /** 按起始行排序。 */
  readonly items: readonly LedgerItem[];
  readonly fields: number;
  readonly constants: number;
  readonly enumMembers: number;
  readonly anonymousClasses: number;
  readonly anonymousMethods: number;
  /** 建这些条目时发现的问题：条目 id 重复，或者匿名类不在任何条目里。没有时是空数组。 */
  readonly problems: readonly string[];
}

export interface JavaFileBuild {
  readonly record: LedgerJavaFile;
  /** 这个文件的全部问题：建条目时发现的，加上一个条目都解析不出来。 */
  readonly problems: readonly string[];
}

interface Collected {
  lines: number;
  types: Decl[];
  methods: Decl[];
  members: Decl[];
  /** 匿名类里声明的字段、常量：不属于任何清单里的类型。 */
  looseMembers: Decl[];
  anonymous: Decl[];
}

/** 一个文件里的全部清单条目。prefix 是 `<仓库键>:<仓库内路径>`。 */
export function fileItemsOf(prefix: string, nodes: readonly IndexNode[]): FileItems {
  const collected = collect(nodes);
  const ids = idAllocator(prefix);
  const typeNames = countBy(collected.types.map((decl) => decl.name));
  const memberCounts = countMembers(collected.members);
  const types: Owned[] = collected.types.map((decl) =>
    typeItemOf(
      decl,
      (typeNames.get(decl.name) ?? 0) > 1,
      memberCounts.get(chainKey(decl.chain)),
      ids,
    ),
  );
  const methods: Owned[] = collected.methods.map((decl) => methodItemOf(decl, ids));
  const attributed = attribute(collected.anonymous, types, methods);
  const items: LedgerItem[] = [...types, ...methods]
    .map(({ item }) => ({ ...item, anonymous: attributed.counts.get(item.id) ?? 0 }))
    .sort((left, right) => left.startLine - right.startLine || left.endLine - right.endLine);
  const memberList = [...memberCounts.values()];
  return {
    lines: collected.lines,
    items,
    fields: sumOf(memberList, 'fields') + looseCount(collected.looseMembers, 'field'),
    constants: sumOf(memberList, 'constants') + looseCount(collected.looseMembers, 'constant'),
    enumMembers:
      sumOf(memberList, 'enumMembers') + looseCount(collected.looseMembers, 'enum_member'),
    anonymousClasses: collected.anonymous.filter((decl) => decl.kind !== 'method').length,
    anonymousMethods: collected.anonymous.filter((decl) => decl.kind === 'method').length,
    problems: [...ids.clashes().map((id) => `条目 id 重复：${id}`), ...attributed.lost],
  };
}

/**
 * 一个 Java 文件的清单记录。nodes 给 null 表示索引里没有这个文件。
 * lineCount 是钉住提交里这个文件的行数；给 null 时用索引记的行数。
 * 一个条目都解析不出来时也算问题：这个文件的条目在清单里是缺的。
 */
export function javaFileOf(
  prefix: string,
  file: string,
  nodes: readonly IndexNode[] | null,
  lineCount: number | null,
): JavaFileBuild {
  const built = fileItemsOf(prefix, nodes ?? []);
  const types = built.items.filter((item) => item.kind !== 'method').length;
  const record: LedgerJavaFile = {
    file,
    lines: lineCount ?? built.lines,
    parsed: built.items.length > 0,
    types,
    methods: built.items.length - types,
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

function collect(nodes: readonly IndexNode[]): Collected {
  const collected: Collected = {
    lines: 0,
    types: [],
    methods: [],
    members: [],
    looseMembers: [],
    anonymous: [],
  };
  for (const node of nodes) {
    if (node.kind === 'file') collected.lines = Math.max(collected.lines, node.endLine);
    else bucketOf(node, collected)?.push(declOf(node));
  }
  return collected;
}

/** 按节点种类和有没有名字放进对应的数组；不进清单的节点返回 null。 */
function bucketOf(node: IndexNode, collected: Collected): Decl[] | null {
  if (TYPE_KINDS.has(node.kind)) return isNamed(node) ? collected.types : collected.anonymous;
  if (node.kind === 'method') return isNamed(node) ? collected.methods : collected.anonymous;
  if (MEMBER_KINDS.has(node.kind))
    return isNamed(node) ? collected.members : collected.looseMembers;
  return null;
}

/** 有名：名字链的每一段都是 Java 标识符。匿名类和它的成员，名字链里有 <Listener$anon@28> 这样的一段。 */
function isNamed(node: IndexNode): boolean {
  return chainOf(node.qualifiedName).every((segment) => IDENTIFIER.test(segment));
}

function declOf(node: IndexNode): Decl {
  return {
    kind: node.kind,
    name: node.name,
    chain: chainOf(node.qualifiedName),
    startLine: node.startLine,
    endLine: node.endLine,
    signature: signatureOf(node.signature),
  };
}

/** 签名里的空白压成一个空格，括号里侧的空白去掉：`void ( float x )` 写成 `void (float x)`。 */
function signatureOf(signature: string): string {
  return signature
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\( /g, '(')
    .replace(/ \)/g, ')')
    .replace(/ ,/g, ',');
}

function countBy(values: readonly string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}

interface MemberCounts {
  fields: number;
  constants: number;
  enumMembers: number;
}

/** 每个类型直接声明的字段、常量、枚举常量各多少个，键是类型的名字链。 */
function countMembers(members: readonly Decl[]): Map<string, MemberCounts> {
  const counts = new Map<string, MemberCounts>();
  for (const member of members) {
    const key = chainKey(member.chain.slice(0, -1));
    const entry = counts.get(key) ?? { fields: 0, constants: 0, enumMembers: 0 };
    bumpMember(entry, member.kind);
    counts.set(key, entry);
  }
  return counts;
}

function bumpMember(entry: MemberCounts, kind: string): void {
  if (kind === 'field') entry.fields += 1;
  else if (kind === 'constant') entry.constants += 1;
  else entry.enumMembers += 1;
}

function looseCount(list: readonly Decl[], kind: string): number {
  return list.filter((decl) => decl.kind === kind).length;
}

function sumOf(list: readonly MemberCounts[], key: 'fields' | 'constants' | 'enumMembers'): number {
  return list.reduce((total, entry) => total + entry[key], 0);
}

function typeItemOf(
  decl: Decl,
  duplicated: boolean,
  counts: MemberCounts | undefined,
  ids: IdAllocator,
): Owned {
  const item: TypeItem = {
    id: ids.next(decl.name, decl.startLine, decl.endLine, duplicated),
    kind: typeKindOf(decl.kind),
    name: decl.name,
    owner: decl.chain.length === 1 ? null : chainKey(decl.chain.slice(0, -1)),
    startLine: decl.startLine,
    endLine: decl.endLine,
    fields: counts?.fields ?? 0,
    constants: counts?.constants ?? 0,
    enumMembers: counts?.enumMembers ?? 0,
    anonymous: 0,
  };
  return { chain: chainKey(decl.chain), item };
}

function typeKindOf(kind: string): TypeKind {
  if (kind === 'interface' || kind === 'enum') return kind;
  return 'class';
}

/** 构造器的名字与所属类型相同，签名以括号开头（没有返回类型）。 */
function methodItemOf(decl: Decl, ids: IdAllocator): Owned {
  const owner = chainKey(decl.chain.slice(0, -1));
  const item: MethodItem = {
    id: ids.next(decl.name, decl.startLine, decl.endLine, true),
    kind: 'method',
    name: decl.name,
    owner,
    startLine: decl.startLine,
    endLine: decl.endLine,
    constructor:
      decl.name === (decl.chain[decl.chain.length - 2] ?? '') && decl.signature.startsWith('('),
    signature: decl.signature,
    anonymous: 0,
  };
  return { chain: owner, item };
}

/** 在一个文件里分配条目 id：撞上时改用带起止行的形式；还撞上就记下来，由调用方当成问题。 */
interface IdAllocator {
  next(name: string, startLine: number, endLine: number, byLine: boolean): string;
  /** 撞上且改不出来的 id。 */
  clashes(): readonly string[];
}

function idAllocator(prefix: string): IdAllocator {
  const used = new Set<string>();
  const clashes: string[] = [];
  return {
    next: (name, startLine, endLine, byLine): string => {
      const wanted = itemId(prefix, name, startLine, byLine);
      if (!used.has(wanted)) return take(used, wanted);
      const fallback = `${prefix}#${name}@${startLine}-${endLine}`;
      if (used.has(fallback)) clashes.push(wanted);
      return take(used, fallback);
    },
    clashes: (): readonly string[] => clashes,
  };
}

function take(used: Set<string>, id: string): string {
  used.add(id);
  return id;
}

interface Attribution {
  /** 每个条目分到的匿名类与匿名方法的个数，键是条目 id。 */
  readonly counts: ReadonlyMap<string, number>;
  /** 谁都不包含的匿名类。 */
  readonly lost: readonly string[];
}

/**
 * 把匿名类和匿名方法归到包含它的最里层的有名方法，没有这样的方法就归到最里层的有名类型。
 * 每个匿名类算一个，每个匿名方法也算一个。
 */
function attribute(
  anonymous: readonly Decl[],
  types: readonly Owned[],
  methods: readonly Owned[],
): Attribution {
  const counts = new Map<string, number>();
  const lost: string[] = [];
  for (const decl of anonymous) {
    const owner = innermost(methods, decl) ?? innermost(types, decl);
    if (owner === undefined) {
      lost.push(`匿名类不在任何条目里：${decl.name} 第 ${decl.startLine}–${decl.endLine} 行`);
      continue;
    }
    counts.set(owner.item.id, (counts.get(owner.item.id) ?? 0) + 1);
  }
  return { counts, lost };
}

/** 包含这个节点的最里层的条目：起始行最大的；起始行相同时名字链更长的在里面。 */
function innermost(candidates: readonly Owned[], decl: Decl): Owned | undefined {
  let best: Owned | undefined;
  for (const candidate of candidates) {
    if (!contains(candidate.item, decl)) continue;
    if (best === undefined || isInside(candidate, best)) best = candidate;
  }
  return best;
}

function contains(item: LedgerItem, decl: Decl): boolean {
  return item.startLine <= decl.startLine && decl.endLine <= item.endLine;
}

function isInside(candidate: Owned, best: Owned): boolean {
  const item = candidate.item;
  const current = best.item;
  return (
    item.startLine > current.startLine ||
    (item.startLine === current.startLine && candidate.chain.length > best.chain.length)
  );
}
