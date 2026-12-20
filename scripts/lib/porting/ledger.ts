// 把索引节点折成清单条目：有名的类型、方法（含构造器）、字段与常量（含枚举常量）一项一条。
// 匿名类和匿名类里的方法不单列，只计个数并归到包含它的方法或类型上；
// 匿名类里声明的字段与常量不单列，只算进所在文件的计数。
import type { IndexNode } from './index-reader.ts';
import { declEndLine } from './java-source.ts';
import { isAttributeNode, isTypeItem, isTypeKind, attributeKindOf } from './kinds.ts';
import type {
  LedgerItem,
  LedgerJavaFile,
  AttributeItem,
  AttributeKind,
  MethodItem,
  TypeItem,
} from './types.ts';
import { countLines } from './upstream.ts';

const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/**
 * 条目 id：<仓库键>:<仓库内路径>#<名字>，重名时再带 @<起始行>。
 * 方法和属性一律带起始行，重载才分得开；类型只在同一文件里另有同名类型时才带。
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

/**
 * 条目和它的名字链：类型的名字链是它自己，方法和属性的是它们所属的类型。
 * 类型与方法的名字链用来比较谁包含谁，归并匿名类时用。
 */
interface Owned<Item extends LedgerItem = LedgerItem> {
  readonly chain: string;
  readonly item: Item;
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
  /**
   * 建这些条目时发现的问题：条目 id 重复、匿名类不在任何条目里，或者从类型的起始行起找不到类体的左花括号。
   * 没有时是空数组。
   */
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
  /** 有名的字段、常量、枚举常量：各成一个条目。 */
  attributes: Decl[];
  /** 匿名类里声明的字段、常量：不单列，只算进所在文件的计数。 */
  looseAttributes: Decl[];
  anonymous: Decl[];
}

/**
 * 一个文件里的全部清单条目。prefix 是 `<仓库键>:<仓库内路径>`。
 * content 是钉住提交里这个文件的内容，用来找类声明的结束行；给 null 时结束行记 null。
 */
export function fileItemsOf(
  prefix: string,
  nodes: readonly IndexNode[],
  content: string | null,
): FileItems {
  const collected = collect(nodes);
  const textLines = content === null ? null : content.split(/\r\n|\r|\n/);
  const ids = idAllocator(prefix);
  const typeNames = countBy(collected.types.map((decl) => decl.name));
  const attributes: Owned<AttributeItem>[] = collected.attributes.map((decl) =>
    attributeItemOf(decl, ids),
  );
  const attributeCounts = countAttributes(attributes);
  const types: Owned<TypeItem>[] = collected.types.map((decl) =>
    typeItemOf(
      decl,
      (typeNames.get(decl.name) ?? 0) > 1,
      attributeCounts.get(chainKey(decl.chain)),
      textLines,
      ids,
    ),
  );
  const methods: Owned<MethodItem>[] = collected.methods.map((decl) => methodItemOf(decl, ids));
  const attributed = attribute(collected.anonymous, types, methods);
  const items: LedgerItem[] = [
    ...types.map((owned) => withAnonymous(owned, attributed.counts)),
    ...methods.map((owned) => withAnonymous(owned, attributed.counts)),
    ...attributes.map((owned) => owned.item),
  ].sort((left, right) => left.startLine - right.startLine || left.endLine - right.endLine);
  const totals = attributeTotals(attributes, collected.looseAttributes);
  // 读不到文件内容时不去找左花括号：那时已经有读不了内容的问题，不再每个类型各报一条。
  const braceless =
    textLines === null ? [] : types.filter((owned) => owned.item.declEndLine === null);
  return {
    lines: collected.lines,
    items,
    fields: totals.fields,
    constants: totals.constants,
    enumMembers: totals.enumMembers,
    anonymousClasses: collected.anonymous.filter((decl) => decl.kind !== 'method').length,
    anonymousMethods: collected.anonymous.filter((decl) => decl.kind === 'method').length,
    problems: [
      ...ids.clashes().map((id) => `条目 id 重复：${id}`),
      ...attributed.lost,
      ...braceless.map(
        (owned) =>
          `找不到类声明的左花括号：${owned.item.name} 第 ${owned.item.startLine}–${owned.item.endLine} 行`,
      ),
    ],
  };
}

