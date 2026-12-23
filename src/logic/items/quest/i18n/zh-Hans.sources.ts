// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': ['remixed', 'CorpseDust_Info'],
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      ['(', '（'],
      [')', '）'],
    ],
    reason: '标点统一成中文写法',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': ['remixed', 'DriedRose_Info'],
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译：三家没有这句英文的现成译文' },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [['到你的', '到自己的']],
    reason: '通用句全项目统一说法',
  },
  'PhantomFish.info': { own: '自译：三家没有这句英文的现成译文' },
  'Pickaxe.noVein': ['espd', 'items.quest.pickaxe.no_vein'],
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': ['remixed', 'Pickaxe_Info'],
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': {
    from: ['remixed', 'RatSkull_Info'],
    edits: [['了', '了。']],
    reason: '原译句末缺句号',
  },
} satisfies TranslationSources<typeof en>;
