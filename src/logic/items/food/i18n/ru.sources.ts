// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'ChargrilledMeat.name': ['shattered', 'items.food.chargrilledmeat.name'],
  'ChargrilledMeat.info': ['shattered', 'items.food.chargrilledmeat.desc'],
  'Food.eaten': ['shattered', 'items.food.food.eat_msg'],
  'Food.name': ['shattered', 'items.food.food.name'],
  'Food.info': ['shattered', 'items.food.food.desc'],
  'FrozenCarpaccio.name': ['shattered', 'items.food.frozencarpaccio.name'],
  'FrozenCarpaccio.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [
      ['Вы видите,', 'Ты видишь,'],
      ['ваши', 'твои'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'FrozenCarpaccio.harden': {
    from: ['shattered', 'items.food.frozencarpaccio.hard'],
    edits: [
      ['Вы чувствуете, что ваша', 'Ты чувствуешь, как твоя'],
      ['затвердела!', 'твердеет!'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'FrozenCarpaccio.refresh': ['shattered', 'items.food.frozencarpaccio.refresh'],
  'FrozenCarpaccio.better': {
    from: ['shattered', 'items.food.frozencarpaccio.better'],
    edits: [['Вы чувствуете себя', 'Тебе стало']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'FrozenCarpaccio.info': ['shattered', 'items.food.frozencarpaccio.desc'],
  'MysteryMeat.name': ['shattered', 'items.food.mysterymeat.name'],
  'MysteryMeat.eaten': ['shattered', 'items.food.mysterymeat.eat_msg'],
  'MysteryMeat.hot': ['shattered', 'items.food.mysterymeat.hot'],
  'MysteryMeat.legs': {
    from: ['shattered', 'items.food.mysterymeat.legs'],
    edits: [
      ['Вы', 'Ты'],
      ['чувствуете', 'чувствуешь'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MysteryMeat.notWell': {
    from: ['shattered', 'items.food.mysterymeat.not_well'],
    edits: [['Вы чувствуете себя не очень хорошо.', 'Тебе нехорошо.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MysteryMeat.stuffed': {
    from: ['shattered', 'items.food.mysterymeat.stuffed'],
    edits: [['Вы наелись.', 'В тебя больше не лезет.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MysteryMeat.info': {
    from: ['shattered', 'items.food.mysterymeat.desc'],
    edits: [['Ешьте', 'Ешь']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'OverpricedRation.name': ['remixed', 'OverpricedRation_Name'],
  'OverpricedRation.eaten': ['shattered', 'items.food.pasty$fishleftover.eat_msg'],
  'OverpricedRation.info': {
    from: ['remixed', 'OverpricedRation_Info'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用；按术语表统一用词',
    edits: [['обычный сухпаёк', 'обычный рацион пищи']],
  },
  'Pasty.name': ['shattered', 'items.food.pasty.name'],
  'Pasty.info': {
    from: ['remixed', 'Pasty_Info'],
    edits: [['Корнуоллский', 'корнуоллский']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
} satisfies TranslationSources<typeof en>;
