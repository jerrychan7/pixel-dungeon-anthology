// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': { own: '原译文不能直接用；自译，未经母语者审校' },
  'DarkGold.name': {
    from: ['shattered', 'items.quest.darkgold.name'],
    edits: [['di oro', "d'oro"]],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': {
    from: ['remixed', 'RatSkull_Name'],
    edits: [['Teschio', 'teschio']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
} satisfies TranslationSources<typeof en>;
