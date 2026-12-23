// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': {
    from: ['shattered', 'items.food.chargrilledmeat.desc'],
    edits: [['같다.', '같습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Food.eaten': {
    from: ['shattered', 'items.food.food.eat_msg'],
    edits: [['맛있었다!', '맛있었습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': ['shattered', 'items.food.food.desc'],
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['보았다!', '보았습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'FrozenCarpaccio.harden': {
    from: ['shattered', 'items.food.frozencarpaccio.hard'],
    edits: [['느꼈다!', '느꼈습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'FrozenCarpaccio.refresh': ['shattered', 'items.food.frozencarpaccio.refresh'],
  'FrozenCarpaccio.better': {
    from: ['shattered', 'items.food.frozencarpaccio.better'],
    edits: [['나아졌다!', '나아졌습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'FrozenCarpaccio.info': ['shattered', 'items.food.frozencarpaccio.desc'],
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': {
    from: ['shattered', 'items.food.mysterymeat.eat_msg'],
    edits: [['났다.', '났습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [['없다!', '없습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MysteryMeat.notWell': {
    from: ['shattered', 'items.food.mysterymeat.not_well'],
    edits: [['아픈것 같다.', '아픈 것 같습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MysteryMeat.stuffed': {
    from: ['shattered', 'items.food.mysterymeat.stuffed'],
    edits: [['막혔다.', '막혔습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MysteryMeat.info': ['shattered', 'items.food.mysterymeat.desc'],
  'OverpricedRation.name': ['remixed', 'OverpricedRation_Name'],
  'OverpricedRation.eaten': {
    from: ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
    edits: [['났다.', '났습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'OverpricedRation.info': {
    from: ['remixed', 'OverpricedRation_Info'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用；按术语表统一用词',
    edits: [['비상 식량과', '비상식량과']],
  },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': {
    from: ['remixed', 'Pasty_Info'],
    edits: [['파스티이다.', '패스티입니다.']],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
} satisfies TranslationSources<typeof en>;
