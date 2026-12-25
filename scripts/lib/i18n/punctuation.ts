// 查中文词条里的半角标点、写法不对的省略号，繁体中文另查用字。规则见 docs/architecture/i18n.md「中文的标点」。新写的。

/** 繁体中文不用的写法：「你」不写「您」，异体字和简体字，大陆说法。 */
const HANT_AVOIDED =
  /您|裏|捲軸|指環|藥水|甚麼|麻痹|默認|設置|質量|沖突|復蘇|盡管|盡早|傾註|胡須|意誌|饑|沈(?=重|睡|浸|沒)|凈|愈合|鑒|這只(?!有)|[黄内说这个们为来时会实对发药剂]/g;

/** 返回一条繁体中文里不该出现的写法；没有时是空数组。 */
export function hantProblems(text: string): string[] {
  return [...new Set(text.match(HANT_AVOIDED) ?? [])];
}

/** 照原样保留的写法，键带词条目录。 */
const KEPT: ReadonlySet<string> = new Set([
  // 没鉴定的卷轴名照抄 Easier Sprouted。
  'logic/items/scrolls Scroll.unknownName',
  // wiki 搜索框的提示，和原版界面的「载入中…」一样用单个省略号。
  'wiki/layout loading',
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
