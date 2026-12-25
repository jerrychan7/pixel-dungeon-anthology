// 英雄页新写的句子。游戏自己的职业特性、专精说明和物品名直接向游戏对象取。
// 词条在 i18n/，讲规则的句子依据哪些文件在 text-rules.ts。

import { draft as equipment } from '../equipment/draft';
import { draft as miscItems } from '../misc-items/draft';
import { wikiTexts } from '../core/translations';
import { en } from './i18n/en';
import { textRules } from './text-rules';

export const draft = {
  // 护甲技能和精通之书的这几句已经写在装备和物品分类里，原样拿来用，两页说法才一致。
  warriorArmor: equipment.warriorArmor,
  mageArmor: equipment.mageArmor,
  rogueArmor: equipment.rogueArmor,
  huntressArmor: equipment.huntressArmor,
  healthCost: equipment.healthCost,
  classWorn: equipment.classWorn,
  classNpc: equipment.classNpc,
  tomeRead: miscItems['TomeOfMastery.1'],
  tomeStart: miscItems['TomeOfMastery.2'],
  ...wikiTexts('wiki/heroes', en, textRules),
};

export type DraftKey = keyof typeof draft;
