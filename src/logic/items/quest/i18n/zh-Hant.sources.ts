// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      ['屍塵', '屍骨灰燼'],
      ['而您', '而你'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      ['澤(', '澤（'],
      ['樣)', '樣）'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [['。 ', '。']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [['您周', '你周']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
  'DriedRose.info': ['remixed', 'DriedRose_Info'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.potions.potionofinvisibility.invisible'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.info': ['remixed', 'Pickaxe_Info'],
} satisfies TranslationSources<typeof en>;
