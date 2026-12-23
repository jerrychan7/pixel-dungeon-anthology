// 查简体中文词条里的半角标点和写法不对的省略号。规则见 docs/architecture/i18n.md「中文的标点」。新写的。

/** 照原样保留的写法，键带词条目录。 */
const KEPT: ReadonlySet<string> = new Set([
  // 没鉴定的卷轴名照抄 Easier Sprouted。
  'logic/items/scrolls Scroll.unknownName',
]);

/** 返回一条中文里不该出现的标点；没有时是空数组。 */
export function punctuationProblems(scope: string, key: string, text: string): string[] {
  if (KEPT.has(`${scope} ${key}`)) {
    return [];
  }
  const rest = text
    // 颜文字。
    .replaceAll(/[:;：]\)/g, '')
    // 物品名后面标力量要求的「 :{str}」。
    .replaceAll(' :{str}', '')
    .replaceAll(/\{\w+\}/g, '')
    // 英文名、版本号内部的标点：两边都是英文字母或数字。
    .replaceAll(/(?<=[A-Za-z0-9])[.,:;'] ?(?=[A-Za-z0-9])/g, '')
    // 成对的省略号是对的写法。
    .replaceAll('……', '');
  return [...new Set(rest.match(/[,.!?;:()"'…]/g) ?? [])];
}
