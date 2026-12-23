// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [['cadavérique', "d'os"]],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': {
    from: ['remixed', 'DriedRose_Info'],
    edits: [
      [
        'est fanée depuis longtemps, mais elle a réussi à garder toutes ses pétales',
        'a séché depuis longtemps, mais elle a gardé tous ses pétales on ne sait comment',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [['ur', 'urs']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PhantomFish.name': {
    own: '自译，未经母语者审校',
  },
  'PhantomFish.invisible': {
    from: ['shattered', 'items.food.frozencarpaccio.invis'],
    edits: [['es ', 'es ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PhantomFish.info': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [["e veine de minerai d'or noir", " filon d'or sombre"]],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': {
    from: ['remixed', 'Pickaxe_Info'],
    edits: [
      [
        "C'est un outil grand et robuste fait pour casser la pierre. Il pourrait peut-êtr",
        'Un outil grand et robuste pour casser la roche. Il pourrait sans dout',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': {
    from: ['remixed', 'RatSkull_Info'],
    edits: [['sur', 'à']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
