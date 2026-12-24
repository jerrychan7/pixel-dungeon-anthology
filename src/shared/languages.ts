// 语言表：代码、自己的名字、缺键报不报错、要不要按浏览器语言自动选、书写方向、译文来源仓库里的写法；浏览器给的语言标记归到哪一种。
// 这里不引入任何词条，检查脚本和打包插件也读它。新写的。

export type Direction = 'ltr' | 'rtl';

export interface LanguageInfo {
  /** 这种语言自己的名字，语言列表里显示它。 */
  readonly name: string;
  /** true 表示每个英文键都必须有译文，缺了类型检查报错。 */
  readonly complete: boolean;
  /**
   * true 表示玩家没选过语言时可以按浏览器语言自动选它。只有全部文字都迁到了 t（remaining.json 全是 0）
   * 并且这种语言标为完整时才写 true，由测试核对。
   */
  readonly autoSelect: boolean;
  /** true：译文有一部分没经过母语者审校，语言列表里在它下面写一句。 */
  readonly unreviewed?: true;
  readonly direction: Direction;
  /**
   * 译词条时必须写齐的复数形式名。是 Intl.PluralRules 给出的类别；es、fr、it、pt-BR 的 many
   * 只在一百万的倍数上用到，cs 的 many 只在小数上
   * 用到，都没有列，可以不写（缺了用 other）。
   */
  readonly plurals: readonly ('zero' | 'one' | 'two' | 'few' | 'many' | 'other')[];
  /**
   * 译文来源仓库里这种语言的写法：shattered 和 espd 是 `类别_<写法>.properties` 里的写法，
   * remixed 是 `values-<写法>` 目录名里的写法。仓库里没有这种语言时不写。
   */
  readonly upstream: {
    readonly shattered?: string;
    readonly espd?: string;
    readonly remixed?: string;
  };
}

const OTHER = ['other'] as const;
const ONE_OTHER = ['one', 'other'] as const;
const SLAVIC = ['one', 'few', 'many', 'other'] as const;

/** 英文的「语言」一词。界面是别的语言时也照原样读出来，让看不懂当前语言的玩家认得语言按钮。 */
export const ENGLISH_LANGUAGE_WORD = 'Language';

/** 英文是词条键的来源，打在主程序里。其余语言的词条各打成一个 JSON。 */
export const LANGUAGES = {
  en: {
    name: 'English',
    complete: true,
    autoSelect: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: {},
  },
  'zh-Hans': {
    name: '简体中文',
    complete: true,
    autoSelect: true,
    direction: 'ltr',
    plurals: OTHER,
    upstream: { shattered: 'zh', espd: 'zh', remixed: 'zh-rCN' },
  },
  'zh-Hant': {
    name: '繁體中文',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: OTHER,
    upstream: { shattered: 'zh-hant', remixed: 'zh-rTW' },
  },
  ja: {
    name: '日本語',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: OTHER,
    upstream: { shattered: 'ja', remixed: 'ja' },
  },
  ko: {
    name: '한국어',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: OTHER,
    upstream: { shattered: 'ko', remixed: 'ko' },
  },
  ru: {
    name: 'Русский',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: SLAVIC,
    upstream: { shattered: 'ru', remixed: 'ru' },
  },
  de: {
    name: 'Deutsch',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'de', remixed: 'de' },
  },
  fr: {
    name: 'Français',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'fr', remixed: 'fr' },
  },
  es: {
    name: 'Español',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'es', remixed: 'es' },
  },
  'pt-BR': {
    name: 'Português (Brasil)',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'pt', remixed: 'pt-rBR' },
  },
  it: {
    name: 'Italiano',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'it', remixed: 'it' },
  },
  nl: {
    name: 'Nederlands',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'nl', remixed: 'nl' },
  },
  pl: {
    name: 'Polski',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: SLAVIC,
    upstream: { shattered: 'pl', remixed: 'pl' },
  },
  uk: {
    name: 'Українська',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: SLAVIC,
    upstream: { shattered: 'uk', remixed: 'uk' },
  },
  tr: {
    name: 'Türkçe',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'tr', remixed: 'tr' },
  },
  el: {
    name: 'Ελληνικά',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'el', remixed: 'el' },
  },
  hu: {
    name: 'Magyar',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'hu', remixed: 'hu' },
  },
  id: {
    name: 'Bahasa Indonesia',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: OTHER,
    upstream: { shattered: 'in', remixed: 'in' },
  },
  ms: {
    name: 'Bahasa Melayu',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: OTHER,
    upstream: { remixed: 'ms' },
  },
  vi: {
    name: 'Tiếng Việt',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: OTHER,
    upstream: { shattered: 'vi', remixed: 'vi' },
  },
  cs: {
    name: 'Čeština',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    // many 只用在小数上，词条里的数都是整数。
    plurals: ['one', 'few', 'other'],
    upstream: { shattered: 'cs' },
  },
  sv: {
    name: 'Svenska',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'sv' },
  },
  be: {
    name: 'Беларуская',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: SLAVIC,
    upstream: { shattered: 'be' },
  },
  eo: {
    name: 'Esperanto',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'ltr',
    plurals: ONE_OTHER,
    upstream: { shattered: 'eo' },
  },
  ar: {
    name: 'العربية',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'rtl',
    plurals: ['zero', 'one', 'two', 'few', 'many', 'other'],
    upstream: { shattered: 'ar', remixed: 'ar' },
  },
  he: {
    name: 'עברית',
    complete: true,
    autoSelect: true,
    unreviewed: true,
    direction: 'rtl',
    plurals: ['one', 'two', 'other'],
    upstream: { remixed: 'he' },
  },
} as const satisfies Record<string, LanguageInfo>;

