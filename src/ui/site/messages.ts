// 首页各语言的词条，直接打进首页的脚本，切换语言不用下载。新写的。

import type { LanguageCode } from '@shared/languages';
import zhHans from './i18n/zh-Hans';
import zhHant from './i18n/zh-Hant';
import ja from './i18n/ja';
import ko from './i18n/ko';
import ru from './i18n/ru';
import de from './i18n/de';
import fr from './i18n/fr';
import es from './i18n/es';
import ptBR from './i18n/pt-BR';
import it from './i18n/it';
import nl from './i18n/nl';
import pl from './i18n/pl';
import uk from './i18n/uk';
import tr from './i18n/tr';
import el from './i18n/el';
import hu from './i18n/hu';
import id from './i18n/id';
import ms from './i18n/ms';
import vi from './i18n/vi';
import cs from './i18n/cs';
import sv from './i18n/sv';
import be from './i18n/be';
import eo from './i18n/eo';
import ar from './i18n/ar';
import he from './i18n/he';

export const MESSAGES: Readonly<Record<Exclude<LanguageCode, 'en'>, object>> = {
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  ja: ja,
  ko: ko,
  ru: ru,
  de: de,
  fr: fr,
  es: es,
  'pt-BR': ptBR,
  it: it,
  nl: nl,
  pl: pl,
  uk: uk,
  tr: tr,
  el: el,
  hu: hu,
  id: id,
  ms: ms,
  vi: vi,
  cs: cs,
  sv: sv,
  be: be,
  eo: eo,
  ar: ar,
  he: he,
};
