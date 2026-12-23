// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': {
    from: ['shattered', 'items.food.food.name'],
    edits: [['matransion', 'matranson']],
    reason: '拼写错误（matransion）',
  },
  'Food.info': ['shattered', 'items.food.food.desc'],
  'FrozenCarpaccio.name': {
    from: ['shattered', 'items.food.frozencarpaccio.name'],
    edits: [['Fryst carpaccio', 'fryst carpaccio']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'FrozenCarpaccio.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'FrozenCarpaccio.harden': ['shattered', 'items.food.frozencarpaccio.hard'],
  'FrozenCarpaccio.refresh': {
    from: ['shattered', 'items.food.frozencarpaccio.refresh'],
    edits: [['Att fräscha upp!', 'Uppfriskande!']],
    reason: '英文是“清爽！”，原译作“去清新一下！”',
  },
  'FrozenCarpaccio.better': ['shattered', 'items.food.frozencarpaccio.better'],
  'FrozenCarpaccio.info': { own: '自译，未经母语者审校' },
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': {
    from: ['shattered', 'items.food.mysterymeat.hot'],
    edits: [['Oh det är varmt!', 'Oj, vad det är varmt!']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'MysteryMeat.legs': ['shattered', 'items.food.mysterymeat.legs'],
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': { own: '自译，未经母语者审校' },
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': ['shattered', 'items.food.smallration.desc'],
  'Pasty.name': { own: '自译，未经母语者审校' },
  'Pasty.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