export type LanguageCode = keyof typeof LANGUAGES;

export function isLanguageCode(value: string): value is LanguageCode {
  return Object.hasOwn(LANGUAGES, value);
}

export const LANGUAGE_CODES: readonly LanguageCode[] = Object.keys(LANGUAGES).filter((code) =>
  isLanguageCode(code),
);

/**
 * 一种语言的资料，各项按 LanguageInfo 里声明的类型读。直接读 LANGUAGES 时类型是表里写的那个值，
 * 现在各种语言的 complete、autoSelect 都是 true，判断它们会被类型检查当成多余；加新语言时会先
 * 标 false。
 */
export function languageInfo(code: LanguageCode): LanguageInfo {
  return LANGUAGES[code];
}

/**
 * 把浏览器或地址里的语言标记归到语言表里的一种；表里没有返回 null。
 * 地区和文字的变体只看语言本身（de-AT 是 de，pt-PT 是 pt-BR，en-GB 是 en），中文例外：
 * 标了 Hant，或者没标文字而地区是台湾、香港、澳门的归 zh-Hant，其余归 zh-Hans。
 * Intl.Locale 把旧代码换成新的（iw 是 he，in 是 id）。原来存的 zh 归 zh-Hans。
 */
export function matchLanguage(tag: string): LanguageCode | null {
  let locale: Intl.Locale;
  try {
    // zh_CN 这种下划线写法也认。
    locale = new Intl.Locale(tag.replaceAll('_', '-')).maximize();
  } catch {
    return null;
  }
  const { language, script } = locale;
  if (language === 'zh') {
    return script === 'Hant' ? 'zh-Hant' : 'zh-Hans';
  }
  if (language === 'pt') {
    return 'pt-BR';
  }
  return isLanguageCode(language) ? language : null;
}

/**
 * 玩家没有自己选过时用哪种：按浏览器的语言次序，取第一个是英文、或者在 candidates（有译文并且
 * autoSelect 的语言）里的。前面列了繁体中文而它不能自动选时，后面只写 zh 的那一项不算简体：
 * ['zh-TW', 'zh', 'en'] 得到英文。后面明确写 zh-CN、zh-Hans 的照样认。
 */
export function autoLanguage(
  preferred: readonly string[],
  candidates: readonly LanguageCode[],
): LanguageCode {
  let skippedTraditional = false;
  for (const tag of preferred) {
    const code = matchLanguage(tag);
    const usable = code === 'en' || (code !== null && candidates.includes(code));
    if (usable && !(skippedTraditional && tag.toLowerCase() === 'zh')) {
      return code;
    }
    skippedTraditional ||= code === 'zh-Hant';
  }
  return 'en';
}

const CATEGORIES: ReadonlySet<string> = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);

/**
 * 词条是不是复数词条：各键都是复数形式名，并且有 other。普通分组不能只拿这几个词当键。
 */
export function isPlural(node: unknown): node is Readonly<Record<string, string>> {
  return (
    typeof node === 'object' &&
    node !== null &&
    Object.hasOwn(node, 'other') &&
    Object.entries(node).every(([key, value]) => CATEGORIES.has(key) && typeof value === 'string')
  );
}

// العربية 的展示形式（U+FE70 起的那一区）：每个字母连写时的样子是单独一个字符。语言列表用的小字体
// 没有自动连写的规则，写展示形式就不靠浏览器挑字形。读屏软件仍念正常字符的名字。
const ARABIC_NAME_SHAPED = '\uFE8D\uFEDF\uFECC\uFEAE\uFE91\uFEF4\uFE94';

/** 语言列表里画出来的名字。 */
export function shownName(code: LanguageCode): string {
  return code === 'ar' ? ARABIC_NAME_SHAPED : LANGUAGES[code].name;
}
