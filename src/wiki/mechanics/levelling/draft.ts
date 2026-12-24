// 升级页表格里的标签。整段的说明在 en.md 和 zh-Hans.md。

import type { Draft } from '../../core/draft-format';

export const draft = {
  level: { en: 'Level', 'zh-Hans': '等级' },
  need: { en: 'To next level', 'zh-Hans': '升下一级需要' },
  total: { en: 'Total so far', 'zh-Hans': '累计经验' },
  health: { en: 'Max health', 'zh-Hans': '生命上限' },
  class: { en: 'Class', 'zh-Hans': '职业' },
  awarenessRogue: { en: 'Rogue', 'zh-Hans': '盗贼' },
  awarenessOther: { en: 'Other classes', 'zh-Hans': '其他职业' },
  monster: { en: 'Monster', 'zh-Hans': '怪物' },
  xp: { en: 'Experience', 'zh-Hans': '经验' },
  lastLevel: { en: 'Up to hero level', 'zh-Hans': '英雄等级不超过' },
  neighbours: { en: 'Characters around you', 'zh-Hans': '身边的角色数' },
  attackTime: { en: 'Attack time', 'zh-Hans': '攻击耗时' },
  comboHit: { en: 'Hit in a row', 'zh-Hans': '连续第几下' },
  comboBonus: { en: 'Extra damage', 'zh-Hans': '额外伤害' },
  comboWindow: { en: 'Turns to land the next', 'zh-Hans': '下一下要在几回合内' },
  item: { en: 'Item', 'zh-Hans': '物品' },
  gain: { en: 'Each upgrade', 'zh-Hans': '每强化一级' },
  melee: { en: 'Melee weapon of tier {tier}', 'zh-Hans': '{tier} 阶近战武器' },
  meleeGain: {
    en: 'minimum damage +{min}, maximum +{max}, strength needed {strength}',
    'zh-Hans': '最低伤害 +{min}，最高伤害 +{max}，力量要求 {strength}',
  },
  armor: { en: 'Armor of tier {tier}', 'zh-Hans': '{tier} 阶护甲' },
  armorGain: {
    en: 'damage blocked +{block}, strength needed {strength}',
    'zh-Hans': '减伤上限 +{block}，力量要求 {strength}',
  },
  boomerangGain: {
    en: 'minimum damage +{min}, maximum +{max}',
    'zh-Hans': '最低伤害 +{min}，最高伤害 +{max}',
  },
  wand: { en: 'Wand', 'zh-Hans': '法杖' },
  wandGain: {
    en: 'stronger effect; charges +{charges}, up to {most}',
    'zh-Hans': '效果更强；充能次数加 {charges}，最多 {most}',
  },
  ring: { en: 'Ring', 'zh-Hans': '戒指' },
  ringGain: { en: 'effect level +{level}', 'zh-Hans': '效果等级 +{level}' },
  upgradeLevel: { en: 'Upgrade level', 'zh-Hans': '强化等级' },
  weapons: { en: 'Melee weapon', 'zh-Hans': '近战武器' },
  armors: { en: 'Armor', 'zh-Hans': '护甲' },
  wands: { en: 'Wand', 'zh-Hans': '法杖' },
  rings: { en: 'Ring', 'zh-Hans': '戒指' },
  atLeast: { en: '+{level} and up', 'zh-Hans': '+{level} 及以上' },
  never: { en: 'never', 'zh-Hans': '不会坏' },
  before: { en: 'Level before upgrading', 'zh-Hans': '强化前的等级' },
  lossWeapon: { en: 'Enchantment lost', 'zh-Hans': '丢附魔' },
  lossArmor: { en: 'Glyph lost', 'zh-Hans': '丢刻印' },
} satisfies Draft;
