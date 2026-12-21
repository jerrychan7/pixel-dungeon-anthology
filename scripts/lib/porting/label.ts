// 条目在句子里怎么写：名字、行号段、种类。清单的报告（report.ts）、覆盖率的汇总（status.ts）、互查（crosscheck.ts）、
// 声明接条目时的报错（resolve.ts）都用这里的写法，说到同一个条目时长得一样。
// 这个文件不依赖 porting 下别的文件，谁都可以引它，不会和 report.ts、status.ts 互相引用。
import { ATTRIBUTE_NAMES, isAttributeItem } from '../refs/kinds.ts';
import type { LedgerItem, TypeKind } from './types.ts';

/** 行号段的写法：起止相同只写一个数。 */
export function lineRange(start: number, end: number): string {
  return start === end ? `L${start}` : `L${start}–${end}`;
}

/** 条目的名字与行号段：方法写名字，构造器写「构造器」，类型和属性前面带种类。 */
export function itemLabel(item: LedgerItem): string {
  const range = lineRange(item.startLine, item.endLine);
  if (item.kind === 'method')
    return item.constructor ? `构造器 ${range} \`${item.signature}\`` : `\`${item.name}\` ${range}`;
  const label = isAttributeItem(item) ? ATTRIBUTE_NAMES[item.kind] : typeLabel(item.kind);
  return `${label} \`${item.name}\` ${range}`;
}

/**
 * 条目的种类与名字，一眼看得出是类、方法还是字段：itemLabel 里方法只写名字，报错要指明是哪个条目时不够，用这个。
 * 类、字段、常量、枚举常量和 itemLabel 一样；方法前面加「方法」，构造器照 itemLabel 写「构造器」。
 */
export function itemTitle(item: LedgerItem): string {
  return item.kind === 'method' && !item.constructor ? `方法 ${itemLabel(item)}` : itemLabel(item);
}

/** 类型的种类名：类、接口、枚举。 */
function typeLabel(kind: TypeKind): string {
  return kind === 'class' ? '类' : kind === 'interface' ? '接口' : '枚举';
}
