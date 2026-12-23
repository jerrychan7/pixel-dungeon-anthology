// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': {
    from: ['shattered', 'items.food.chargrilledmeat.name'],
    edits: [['tierna', 'a la brasa']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': ['shattered', 'items.food.food.desc'],
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'FrozenCarpaccio.harden': ['shattered', 'items.food.frozencarpaccio.hard'],
  'FrozenCarpaccio.refresh': ['shattered', 'items.food.frozencarpaccio.refresh'],
  'FrozenCarpaccio.better': ['shattered', 'items.food.frozencarpaccio.better'],
  'FrozenCarpaccio.info': ['shattered', 'items.food.frozencarpaccio.desc'],
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': ['shattered', 'items.food.mysterymeat.legs'],
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': ['remixed', 'OverpricedRation_Name'],
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': {
    from: ['remixed', 'OverpricedRation_Info'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': {
    from: ['remixed', 'Pasty_Info'],
    edits: [
      ['Esto es una autentica empanada', 'Esta es una auténtica empanada de Cornualles'],
      ['relleno de carne', 'relleno de carne de res'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
} satisfies TranslationSources<typeof en>;
