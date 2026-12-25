// 搜索用的别的叫法。键是“页面#锚点”，条目和带锚点的小标题都可以列；讲一类事情的那一节在这里
// 登记读者会用的词（陷阱、诅咒、解毒）。小节的名字不用登记：写了锚点的 <Heading> 和机制说明的
// 标题自动能搜到。

import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { LanguageCode } from '@shared/languages';

type Words = Partial<Record<LanguageCode, readonly string[]>>;

const REMOVE_CURSE: Words = {
  en: ['remove curse', 'uncurse', 'lift curse'],
  'zh-Hans': ['解除诅咒', '去诅咒', '解咒'],
};
const REMAINS: Words = { en: ['remains', 'bones'], 'zh-Hans': ['遗骸', '尸骨'] };
const RESURRECT: Words = { en: ['resurrect', 'revive'], 'zh-Hans': ['复活'] };
const QUEST: Words = { en: ['quest'], 'zh-Hans': ['任务'] };

/**
 * 读者会用游戏里的名字找、而那个名字不是条目也不是小标题的节：名字从游戏的词条取。
 * 要在设好语言以后调用。
 */
export const GAME_WORDS: Readonly<Record<string, () => readonly string[]>> = {
  'heroes#subclasses': () => HeroSubClass.values.flatMap((one) => HeroSubClass.title(one) ?? []),
};

export const TOPIC_WORDS: Readonly<Record<string, Words>> = {
  'interface/screen#parts': { en: ['arrow', 'button'], 'zh-Hans': ['箭头', '按钮'] },
  'interface/screen#marks': {
    en: ['exclamation mark', 'crosshair', 'health bar'],
    'zh-Hans': ['感叹号', '准星', '血条'],
  },
  'interface/controls#gestures': { en: ['long press', 'hold'], 'zh-Hans': ['长按'] },
  'interface/controls#mouse': { en: ['right click'], 'zh-Hans': ['右键'] },
  'interface/controls#keyboard': { en: ['shortcut', 'hotkey'], 'zh-Hans': ['快捷键'] },
  'interface/controls#aiming': { en: ['aim', 'throw'], 'zh-Hans': ['瞄准'] },
  'interface/controls#camera': { en: ['zoom'], 'zh-Hans': ['放大', '缩放'] },
  'interface/controls#not-available': {
    en: ['minimap', 'mouse wheel', 'arrow keys', 'walk'],
    'zh-Hans': ['小地图', '滚轮', '方向键', '走路'],
  },
  'interface/screen#compass': { en: ['small arrow', 'arrow'], 'zh-Hans': ['小箭头', '箭头'] },
  'interface/screen#examine': { en: ['question mark'], 'zh-Hans': ['问号'] },
  'interface/screen#search': { en: ['magnifying glass'], 'zh-Hans': ['放大镜'] },
  'interface/screen#wait': { en: ['clock', 'rest'], 'zh-Hans': ['时钟', '休息'] },
  'interface/screen#enemies': { en: ['skull', 'enemy'], 'zh-Hans': ['骷髅', '敌人'] },
  'interface/screen#pickup': { en: ['blue button'], 'zh-Hans': ['蓝色按钮', '捡起', '捡东西'] },
  'interface/screen#banners': { en: ['restart', 'start again'], 'zh-Hans': ['重开', '重新开局'] },
  'interface/windows#settings': {
    en: ['brightness', 'music', 'sound', 'language', 'fullscreen', 'full screen'],
    'zh-Hans': ['亮度', '音乐', '音效', '语言', '全屏'],
  },
  'interface/windows#game-menu': { en: ['save', 'saving'], 'zh-Hans': ['存档'] },
  'interface/windows#item-slot': { en: ['purple', 'unidentified'], 'zh-Hans': ['紫色', '没鉴定'] },
  'interface/controls#tap': { en: ['how to play', 'walk'], 'zh-Hans': ['怎么玩', '走路'] },
  'mechanics/identification#cursed': {
    en: ['curse', 'cursed', 'cannot unequip', ...(REMOVE_CURSE.en ?? []), ...(REMAINS.en ?? [])],
    'zh-Hans': [
      '诅咒',
      '脱不下',
      ...(REMOVE_CURSE['zh-Hans'] ?? []),
      ...(REMAINS['zh-Hans'] ?? []),
    ],
  },
  'mechanics/levelling#upgrading': { 'zh-Hans': ['强化', '强化物品'] },
  'mechanics/levelling#curses': {
    en: ['curse', 'cursed', ...(REMOVE_CURSE.en ?? [])],
    'zh-Hans': ['诅咒', '脱不下', ...(REMOVE_CURSE['zh-Hans'] ?? [])],
  },
  'scrolls#scroll-of-remove-curse': REMOVE_CURSE,
  'mechanics/levelling#noticing': {
    en: ['secret door', 'hidden door', 'search'],
    'zh-Hans': ['暗门', '隐藏门', '搜索'],
  },
  'other-items#ankh': RESURRECT,
  'rooms#pit': REMAINS,
  'rooms#altar': { en: ['sacrifice'], 'zh-Hans': ['献祭', '祭坛', '献祭之火'] },
  'floors#new-monsters': {
    en: ['night', 'respawn'],
    'zh-Hans': ['夜晚', '夜里', '刷怪'],
  },
  'floors#city': { 'zh-Hans': ['城市'] },
  'floors#caves': { 'zh-Hans': ['矿洞'] },
  'characters#ghost': QUEST,
  'characters#wandmaker': QUEST,
  'characters#blacksmith': QUEST,
  'characters#imp': QUEST,
  'mechanics/levelling#enchantment-loss': {
    en: ['enchantment', 'glyph'],
    'zh-Hans': ['附魔', '刻印', '附魔没了'],
  },
  'mechanics/identification#unknown': {
    en: ['identify', 'unidentified'],
    'zh-Hans': ['鉴定', '未鉴定', '认出', '没认出'],
  },
  'mechanics/identification#scrolls': {
    en: ['unidentified scroll'],
    'zh-Hans': ['未鉴定的卷轴', '没认出的卷轴'],
  },
  'mechanics/combat#surprise': { en: ['sneak attack'], 'zh-Hans': ['背刺'] },
  'mechanics/hunger#food': { en: ['eat', 'food'], 'zh-Hans': ['饿', '吃什么'] },
  'mechanics/hunger#stages': { en: ['starving'], 'zh-Hans': ['饿', '挨饿', '饿坏'] },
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
  'heroes#compare': { en: ['class', 'classes'], 'zh-Hans': ['职业'] },
  'heroes#subclasses': { en: ['subclass', 'mastery'], 'zh-Hans': ['专精', '子职业', '转职'] },
};

