// 各分类共用的标签。分类自己的文字写在自己的 draft.ts。迁进 i18n/ 以前这里只有中文和英文。

import type { Draft } from './draft-format';

/**
 * 共用句子里固定的数，ctx.common 自动填：句子里不直接写数字。第 21 层商店的层数见
 * LastShopLevel.ts；抽样误差见 docs/operations/writing-wiki.md。
 */
export const COMMON_NUMBERS = { impShopDepth: 21, samplingError: 3 } as const;

export const common = {
  wiki: { en: 'Wiki', 'zh-Hans': 'Wiki' },
  home: { en: 'Home', 'zh-Hans': '首页' },
  contents: { en: 'On this page', 'zh-Hans': '本页内容' },
  overview: { en: 'At a glance', 'zh-Hans': '一览' },
  languages: { en: 'Language', 'zh-Hans': '语言' },
  source: { en: 'Source code', 'zh-Hans': '源代码' },
  licences: { en: 'Licences', 'zh-Hans': '许可' },
  unofficial: {
    en: 'This is an unofficial fan project.',
    'zh-Hans': '本站是非官方的爱好者作品。',
  },
  damage: { en: 'Damage', 'zh-Hans': '伤害' },
  duration: { en: 'Duration', 'zh-Hans': '持续时间' },
  turns: { en: { one: '{n} turn', other: '{n} turns' }, 'zh-Hans': '{n} 回合' },
  chance: { en: 'Chance', 'zh-Hans': '概率' },
  level: { en: 'Upgrade level', 'zh-Hans': '强化等级' },
  depth: { en: 'Depth', 'zh-Hans': '层数' },
  floor: { en: 'Floor {depth}', 'zh-Hans': '第 {depth} 层' },
  health: { en: 'Health', 'zh-Hans': '生命' },
  experience: { en: 'Experience', 'zh-Hans': '经验' },
  armor: { en: 'Armor', 'zh-Hans': '护甲' },
  blocked: {
    en: 'Blocks {min} to {max} damage per hit',
    'zh-Hans': '每次减伤 {min} 到 {max}',
  },
  hitsYou: { en: 'Chance to hit you', 'zh-Hans': '打中你的概率' },
  youHit: { en: 'Chance you hit it', 'zh-Hans': '你打中它的概率' },
  drops: { en: 'Drops', 'zh-Hans': '掉落' },
  droppedBy: { en: 'Dropped by', 'zh-Hans': '掉落来源' },
  foundOn: { en: 'Found on', 'zh-Hans': '出现层数' },
  causedBy: { en: 'Caused by', 'zh-Hans': '来源' },
  price: { en: 'Sells for', 'zh-Hans': '卖价' },
  shopPrice: { en: 'Shop price', 'zh-Hans': '商店价' },
  sampled: { en: 'Estimated by sampling.', 'zh-Hans': '由抽样得到。' },
  value: { en: 'Value', 'zh-Hans': '数值' },
  // 几个分类都要说的同一句话，各页照用，说法才一致。
  shopFloor21: {
    en: 'The shop on floor {impShopDepth} only exists if you finish the imp’s quest before you first reach that floor.',
    'zh-Hans': '第 {impShopDepth} 层的商店要在第一次到这一层之前完成小恶魔的任务才有。',
  },
  timerRestarts: {
    en: 'The timer starts over; durations do not add up.',
    'zh-Hans': '重新计时，不累加。',
  },
  elementsShorten: {
    en: 'Shorter while wearing a Ring of Elements.',
    'zh-Hans': '戴元素之戒时缩短。',
  },
  pickupTitle: { en: 'Chance of finding it on each floor', 'zh-Hans': '每层捡到的概率' },
  pickupNote: {
    en: 'Shops, monster drops, trampled grass and the weapons of animated statues are not counted. Sampled values are off by up to about {samplingError} points. Floor {impShopDepth} and below assume the imp’s quest is done.',
    'zh-Hans':
      '不含商店出售、怪物掉落、踩高草所得和活化石像的武器。抽样得到的数有约 {samplingError} 个百分点的误差。第 {impShopDepth} 层起按已完成小恶魔的任务算。',
  },
  // 升级卷轴和力量药剂的累计数，药水页、卷轴页、楼层页都用。
  placedTitle: {
    en: 'How many the floors have placed since the start of the run:',
    'zh-Hans': '从开局到这一层，一共会放下几个：',
  },
  placedNote: {
    en: 'Other sources, such as a well of transmutation or alchemy, are not counted.',
    'zh-Hans': '不算蜕变之泉、炼金等别的来路。',
  },
  upToFloor: { en: 'By floor {depth}', 'zh-Hans': '到第 {depth} 层为止' },
  wholeRun: { en: 'Whole run', 'zh-Hans': '整局' },
  countChance: { en: '{n} ({p})', 'zh-Hans': '{n}（{p}）' },
  // 变装状态的名字随装扮的职业变，条目标题用这个。
  disguise: { en: 'Disguise', 'zh-Hans': '变装' },
  // 附魔、刻印、延迟伤害的名字是模板，标题里填下面的词。
  weapon: { en: 'weapon', 'zh-Hans': '武器' },
  armorWord: { en: 'armor', 'zh-Hans': '护甲' },
  damageWord: { en: 'damage', 'zh-Hans': '伤害' },
  'page.home': { en: 'Pixel Dungeon Wiki', 'zh-Hans': '像素地牢 Wiki' },
  'page.interface/screen': { en: 'The dungeon screen', 'zh-Hans': '地牢画面' },
  'page.interface/controls': { en: 'Controls', 'zh-Hans': '操作' },
  'page.interface/windows': { en: 'Windows and menus', 'zh-Hans': '窗口和菜单' },
  'page.heroes': { en: 'Heroes', 'zh-Hans': '英雄' },
  'page.weapons': { en: 'Weapons', 'zh-Hans': '武器' },
  'page.armor': { en: 'Armor', 'zh-Hans': '护甲' },
  'page.potions': { en: 'Potions', 'zh-Hans': '药剂' },
  'page.scrolls': { en: 'Scrolls', 'zh-Hans': '卷轴' },
  'page.wands': { en: 'Wands', 'zh-Hans': '法杖' },
  'page.rings': { en: 'Rings', 'zh-Hans': '戒指' },
  'page.food': { en: 'Food and seeds', 'zh-Hans': '食物和种子' },
  'page.other-items': { en: 'Other items', 'zh-Hans': '其他物品' },
  'page.monsters': { en: 'Monsters', 'zh-Hans': '普通怪物' },
  'page.bosses': { en: 'Bosses', 'zh-Hans': '首领' },
  'page.characters': { en: 'Characters', 'zh-Hans': '角色' },
  'page.effects': { en: 'Status effects', 'zh-Hans': '状态' },
  'page.enchantments': { en: 'Enchantments and glyphs', 'zh-Hans': '附魔和刻印' },
  'page.badges': { en: 'Badges', 'zh-Hans': '徽章' },
  'page.challenges': { en: 'Challenges and score', 'zh-Hans': '挑战与得分' },
  'page.floors': { en: 'Floors', 'zh-Hans': '楼层' },
  'page.rooms': { en: 'Rooms', 'zh-Hans': '房间' },
  'page.mechanics/combat': { en: 'Hitting and damage', 'zh-Hans': '命中与伤害' },
  'page.mechanics/hunger': { en: 'Hunger', 'zh-Hans': '饥饿' },
  'page.mechanics/levelling': { en: 'Levelling up', 'zh-Hans': '升级' },
  'page.mechanics/identification': { en: 'Identification', 'zh-Hans': '鉴定' },
  'page.tactics/start': { en: 'Tactics: the first floors', 'zh-Hans': '打法：开头几层' },
  'page.tactics/regions': { en: 'Tactics: the five regions', 'zh-Hans': '打法：五个区域' },
  'page.tactics/bosses': { en: 'Tactics: bosses', 'zh-Hans': '打法：首领' },
  'page.tactics/classes': { en: 'Tactics: classes', 'zh-Hans': '打法：职业' },
  'page.example': { en: 'Example', 'zh-Hans': '示例' },
  'room.SHOP': { en: 'Shop', 'zh-Hans': '商店' },
  'room.BLACKSMITH': { en: 'Blacksmith', 'zh-Hans': '铁匠铺' },
  'room.TREASURY': { en: 'Treasury', 'zh-Hans': '宝库' },
  'room.ARMORY': { en: 'Armory', 'zh-Hans': '军械库' },
  'room.LIBRARY': { en: 'Library', 'zh-Hans': '图书馆' },
  'room.LABORATORY': { en: 'Laboratory', 'zh-Hans': '实验室' },
  'room.VAULT': { en: 'Vault', 'zh-Hans': '珍品室' },
  'room.TRAPS': { en: 'Trap room', 'zh-Hans': '陷阱房' },
  'room.STORAGE': { en: 'Storage', 'zh-Hans': '储藏室' },
  'room.MAGIC_WELL': { en: 'Magic well', 'zh-Hans': '魔法井' },
  'room.GARDEN': { en: 'Garden', 'zh-Hans': '静谧花圃' },
  'room.CRYPT': { en: 'Crypt', 'zh-Hans': '墓室' },
  'room.STATUE': { en: 'Statue room', 'zh-Hans': '雕像房' },
  'room.POOL': { en: 'Pool', 'zh-Hans': '水池房' },
  'room.RAT_KING': { en: "Rat King's room", 'zh-Hans': '鼠王房' },
  'room.WEAK_FLOOR': { en: 'Weak floor', 'zh-Hans': '脆弱地板' },
  'room.PIT': { en: 'Pit', 'zh-Hans': '坑底房' },
  'room.ALTAR': { en: 'Altar', 'zh-Hans': '献祭室' },
} satisfies Draft;

export type CommonKey = keyof typeof common;
