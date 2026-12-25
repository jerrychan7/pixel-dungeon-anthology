// 语言列表里各语言自己的名字，和 @shared/languages 的 LANGUAGES 里的 name 相同，由测试核对。浏览器脚本
// 不能直接引用那张表：游戏的入口也引用它，打包时会拆成两边共用的文件，wiki 的页面就要取一个不属于
// wiki 的脚本。这里只引用类型。新写的。

import type { LanguageCode } from '@shared/languages';

export const LANGUAGE_NAMES: Readonly<Record<string, string>> = {
  en: 'English',
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
  ja: '日本語',
  ko: '한국어',
  ru: 'Русский',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  'pt-BR': 'Português (Brasil)',
  it: 'Italiano',
  nl: 'Nederlands',
  pl: 'Polski',
  uk: 'Українська',
  tr: 'Türkçe',
  el: 'Ελληνικά',
  hu: 'Magyar',
  id: 'Bahasa Indonesia',
  ms: 'Bahasa Melayu',
  vi: 'Tiếng Việt',
  cs: 'Čeština',
  sv: 'Svenska',
  be: 'Беларуская',
  eo: 'Esperanto',
  ar: 'العربية',
  he: 'עברית',
} satisfies Record<LanguageCode, string>;
