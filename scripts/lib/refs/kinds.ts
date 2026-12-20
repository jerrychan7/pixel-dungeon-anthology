// 条目的种类：一个条目是类型、方法，还是属性（字段、常量、枚举常量）。建清单、算状态、算调研覆盖、打印的代码都靠这里分辨。
import type { LedgerItem, AttributeItem, AttributeKind, TypeItem, TypeKind } from './members.ts';

/** 索引里字段、常量、枚举常量的节点种类。 */
export type IndexAttributeKind = 'field' | 'constant' | 'enum_member';

const TYPE_KINDS: ReadonlySet<string> = new Set<TypeKind>(['class', 'interface', 'enum']);
const ATTRIBUTE_KINDS: ReadonlySet<string> = new Set<AttributeKind>([
  'field',
  'constant',
  'enumMember',
]);
const INDEX_ATTRIBUTE_KINDS: ReadonlySet<string> = new Set<IndexAttributeKind>([
  'field',
  'constant',
  'enum_member',
]);

/** 种类是不是类型（类、接口、枚举）。索引的节点种类与条目的种类在类型上写法一样。 */
export function isTypeKind(kind: string): kind is TypeKind {
  return TYPE_KINDS.has(kind);
}

/** 种类是不是属性（字段、常量、枚举常量）。 */
export function isAttributeKind(kind: string): kind is AttributeKind {
  return ATTRIBUTE_KINDS.has(kind);
}

/** 索引里的节点是不是字段、常量或枚举常量。 */
export function isAttributeNode(kind: string): kind is IndexAttributeKind {
  return INDEX_ATTRIBUTE_KINDS.has(kind);
}

/** 属性条目的种类：索引里的 enum_member 记成 enumMember，其余与索引一致。kind 是字段、常量或枚举常量的节点种类。 */
export function attributeKindOf(kind: string): AttributeKind {
  if (kind === 'field') return 'field';
  return kind === 'constant' ? 'constant' : 'enumMember';
}

/** 是不是类型条目（类、接口、枚举）。 */
export function isTypeItem(item: LedgerItem): item is TypeItem {
  return isTypeKind(item.kind);
}

/** 是不是属性条目（字段、常量、枚举常量）。 */
export function isAttributeItem(item: LedgerItem): item is AttributeItem {
  return isAttributeKind(item.kind);
}

/** 属性的种类在终端与清单里写出来的名字。 */
export const ATTRIBUTE_NAMES: Readonly<Record<AttributeKind, string>> = {
  field: '字段',
  constant: '常量',
  enumMember: '枚举常量',
};
