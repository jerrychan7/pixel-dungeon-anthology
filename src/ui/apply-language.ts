// 启动时定界面语言：地址里的 ?lang= 记进设置以后从地址里去掉；之后用设置里的，默认英文。
// ?lang=test 是查漏用的测试语言，不记进设置。新写的。

import { setLanguage } from '@shared/i18n';

export interface LanguageSettings {
  language(): string | null;
  setLanguage(value: string): void;
}

/** 返回去掉 lang 以后的查询串；地址里没有 lang 时返回 null，不用改地址。 */
export function applyLanguage(
  search: string,
  settings: LanguageSettings,
  root: { lang: string },
): string | null {
  const params = new URLSearchParams(search);
  const asked = params.get('lang');
  if (asked === 'en' || asked === 'zh') {
    settings.setLanguage(asked);
  }
  const chosen = asked === 'test' ? 'test' : settings.language() === 'zh' ? 'zh' : 'en';
  setLanguage(chosen);
  root.lang = chosen === 'zh' ? 'zh-CN' : 'en';
  if (asked === null || asked === 'test') {
    return null;
  }
  params.delete('lang');
  const rest = params.toString();
  return rest === '' ? '' : `?${rest}`;
}
