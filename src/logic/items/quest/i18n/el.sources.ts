// 每条Ελληνικά出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': ['remixed', 'CorpseDust_Info'],
  'DarkGold.name': {
    from: ['shattered', 'items.quest.darkgold.name'],
    edits: [['ψήγματ', 'μετάλλευμ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [
      [
        'οπτικά από τον απλό χρυσό), αλλά επειδή λιώνει υπό το φως της ημέρας. Αυτό τον',
        'από τον απλό χρυσό), αλλά επειδή λιώνει στο φως της ημέρας. Αυτό το',
      ],
    ],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': {
    from: ['shattered', 'items.quest.dwarftoken.name'],
    edits: [['έμβλημα', 'διακριτικό']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'DwarfToken.info': ['shattered', 'items.quest.dwarftoken.desc_old'],
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': ['remixed', 'Pickaxe_NoVein'],
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
} satisfies TranslationSources<typeof en>;
