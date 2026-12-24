// 按名字找条目时怎样比较。浏览器脚本和测试用；不引用任何别的文件。

/** 搜索数据的一项：名字、英文名、相对于该语言首页的地址，还能按哪些别的叫法找到。 */
export type SearchEntry = readonly [
  name: string,
  english: string,
  url: string,
  aliases?: readonly string[],
];

// 去掉变音符号处理不掉、读者多半打不出来或者会换着打的字母。
const LETTERS: Readonly<Record<string, string>> = {
  ı: 'i',
  ł: 'l',
  đ: 'd',
  ð: 'd',
  ø: 'o',
  ħ: 'h',
  æ: 'ae',
  œ: 'oe',
  ß: 'ss',
  þ: 'th',
  ς: 'σ',
  // 阿拉伯语：词尾的 ة、ى 常打成 ه、ي；ـ 只是拉长笔画。
  ة: 'ه',
  ى: 'ي',
  ـ: '',
};

/**
 * 比较用的写法：不分大小写、变音符号和全角半角，片假名按平假名比，标点当空格。
 * 日语的浊点和半浊点区别词义，保留。
 */
export function fold(text: string): string {
  return (
    text
      .normalize('NFKD')
      .toLowerCase()
      // 从右往左的文字里常夹着看不见的方向符号。
      .replaceAll(/\p{Cf}/gu, '')
      .replaceAll(/(?![\u3099\u309A])\p{M}/gu, '')
      .replaceAll(/[ıłđðøħæœßþςةىـ]/g, (letter) => LETTERS[letter] ?? letter)
      .replaceAll(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60))
      // 撇号和希伯来语的缩写号去掉，不把词拆开。
      .replaceAll(/['’ʼ׳״]/g, '')
      .replaceAll(/[\p{P}\p{S}\s]+/gu, ' ')
      .trim()
  );
}

// 德语没法输入变音字母时写成 ae、oe、ue。名字多备一种这样的写法。
const UMLAUTS: Readonly<Record<string, string>> = { ä: 'ae', ö: 'oe', ü: 'ue' };

function spellings(name: string): string[] {
  const spelled = name
    .normalize('NFC')
    .toLowerCase()
    .replaceAll(/[äöü]/g, (letter) => UMLAUTS[letter] ?? letter);
  return [...new Set([fold(name), fold(spelled)])];
}

// 名字和要找的字有多像，越小越靠前；对不上是 null。
function rank(name: string, query: string): number | null {
  const joined = name.replaceAll(' ', '');
  const compact = query.replaceAll(' ', '');
  if (joined === compact) {
    return 0;
  }
  if (joined.startsWith(compact)) {
    return 1;
  }
  if (` ${name}`.includes(` ${query}`)) {
    return 2;
  }
  // 几个词可以换次序写。
  const found = joined.includes(compact) || query.split(' ').every((word) => name.includes(word));
  return found ? 3 : null;
}

/** 做好一份可以反复查的索引。返回的函数按相像程度排结果，同样像的保持原来的次序。 */
export function searcher(entries: readonly SearchEntry[]): (query: string) => SearchEntry[] {
  const index = entries.map((entry) => ({
    entry,
    names: spellings(entry[0]),
    english: fold(entry[1]),
    aliases: (entry[3] ?? []).flatMap(spellings),
  }));
  return (query) => {
    const wanted = fold(query);
    if (wanted === '') {
      return [];
    }
    return index
      .flatMap(({ entry, names, english, aliases }) => {
        const own = names.map((name) => rank(name, wanted) ?? Infinity);
        // 别的叫法和要找的字完全相同时排在最前：讲一类事情的那一节就靠它排到同名条目前面。
        const alias = aliases.map((name) => rank(name, wanted) ?? Infinity);
        own.push(...alias.map((one) => (one === 0 ? -1 : one)));
        // 只有英文名对上的排在名字对上的后面。
        const other = rank(english, wanted);
        const best = Math.min(...own, other === null ? Infinity : other + 4);
        return best === Infinity ? [] : [{ entry, best }];
      })
      .toSorted((a, b) => a.best - b.best)
      .map(({ entry }) => entry);
  };
}
