// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': {
    from: ['shattered', 'items.food.chargrilledmeat.desc'],
    edits: [
      ['まとも', 'なかなか上等'],
      ['なってきた', '見える'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [
      ['彩りを添える', '特別な'],
      ['なに', '何'],
      ['乾燥', '干し'],
      ['、いくつかの', 'や'],
      ['…こんな', 'といった'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'FrozenCarpaccio.refresh': ['shattered', 'items.food.frozencarpaccio.refresh'],
  'FrozenCarpaccio.better': ['shattered', 'items.food.frozencarpaccio.better'],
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
  'FrozenCarpaccio.harden': ['shattered', 'items.food.frozencarpaccio.hard'],
  'FrozenCarpaccio.info': ['shattered', 'items.food.frozencarpaccio.desc'],
  'Pasty.info': ['remixed', 'Pasty_Info'],
} satisfies TranslationSources<typeof en>;
