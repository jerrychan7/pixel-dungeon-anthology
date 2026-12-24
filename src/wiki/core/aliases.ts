// 搜索用的别的叫法。键是“页面#锚点”，条目和带锚点的小标题都可以列；讲一类事情的那一节在这里
// 登记读者会用的词（陷阱、诅咒、解毒）。小节的名字不用登记：写了锚点的 ctx.heading 和机制说明的
// 标题自动能搜到。

import type { LanguageCode } from '@shared/languages';

type Words = Partial<Record<LanguageCode, readonly string[]>>;

export const TOPIC_WORDS: Readonly<Record<string, Words>> = {
  'mechanics/identification#cursed': {
    en: ['curse', 'cursed', 'cannot unequip'],
    'zh-Hans': ['诅咒', '脱不下'],
  },
  'mechanics/levelling#curses': { en: ['curse', 'cursed'], 'zh-Hans': ['诅咒', '脱不下'] },
  'mechanics/levelling#enchantment-loss': {
    en: ['enchantment', 'glyph'],
    'zh-Hans': ['附魔', '刻印', '附魔没了'],
  },
  'mechanics/identification#unknown': {
    en: ['identify', 'unidentified'],
    'zh-Hans': ['鉴定', '未鉴定', '没认出'],
  },
  'mechanics/identification#scrolls': {
    en: ['unidentified scroll'],
    'zh-Hans': ['未鉴定的卷轴', '没认出的卷轴'],
  },
  'mechanics/combat#surprise': { en: ['sneak attack'], 'zh-Hans': ['背刺'] },
  'mechanics/hunger#food': { en: ['eat', 'food'], 'zh-Hans': ['饿', '吃什么'] },
  'mechanics/hunger#stages': { en: ['starving'], 'zh-Hans': ['饿', '挨饿'] },
  'effects#poison': { en: ['cure poison', 'antidote'], 'zh-Hans': ['解毒'] },
  'effects#burning': { en: ['on fire', 'put out fire'], 'zh-Hans': ['灭火', '着火'] },
  'floors#traps': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-toxic': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-fire': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-paralytic': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-poison': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-alarm': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-lightning': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-gripping': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'floors#trap-summoning': { en: ['trap'], 'zh-Hans': ['陷阱'] },
  'rooms#magic-well': { en: ['well', 'fountain'], 'zh-Hans': ['泉', '井', '泉水'] },
  'rooms#well-health': { en: ['well'], 'zh-Hans': ['泉', '井'] },
  'rooms#well-awareness': { en: ['well'], 'zh-Hans': ['泉', '井'] },
  'rooms#well-transmutation': { en: ['well'], 'zh-Hans': ['泉', '井'] },
  'food#alchemy-pot': { en: ['alchemy', 'brew'], 'zh-Hans': ['炼金', '炼金锅'] },
};

// 名字里的一段换一种常见叫法（旧译名、别的版本的译名）：两种叫法都能找到。
const RENAMED: Partial<Record<LanguageCode, readonly (readonly [string, string])[]>> = {
  'zh-Hans': [
    ['药剂', '药水'],
    ['隐形', '隐身'],
    ['Yog-Dzewa', '尤格'],
    ['蜕变之泉', '嬗变之井'],
    ['生命之泉', '生命之井'],
    ['觉察之泉', '觉察之井'],
    ['地缚根', '地根草'],
    ['炼金釜', '炼金锅'],
    ['暗金矿', '黑金'],
    ['树肤', '树皮护甲'],
    ['狂暴', '狂怒'],
    ['缠绕', '定身'],
    ['迟缓', '减速'],
  ],
};

/** 一个搜索结果除了名字和英文名以外还能按哪些词找到。英文的词在别的语言页面上也能用。 */
export function aliasesOf(target: string, name: string, language: LanguageCode): string[] {
  const words = TOPIC_WORDS[target];
  const own = words?.[language] ?? [];
  const english = language === 'en' ? [] : (words?.en ?? []);
  // 一个名字里可能有两处可换（“隐形药剂”还叫“隐身药水”），换过的接着换。
  let spelled = [name];
  for (const [from, to] of RENAMED[language] ?? []) {
    spelled = spelled.flatMap((one) => (one.includes(from) ? [one, one.replace(from, to)] : [one]));
  }
  return [...new Set([...own, ...english, ...spelled.slice(1)])];
}
