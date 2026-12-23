// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'ActionLabel.drink': ['items/potions/Potion', 'AC_DRINK'],
  'ActionLabel.drop': ['items/Item', 'AC_DROP'],
  'ActionLabel.throw': ['items/Item', 'AC_THROW'],
  'ActionLabel.endTheGame': ['items/Amulet', 'AC_END'],
  'ActionLabel.apply': ['items/ArmorKit', 'AC_APPLY'],
  'ActionLabel.equip': ['items/EquipableItem', 'AC_EQUIP'],
  'ActionLabel.unequip': ['items/EquipableItem', 'AC_UNEQUIP'],
  'ActionLabel.shatter': ['items/Honeypot', 'AC_SHATTER'],
  'ActionLabel.set': ['items/LloydsBeacon', 'AC_SET'],
  'ActionLabel.return': ['items/LloydsBeacon', 'AC_RETURN'],
  'ActionLabel.read': ['items/scrolls/Scroll', 'AC_READ'],
  'ActionLabel.light': ['items/Torch', 'AC_LIGHT'],
  'ActionLabel.spectralBlades': ['items/armor/HuntressArmor', 'AC_SPECIAL'],
  'ActionLabel.moltenEarth': ['items/armor/MageArmor', 'AC_SPECIAL'],
  'ActionLabel.smokeBomb': ['items/armor/RogueArmor', 'AC_SPECIAL'],
  'ActionLabel.heroicLeap': ['items/armor/WarriorArmor', 'AC_SPECIAL'],
  'ActionLabel.open': ['items/bags/Bag', 'AC_OPEN'],
  'ActionLabel.eat': ['items/food/Food', 'AC_EAT'],
  'ActionLabel.mine': ['items/quest/Pickaxe', 'AC_MINE'],
  'ActionLabel.zap': ['items/wands/Wand', 'AC_ZAP'],
  'ActionLabel.disenchant': ['items/wands/WandOfMagicMissile', 'AC_DISENCHANT'],
  'ActionLabel.reforge': ['items/weapon/melee/ShortSword', 'AC_REFORGE'],
  'ActionLabel.plant': ['plants/Plant', 'AC_PLANT'],
  'About.sourceCode': { own: '原版的关于页没有本版源码和许可的链接' },
  'About.licenses': { own: '原版的关于页没有本版源码和许可的链接' },
  'Language.loadFailed': { own: '原版只有英文，没有载入语言这件事' },
  'Language.retry': { own: '原版只有英文，没有载入语言这件事' },
  'Language.retrying': { own: '原版只有英文，没有载入语言这件事' },
  'Language.stillFailed': { own: '原版只有英文，没有载入语言这件事' },
  'Language.refresh': { own: '原版只有英文，没有载入语言这件事' },
  'Language.close': { own: '原版只有英文，没有载入语言这件事' },
} satisfies JavaSources<typeof en>;
