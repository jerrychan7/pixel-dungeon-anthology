// 启动时定要用哪种语言：地址里的 ?lang= 记进设置以后从地址里去掉；之后用设置里的；
// 从没选过时按浏览器的语言挑。?lang=test 是查漏用的测试语言，不记进设置。新写的。

import {
  setLanguage,
  setTestDirection,
  textDirection,
  type Language,
  type Messages,
} from '@shared/i18n';
import { autoLanguage, matchLanguage, type LanguageCode, languageInfo } from '@shared/languages';

export interface LanguageSettings {
  language(): string | null;
  setLanguage(value: string): void;
}

export interface LanguageChoice {
  readonly language: Language;
  /** 去掉 lang 以后的查询串；地址里没有要去掉的 lang 时是 null，不用改地址。 */
  readonly search: string | null;
}

/** translated 是有译文的语言。没有译文的选择不认，也不记。 */
export function chooseLanguage(
  search: string,
  settings: LanguageSettings,
  preferred: readonly string[],
  translated: readonly LanguageCode[],
): LanguageChoice {
  const usable = (tag: string | null): LanguageCode | null => {
    const code = tag === null ? null : matchLanguage(tag);
    return code === 'en' || (code !== null && translated.includes(code)) ? code : null;
  };
  const params = new URLSearchParams(search);
  const asked = params.get('lang');
  const wanted = usable(asked);
  if (wanted !== null) {
    settings.setLanguage(wanted);
  }
  if (asked === 'test') {
    // dir 只对查漏用的 test 语言生效：不用译文就能看从右往左的版面。
    setTestDirection(params.get('dir') === 'rtl' ? 'rtl' : 'ltr');
    return { language: 'test', search: null };
  }
  const language =
    usable(settings.language()) ??
    autoLanguage(
      preferred,
      translated.filter((code) => languageInfo(code).autoSelect),
    );
  if (asked === null) {
    return { language, search: null };
  }
  params.delete('lang');
  const rest = params.toString();
  return { language, search: rest === '' ? '' : `?${rest}` };
}

export interface LanguageRoot {
  lang: string;
  dir: string;
}

/**
 * 切到这种语言：取词从这里开始用它，页面根元素标上语言和书写方向。整个界面跟着根元素的
 * 方向排，地牢画布不受它影响。
 */
export function useLanguage(language: Language, messages: Messages, root: LanguageRoot): void {
  setLanguage(language, messages);
  root.lang = language === 'test' ? 'en' : language;
  root.dir = textDirection();
}
