// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
  'Food.eaten': {
    from: ['shattered', 'items.food.food.eat_msg'],
    edits: [['錯!', '錯！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': {
    from: ['shattered', 'items.food.food.desc'],
    edits: [['西:', '西：']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'FrozenCarpaccio.refresh': {
    from: ['shattered', 'items.food.frozencarpaccio.refresh'],
    edits: [['爽!', '爽！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'FrozenCarpaccio.better': {
    from: ['shattered', 'items.food.frozencarpaccio.better'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': {
    from: ['shattered', 'items.food.mysterymeat.hot'],
    edits: [
      ['喔!', '喔！'],
      ['死!', '死！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MysteryMeat.notWell': ['shattered', 'items.food.mysterymeat.not_well'],
  'MysteryMeat.stuffed': {
    from: ['shattered', 'items.food.mysterymeat.stuffed'],
    edits: [['脹氣', '吃得太撐']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MysteryMeat.info': {
    from: ['shattered', 'items.food.mysterymeat.desc'],
    edits: [
      ['非供即', ''],
      ['，應充分調理。', '用風險自負！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'OverpricedRation.name': ['remixed', 'OverpricedRation_Name'],
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': {
    from: ['remixed', 'OverpricedRation_Info'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'FrozenCarpaccio.harden': {
    from: ['shattered', 'items.food.frozencarpaccio.hard'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'FrozenCarpaccio.info': ['shattered', 'items.food.frozencarpaccio.desc'],
  'Pasty.info': {
    from: ['remixed', 'Pasty_Info'],
    edits: [
      ['康沃爾餡餅', '康瓦爾肉餡餅'],
      ['裏面', '裡面'],
      ['土豆', '馬鈴薯'],
    ],
    reason: '按术语表统一称呼和写法',
  },
} satisfies TranslationSources<typeof en>;
