// 引用片段里的项：行号段、符号名、带行段的符号名。核对与查询共用这一份解释。
import { decode } from './markdown.ts';

const LINE_ITEM = /^L(\d+)(?:-L(\d+))?$/;
const SYMBOL_ITEM = /^([^:]+?)(?::(\d+)-(\d+))?$/;

/** 按逗号拆项，去掉空白并解码。空片段返回空数组。 */
export function splitItems(fragment: string): string[] {
  if (fragment.trim().length === 0) return [];
  return fragment.split(',').map((part) => decode(part.trim()));
}

/** 片段里有没有符号项（不是行的项）。纯行号段的 Java 引用不需要索引。 */
export function hasSymbolItems(fragment: string): boolean {
  return splitItems(fragment).some((item) => item.length > 0 && LINE_ITEM.exec(item) === null);
}

/** 片段项是行号段时拆出起止行；不是的话返回 null。 */
export function lineItem(item: string): [number, number] | null {
  const match = LINE_ITEM.exec(item);
  if (match === null) return null;
  const start = Number(match[1]);
  return match[2] === undefined ? [start, start] : [start, Number(match[2])];
}

/** 符号项的名字与行段（没写行段时行段是 null）。 */
export function symbolItem(item: string): { name: string; range: [number, number] | null } | null {
  const match = SYMBOL_ITEM.exec(item);
  if (match === null || match[1] === undefined) return null;
  return {
    name: match[1],
    range: match[2] === undefined ? null : [Number(match[2]), Number(match[3] ?? match[2])],
  };
}

/** 项的符号名；不是符号项时就是它自己。 */
export function itemName(item: string): string {
  return symbolItem(item)?.name ?? item;
}

/** 项里写的行号段；行号段项与带行段的符号项都算。 */
export function itemRange(item: string): [number, number] | null {
  return lineItem(item) ?? symbolItem(item)?.range ?? null;
}

/** 查询匹配：名字、带行段的符号名，或者与行段有交集的行号段。 */
export function itemsMatch(anchor: string, wanted: string): boolean {
  const target = decode(wanted);
  const wantedLine = lineItem(target);
  return splitItems(anchor).some((item) => {
    if (item === target || itemName(item) === target) return true;
    const range = itemRange(item);
    if (wantedLine === null || range === null) return false;
    return wantedLine[0] <= range[1] && range[0] <= wantedLine[1];
  });
}
