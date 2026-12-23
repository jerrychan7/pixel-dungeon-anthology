// 语言列表里一项显示什么：语言自己的名字，未完成的后面写译了百分之几。新写的。

import { LANGUAGES, type LanguageCode, type LanguageInfo } from '@shared/languages';

export function languageLabel(
  code: LanguageCode,
  percent: number,
  info: Pick<LanguageInfo, 'name' | 'complete' | 'direction'> = LANGUAGES[code],
): string {
  const { name, complete, direction } = info;
  if (complete) {
    return name;
  }
  // 阿拉伯字母后面的百分号会换到数字另一边。
  const share = direction === 'rtl' ? `\u2066${percent}%\u2069` : `${percent}%`;
  return `${name} (${share})`;
}

/** 这种语言的译文有没有经过母语者审校。 */
export function isUnreviewed(code: LanguageCode): boolean {
  const info: LanguageInfo = LANGUAGES[code];
  return info.unreviewed === true;
}
