// 英文页面上由占位符拼出来的单复数和冠词：“1 turns”改成“1 turn”，“a Animated statue”改成
// “an Animated statue”。草稿里的句子不必为每个占位符写两种写法。

import { type Html, trustedHtml } from './html';

// 数前面紧挨着数字、小数点或范围号的不是“一个”。
const ONE =
  /(?<![\d.,–-])1((?:<\/bdi>)?(?: |&nbsp;))(turn|level|charge|floor|point|time|use|hit)s\b/g;

// 只看大写开头的词：它们是填进来的名字。“A is at least D”这样单独的字母不受影响。
const ARTICLE = /\b([Aa]) ((?:<(?:a|bdi|strong)\b[^>]*>)*)(?=(?:[AEIO][a-z]|U(?!ni)[a-z]))/g;

export function englishGrammar(body: Html): Html {
  return trustedHtml(String(body).replaceAll(ONE, '1$1$2').replaceAll(ARTICLE, '$1n $2'));
}