// 名字里的一段换一种常见叫法（旧译名、别的版本的译名）：两种叫法都能找到。
const RENAMED: Partial<Record<LanguageCode, readonly (readonly [string, string])[]>> = {
  'zh-Hans': [
    ['药剂', '药水'],
    ['升级', '强化'],
    ['宝箱', '箱子'],
    ['隐藏门', '暗门'],
    ['祭火', '献祭之火'],
    ['致眩气体', '迷乱气体'],
    ['负等级', '降级'],
    ['静谧花圃', '花园'],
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

/**
 * 药剂、卷轴、法杖、戒指英文名的常见缩写，例如 Scroll of Upgrade 是 SoU。后面有几个词时，各取首字母
 * 和只取第一个词的首字母两种都认（SoMM、SoM）。几种东西缩写相同时都会搜到。
 */
function abbreviations(english: string): string[] {
  const match = /^(Potion|Scroll|Wand|Ring) of (.+)$/.exec(english);
  if (match === null) {
    return [];
  }
  const [, kind = '', rest = ''] = match;
  const initials = rest.split(' ').map((word) => word.charAt(0));
  const head = `${kind.charAt(0)}o`;
  return [...new Set([head + initials.join(''), head + (initials[0] ?? '')])];
}

/**
 * 一个搜索结果除了名字和英文名以外还能按哪些词找到。英文的词在别的语言页面上也能用。
 * game 是 GAME_WORDS 在本页语言和英文下取到的名字。
 */
export function aliasesOf(
  target: string,
  name: string,
  english_: string,
  language: LanguageCode,
  game: readonly string[],
): string[] {
  const words = TOPIC_WORDS[target];
  const own = words?.[language] ?? [];
  const english = language === 'en' ? [] : (words?.en ?? []);
  // 一个名字里可能有两处可换（“隐形药剂”还叫“隐身药水”），换过的接着换。
  let spelled = [name];
  for (const [from, to] of RENAMED[language] ?? []) {
    spelled = spelled.flatMap((one) => (one.includes(from) ? [one, one.replace(from, to)] : [one]));
  }
  const found = [...own, ...english, ...game, ...abbreviations(english_), ...spelled.slice(1)];
  return [...new Set(found)];
}
