// 语言列表里一项显示什么：语言自己的名字，未完成的后面写译了百分之几。新写的。

import { LANGUAGES, type LanguageCode, type LanguageInfo } from '@shared/languages';

export function languageLabel(
  code: LanguageCode,
  percent: number,
  info: Pick<LanguageInfo, 'name' | 'complete'> = LANGUAGES[code],
): string {
  const { name, complete } = info;
  return complete ? name : `${name} (${percent}%)`;
}

/** 这种语言的译文有没有经过母语者审校。 */
export function isUnreviewed(code: LanguageCode): boolean {
  const info: LanguageInfo = LANGUAGES[code];
  return info.unreviewed === true;
}
