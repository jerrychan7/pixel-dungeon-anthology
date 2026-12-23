// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [['fora a bola de poeira cadáver não e', 'fora, a bola de pó de cadáver não é']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': {
    from: ['shattered', 'items.quest.darkgold.desc'],
    edits: [['na luz do sol,', 'à luz do dia,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': ['remixed', 'DriedRose_Info'],
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [['joalheria', 'joia']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'PhantomFish.name': {
    own: '自译，未经母语者审校',
  },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.noVein': ['remixed', 'Pickaxe_NoVein'],
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': ['remixed', 'Pickaxe_Info'],
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
} satisfies TranslationSources<typeof en>;
