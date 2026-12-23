// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ActionLabel.drink': ['shattered', 'items.potions.potion.ac_drink'],
  'ActionLabel.drop': ['shattered', 'items.item.ac_drop'],
  'ActionLabel.throw': ['shattered', 'items.item.ac_throw'],
  'ActionLabel.endTheGame': ['shattered', 'items.amulet.ac_end'],
  'ActionLabel.apply': {
    from: ['remixed', 'ArmorKit_ACAplly'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ActionLabel.equip': ['shattered', 'items.equipableitem.ac_equip'],
  'ActionLabel.unequip': ['shattered', 'items.equipableitem.ac_unequip'],
  'ActionLabel.shatter': ['shattered', 'items.honeypot.ac_shatter'],
  'ActionLabel.set': ['shattered', 'items.artifacts.lloydsbeacon.ac_set'],
  'ActionLabel.return': ['shattered', 'items.artifacts.lloydsbeacon.ac_return'],
  'ActionLabel.read': ['shattered', 'items.scrolls.scroll.ac_read'],
  'ActionLabel.light': ['shattered', 'items.torch.ac_light'],
  'ActionLabel.spectralBlades': {
    from: ['remixed', 'HuntressArmor_ACSpecial'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ActionLabel.moltenEarth': ['remixed', 'MageArmor_ACSpecial'],
  'ActionLabel.smokeBomb': {
    from: ['remixed', 'RogueArmor_ACSpecial'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ActionLabel.heroicLeap': {
    from: ['remixed', 'WarriorArmor_ACSpecial'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ActionLabel.open': ['remixed', 'Bag_ACOpen'],
  'ActionLabel.eat': ['shattered', 'items.food.food.ac_eat'],
  'ActionLabel.mine': ['remixed', 'Pickaxe_ACMine'],
  'ActionLabel.zap': ['shattered', 'items.wands.wand.ac_zap'],
  'ActionLabel.disenchant': ['remixed', 'WandOfMagicMissile_ACDisenchant'],
  'ActionLabel.reforge': ['remixed', 'ShortSword_ACReforge'],
  'ActionLabel.plant': ['shattered', 'plants.plant$seed.ac_plant'],
} satisfies TranslationSources<typeof en>;
