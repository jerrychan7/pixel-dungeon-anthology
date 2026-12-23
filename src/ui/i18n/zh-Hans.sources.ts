// 每条简体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条中文取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ActionLabel.drink': ['shattered', 'items.potions.potion.ac_drink'],
  'ActionLabel.drop': ['shattered', 'items.item.ac_drop'],
  'ActionLabel.throw': ['shattered', 'items.item.ac_throw'],
  'ActionLabel.endTheGame': ['shattered', 'items.amulet.ac_end'],
  'ActionLabel.apply': {
    own: '取自 espd:items.consumables.armorkit.ac_apply；更高次序仓库里同一个词用在别的按钮上，不套用',
  },
  'ActionLabel.equip': ['shattered', 'items.equipableitem.ac_equip'],
  'ActionLabel.unequip': ['shattered', 'items.equipableitem.ac_unequip'],
  'ActionLabel.shatter': ['shattered', 'items.honeypot.ac_shatter'],
  'ActionLabel.set': ['shattered', 'items.artifacts.lloydsbeacon.ac_set'],
  'ActionLabel.return': ['shattered', 'items.artifacts.lloydsbeacon.ac_return'],
  'ActionLabel.read': ['shattered', 'items.scrolls.scroll.ac_read'],
  'ActionLabel.light': ['shattered', 'items.torch.ac_light'],
  'ActionLabel.spectralBlades': {
    own: '取自 espd:items.armor.huntressarmor.ac_special；更高次序仓库里同一个词用在别的按钮上，不套用',
  },
  'ActionLabel.moltenEarth': ['espd', 'items.armor.magearmor.ac_special'],
  'ActionLabel.smokeBomb': ['espd', 'items.armor.roguearmor.ac_special'],
  'ActionLabel.heroicLeap': ['espd', 'items.armor.warriorarmor.ac_special'],
  'ActionLabel.open': ['espd', 'items.bags.bag.ac_open'],
  'ActionLabel.eat': ['shattered', 'items.food.food.ac_eat'],
  'ActionLabel.mine': ['espd', 'items.quest.pickaxe.ac_mine'],
  'ActionLabel.zap': ['shattered', 'items.wands.wand.ac_zap'],
  'ActionLabel.disenchant': ['espd', 'items.wands.wandofmagicmissile.ac_dis'],
  'ActionLabel.reforge': ['espd', 'items.weapon.melee.shortsword.ac_reforge'],
  'ActionLabel.plant': ['shattered', 'plants.plant$seed.ac_plant'],
  'About.sourceCode': { own: '本项目自写的文字' },
  'About.licenses': { own: '本项目自写的文字' },
  'Language.loadFailed': { own: '本项目自写的文字' },
  'Language.retry': { own: '本项目自写的文字' },
  'Language.retrying': { own: '本项目自写的文字' },
  'Language.stillFailed': { own: '本项目自写的文字' },
  'Language.refresh': { own: '本项目自写的文字' },
  'Language.close': { own: '本项目自写的文字' },
} satisfies TranslationSources<typeof en>;
