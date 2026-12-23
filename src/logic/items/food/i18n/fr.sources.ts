// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
  'Food.eaten': {
    from: ['shattered', 'items.food.food.eat_msg'],
    edits: [['nte ', 'nte ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [['e magnifique ', "'extraordinaire "]],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['es ', 'es ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'FrozenCarpaccio.harden': {
    from: ['shattered', 'items.food.frozencarpaccio.hard'],
    edits: [['r ', 'r ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'FrozenCarpaccio.refresh': {
    from: ['shattered', 'items.food.frozencarpaccio.refresh'],
    edits: [[' ', ' ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'FrozenCarpaccio.better': {
    from: ['shattered', 'items.food.frozencarpaccio.better'],
    edits: [['x ', 'x ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'FrozenCarpaccio.info': ['shattered', 'items.food.frozencarpaccio.desc'],
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': {
    from: ['shattered', 'items.food.mysterymeat.hot'],
    edits: [[" ! C'est chaud ", " ! C'est chaud "]],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [['es ', 'es ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': ['shattered', 'items.food.mysterymeat.stuffed'],
  'MysteryMeat.info': {
    from: ['shattered', 'items.food.mysterymeat.desc'],
    edits: [['ls ', 'ls ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'OverpricedRation.name': ['remixed', 'OverpricedRation_Name'],
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': {
    from: ['remixed', 'OverpricedRation_Info'],
    edits: [
      ['Ca ressemble à une ration normale', 'Ça ressemble à une ration de nourriture ordinaire,'],
    ],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
