// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
  'Food.eaten': {
    own: '自译，未经母语者审校',
  },
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [['м’ясо, ', "м'ясо, "]],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['Ви бачите, як ваші ', 'Твої ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'FrozenCarpaccio.harden': {
    own: '自译，未经母语者审校',
  },
  'FrozenCarpaccio.refresh': {
    own: '自译，未经母语者审校',
  },
  'FrozenCarpaccio.better': {
    own: '自译，未经母语者审校',
  },
  'FrozenCarpaccio.info': {
    own: '自译，未经母语者审校',
  },
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': {
    from: ['shattered', 'items.food.mysterymeat.eat_msg'],
    edits: [['мала ', 'мала... ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': {
    own: '自译，未经母语者审校',
  },
  'MysteryMeat.notWell': {
    own: '自译，未经母语者审校',
  },
  'MysteryMeat.stuffed': {
    own: '自译，未经母语者审校',
  },
  'MysteryMeat.info': {
    from: ['shattered', 'items.food.mysterymeat.desc'],
    edits: [['Їжте ', 'Їж ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'OverpricedRation.name': {
    own: '自译，未经母语者审校',
  },
  'OverpricedRation.eaten': {
    own: '自译，未经母语者审校',
  },
  'OverpricedRation.info': ['shattered', 'items.food.smallration.desc'],
  'Pasty.name': {
    own: '自译，未经母语者审校',
  },
  'Pasty.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
