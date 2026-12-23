// 语言列表里一项显示什么：语言自己的名字，未完成的后面写译了百分之几。新写的。

import { LANGUAGES, type LanguageCode } from '@shared/languages';

export function languageLabel(code: LanguageCode, percent: number): string {
  const { name, complete } = LANGUAGES[code];
  return complete ? name : `${name} (${percent}%)`;
}
