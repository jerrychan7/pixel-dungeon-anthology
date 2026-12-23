// 把一段文字切成换行时不能拆开的小段，给 Words.tsx 用。新写的。

// 这些字之间哪里都能换行。谚文不在里面：韩语按空格换行。长音符和叠字号的文字归类是通用，单独列。
const CHARS = '[\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}々〻ゝゞヽヾー]';
// 不能放在行末的左括号和左引号。
const OPEN = '[（「『《〈【〔［｛〖〘“‘]';
// 不能放在行首的标点、叠字号、长音符和小假名。
const CLOSE =
  '[，。！？：；、．・）」』》〉】〕］｝〗〙”’…‥‼⁇⁈⁉‐゠〜～々〻ゝゞヽヾ゛゜ーぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶㇰ-ㇿ％]';

// 中文里也有人用半角标点：紧挨着汉字时一样处理。
const OPEN_BEFORE = `(?:${OPEN}|[(\\[](?=${CHARS}))`;
const CLOSE_AFTER = `(?:${CLOSE}|[),.!?:;\\]%])`;
// 不断行空格（法语标点前用）和窄的不断行空格不算断开的地方。
const NBSP = '\\u00a0\\u202f';
// 别的文字只按空格断开，引号和撇号（l’épée、„Wort“）不切开它；只在紧挨着汉字的地方停。
const WORD = `(?:(?!${CHARS}|[（「『《〈【〔［｛〖〘]|[(\\[“‘](?=${CHARS}))(?:\\S|[${NBSP}]))+`;

const TOKEN = new RegExp(
  `[^\\S${NBSP}]+|${OPEN_BEFORE}*${CHARS}${CLOSE_AFTER}*|${OPEN_BEFORE}*(?:${WORD})?${CLOSE}*`,
  'gu',
);

const ONE_CHAR = new RegExp(CHARS, 'u');

/**
 * 直引号分不出左右，按出现的次序当成一左一右换成弯引号，切段时就能按左右处理。长度不变。
 * 单引号还兼作撇号，只换紧挨着汉字的那些。
 */
function directQuotes(text: string): string {
  let double = 0;
  let single = 0;
  return text.replaceAll(/["']/g, (quote, at: number) => {
    if (quote === '"') {
      double += 1;
      return double % 2 === 1 ? '“' : '”';
    }
    if (!ONE_CHAR.test(text.charAt(at - 1)) && !ONE_CHAR.test(text.charAt(at + 1))) {
      return quote;
    }
    single += 1;
    return single % 2 === 1 ? '‘' : '’';
  });
}

/** 按原来的次序返回全部小段，接起来等于原文。空白自成一段。 */
export function splitWords(text: string): string[] {
  let end = 0;
  return (directQuotes(text).match(TOKEN) ?? [])
    .filter((part) => part !== '')
    .map((part) => text.slice(end, (end += part.length)));
}
