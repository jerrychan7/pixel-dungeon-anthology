// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [['Warum auch immer,', 'Irgendwie']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': {
    from: ['remixed', 'DriedRose_Info'],
    edits: [
      [
        'se Rose ist schon sehr lange vertrocknet, trotzdem hat sie seltsamerweise noch alle Blüten',
        ' Rose ist längst vertrocknet, hat aber irgendwie noch alle Blütenblätter',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [
      [
        'einige ihrer größten Kreationen trugen diese kleinen Metallstücke mit unbekanntem Verwendungszweck mit sich. Vielleicht ist das Schmuck, oder eine Art Ausweis? Zwerge sind und bleiben eigenartig',
        'manche ihrer größeren Schöpfungen tragen diese kleinen Metallstücke unbekannten Zwecks bei sich. Vielleicht sind sie Schmuck oder eine Art Ausweis. Zwerge sind ein seltsames Volk',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'PhantomFish.name': {
    own: '自译，未经母语者审校',
  },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': {
    own: '自译，未经母语者审校',
  },
  'Pickaxe.noVein': {
    from: ['remixed', 'Pickaxe_NoVein'],
    edits: [['Goldader in d', 'Dunkelgold-Ader in dein']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': {
    from: ['remixed', 'Pickaxe_Info'],
    edits: [
      [
        'Dies ist ein großes und stabiles Werkzeug, um Steine zu zerbrechen. Es kann auch als Waffe genutzt werd',
        'Ein großes, stabiles Werkzeug zum Zerschlagen von Gestein. Wahrscheinlich lässt es sich auch als Waffe benutz',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': ['remixed', 'RatSkull_Info'],
} satisfies TranslationSources<typeof en>;
