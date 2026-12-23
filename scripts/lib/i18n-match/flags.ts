// 来源译文里能用机器看出来的问题。查出任何一项就不自动采用，交给人看。新写的。

import type { LanguageCode } from '../../../src/shared/languages.ts';

/** 来源和本项目的占位写法：%s、%1$s、%d、%.1f、{name}。%% 是百分号本身。 */
export const HOLE = /%%|%(\d+\$)?[-+#0]*\d*(?:\.\d+)?[sdf]|\{\w*\}/g;

const SCRIPTS: Partial<Record<LanguageCode, RegExp>> = {
  'zh-Hans': /[\u4e00-\u9fff]/,
  'zh-Hant': /[\u4e00-\u9fff]/,
  ja: /[\u3040-\u30ff\u4e00-\u9fff]/,
  ko: /[\uac00-\ud7af]/,
  ru: /[\u0400-\u04ff]/,
  uk: /[\u0400-\u04ff]/,
  be: /[\u0400-\u04ff]/,
  el: /[\u0370-\u03ff\u1f00-\u1fff]/,
  ar: /[\u0600-\u06ff]/,
  he: /[\u0590-\u05ff]/,
};

/** 这种语言的字母表里没有、俄语里有的字母。 */
const RUSSIAN_ONLY: Partial<Record<LanguageCode, RegExp>> = {
  uk: /[ыэъё]/i,
  be: /[ищъ]/i,
};

/** 由几个普通词组成、在译文里原样出现的专名。 */
const PROPER_PHRASE = /Pixel[- ](?:Dungeon|Mart)/gi;

/** 译文里可以原样出现的专有名词。 */
const PROPER = /^(DM|HP|XP|EXP|Yog|Dzewa|Yendor|Goo|Tengu|Ankh)$/i;
const NUMBER_WORDS = /\b(two|three|four|five|six|seven|eight|nine|ten|twice|double|century)\b/i;
/** 只在简体或只在繁体里出现的常用字。 */
const SIMPLIFIED = /[这们药伤级个说时过还对进会没开东车长马门见贝页风飞鱼鸟龙书卖买]/;
const TRADITIONAL = /[這們藥傷級個說時過還對進會沒開東車長馬門見貝頁風飛魚鳥龍書賣買]/;

function count(text: string, part: string): number {
  return text.split(part).length - 1;
}

/** 下划线、换行、空串、和英文一样：和语言无关的几项。 */
function shapeFlags(en: string, text: string, bare: string, enBare: string): string[] {
  const found: string[] = [];
  if (bare.trim() === '' && enBare.trim() !== '') {
    found.push('空');
  }
  if (text.trim() === en.trim() && /[a-z]{2}/i.test(enBare) && !PROPER.test(en.trim())) {
    found.push('和英文相同');
  }
  if (count(text, '_') !== count(en, '_')) {
    found.push('下划线个数和英文不同');
  }
  if (count(text.trim(), '\n') !== count(en.trim(), '\n')) {
    found.push('换行数和英文不同');
  }
  if (text.includes('\\') && !en.includes('\\')) {
    found.push('多出反斜杠');
  }
  if (text.includes('....') && !en.includes('....')) {
    found.push('连着四个句点');
  }
  if (text.trim().startsWith('=') && !en.trim().startsWith('=')) {
    found.push('开头多了等号');
  }
  return found;
}

/** 该用自己文字的语言里剩着英文。 */
function leftoverEnglish(code: LanguageCode, bare: string): string[] {
  const script = SCRIPTS[code];
  if (script === undefined) {
    const words = bare.match(/\b(the|you|your|with|this)\b/gi) ?? [];
    return words.length >= 2 ? ['疑似混有英文'] : [];
  }
  const rest = bare.replaceAll(PROPER_PHRASE, ' ');
  if (!/[a-z]{3}/i.test(rest)) {
    return [];
  }
  if (!script.test(rest)) {
    return ['整条不是该语言的文字'];
  }
  const words = rest.match(/[A-Za-z]{3,}/g) ?? [];
  return words.some((word) => !PROPER.test(word)) ? ['混有拉丁字母词'] : [];
}

/** 混进了别的语言的文字。 */
function foreignScript(code: LanguageCode, bare: string): string[] {
  const checks: readonly (readonly [boolean, RegExp, string])[] = [
    [!['zh-Hans', 'zh-Hant', 'ja'].includes(code), /[\u3040-\u30ff\u4e00-\u9fff]/, '混有中日文字'],
    [code !== 'ru' && code !== 'uk' && code !== 'be', /[\u0400-\u04ff]{2}/, '混有俄文'],
    [code !== 'ko', /[\uac00-\ud7af]/, '混有韩文'],
    [code !== 'ar', /[\u0600-\u06ff]/, '混有阿拉伯字母'],
    [true, RUSSIAN_ONLY[code] ?? /(?!)/, '混有俄语字母'],
    [code.startsWith('zh'), /[\u3040-\u30ff]/, '混有假名'],
    [code === 'zh-Hant', SIMPLIFIED, '混有简体字'],
    [code === 'zh-Hans', TRADITIONAL, '混有繁体字'],
  ];
  return checks.flatMap(([applies, pattern, name]) =>
    applies && pattern.test(bare) ? [name] : [],
  );
}

/** 文字里的每个数。千分位的分隔符去掉，小数逗号改成点，全角数字改成半角。 */
function numbersIn(text: string): string[] {
  const plain = text
    .normalize('NFKC')
    .replaceAll(/(\d)[.,\s](?=\d{3}(?!\d))/g, '$1')
    .replaceAll(/(\d),(?=\d)/g, '$1.');
  return plain.match(/\d+(?:\.\d+)?/g) ?? [];
}

/** 数字对不上多半是来源改过数值，它的译文不能配这句英文。按整个数比，10 和 100 不算同一个。 */
function numberFlags(text: string, enBare: string): string[] {
  const wanted = numbersIn(enBare);
  const got = numbersIn(text);
  const missing = wanted.some((number) => !got.includes(number));
  // 译文里多出的 0 和 1 多半是把 a、no 这类词写成了数字，不算。
  const added =
    !NUMBER_WORDS.test(enBare) &&
    got.some((number) => number !== '0' && number !== '1' && !wanted.includes(number));
  return missing || added ? ['数字和英文对不上'] : [];
}

/** en 是来源自己的英文，text 是它的译文。 */
export function flagsOf(code: LanguageCode, en: string, text: string): string[] {
  const bare = text.replaceAll(HOLE, ' ');
  const enBare = en.replaceAll(HOLE, ' ');
  const found = shapeFlags(en, text, bare, enBare);
  if (found.includes('和英文相同')) {
    return found;
  }
  return [
    ...found,
    ...leftoverEnglish(code, bare),
    ...foreignScript(code, bare),
    ...numberFlags(bare, enBare),
  ];
}
