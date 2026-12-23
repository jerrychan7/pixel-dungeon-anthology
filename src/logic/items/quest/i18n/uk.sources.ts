// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': {
    from: ['shattered', 'items.quest.corpsedust.name'],
    edits: [['прах', 'пил']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'CorpseDust.info': {
    own: '自译，未经母语者审校',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    own: '自译，未经母语者审校',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': {
    own: '自译，未经母语者审校',
  },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [
      ['а також ', 'і '],
      ['їх творіння ', 'з їхніх більших творінь '],
      ['маленькі ', ''],
      [
        'ювелірні вироби, чи, можливо, якесь посвідчення особи. ',
        'прикраси, а може, якісь посвідчення. ',
      ],
      ['- ', '— '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PhantomFish.name': {
    own: '自译，未经母语者审校',
  },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['Ви бачите, як ваші ', 'Твої ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'PhantomFish.info': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.noVein': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.name': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.info': {
    own: '自译，未经母语者审校',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