/** 类型或方法带上归到它这里的匿名类与匿名方法的个数。 */
function withAnonymous<Item extends TypeItem | MethodItem>(
  owned: Owned<Item>,
  counts: ReadonlyMap<string, number>,
): Item {
  return { ...owned.item, anonymous: counts.get(owned.item.id) ?? 0 };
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

function collect(nodes: readonly IndexNode[]): Collected {
  const collected: Collected = {
    lines: 0,
    types: [],
    methods: [],
    attributes: [],
    looseAttributes: [],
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
  if (isTypeKind(node.kind)) return isNamed(node) ? collected.types : collected.anonymous;
  if (node.kind === 'method') return isNamed(node) ? collected.methods : collected.anonymous;
  if (isAttributeNode(node.kind))
    return isNamed(node) ? collected.attributes : collected.looseAttributes;
  return null;
}

/** 有名：名字链的每一段都是 Java 标识符。匿名类和里面声明的方法、字段，名字链里有 <Listener$anon@28> 这样的一段。 */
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

interface AttributeCounts {
  fields: number;
  constants: number;
  enumMembers: number;
}

function emptyAttributeCounts(): AttributeCounts {
  return { fields: 0, constants: 0, enumMembers: 0 };
}

/** 每个类型直接声明的字段、常量、枚举常量各多少个条目，键是类型的名字链；没有属性的类型不在表里。 */
function countAttributes(
  attributes: readonly Owned<AttributeItem>[],
): Map<string, AttributeCounts> {
  const counts = new Map<string, AttributeCounts>();
  for (const owned of attributes) {
    const entry = counts.get(owned.chain) ?? emptyAttributeCounts();
    bumpAttribute(entry, owned.item.kind);
    counts.set(owned.chain, entry);
  }
  return counts;
}

/**
 * 文件里的字段、常量、枚举常量各多少个：有名的按条目数，匿名类里声明的按节点数。
 * 后者不是条目，所以这个数可能比文件里的属性条目多。
 */
function attributeTotals(
  attributes: readonly Owned<AttributeItem>[],
  loose: readonly Decl[],
): AttributeCounts {
  const counts = emptyAttributeCounts();
  for (const owned of attributes) bumpAttribute(counts, owned.item.kind);
  for (const decl of loose) bumpAttribute(counts, attributeKindOf(decl.kind));
  return counts;
}

/** 属性的种类只有这三种，不是字段也不是常量的就是枚举常量。 */
function bumpAttribute(entry: AttributeCounts, kind: AttributeKind): void {
  if (kind === 'field') entry.fields += 1;
  else if (kind === 'constant') entry.constants += 1;
  else entry.enumMembers += 1;
}

function typeItemOf(
  decl: Decl,
  duplicated: boolean,
  counts: AttributeCounts | undefined,
  lines: readonly string[] | null,
  ids: IdAllocator,
): Owned<TypeItem> {
  const item: TypeItem = {
    id: ids.next(decl.name, decl.startLine, decl.endLine, duplicated),
    kind: typeKindOf(decl.kind),
    name: decl.name,
    owner: decl.chain.length === 1 ? null : chainKey(decl.chain.slice(0, -1)),
    startLine: decl.startLine,
    endLine: decl.endLine,
    declEndLine: lines === null ? null : declEndLine(lines, decl.startLine),
    fields: counts?.fields ?? 0,
    constants: counts?.constants ?? 0,
    enumMembers: counts?.enumMembers ?? 0,
    anonymous: 0,
  };
  return { chain: chainKey(decl.chain), item };
}

/** 索引里类型的节点只有 class、interface、enum 三种，照抄成条目的种类。 */
function typeKindOf(kind: string): TypeItem['kind'] {
  if (kind === 'interface' || kind === 'enum') return kind;
  return 'class';
}

/** 构造器的名字与所属类型相同，签名以括号开头（没有返回类型）。 */
function methodItemOf(decl: Decl, ids: IdAllocator): Owned<MethodItem> {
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

/** 属性条目：id 与方法一样带起始行，所属类型是名字链去掉最后一段。 */
function attributeItemOf(decl: Decl, ids: IdAllocator): Owned<AttributeItem> {
  const owner = chainKey(decl.chain.slice(0, -1));
  const item: AttributeItem = {
    id: ids.next(decl.name, decl.startLine, decl.endLine, true),
    kind: attributeKindOf(decl.kind),
    name: decl.name,
    owner,
    startLine: decl.startLine,
    endLine: decl.endLine,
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
 * 每个匿名类算一个，每个匿名方法也算一个。属性条目不当归属的对象：字段初始化表达式里的匿名类归到类型上。
 */
function attribute(
  anonymous: readonly Decl[],
  types: readonly Owned<TypeItem>[],
  methods: readonly Owned<MethodItem>[],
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
function innermost<Item extends LedgerItem>(
  candidates: readonly Owned<Item>[],
  decl: Decl,
): Owned<Item> | undefined {
  let best: Owned<Item> | undefined;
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
