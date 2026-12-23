// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': ['remixed', 'Dungeon_Tips_0'],
  'Sign.tip2': ['remixed', 'Dungeon_Tips_1'],
  'Sign.tip3': { own: '自译，未经母语者审校' },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': {
    from: ['remixed', 'Dungeon_Tips_4'],
    edits: [['Óvakodj a Masszától!', 'Óvakodj a Ragacstól!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [
      [
        'Pxel-Bolt - minden ami a sikeres kalandozáshoz kell!',
        'Pixel-Bolt – minden, ami a sikeres kalandhoz kell!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip7': ['remixed', 'Dungeon_Tips_6'],
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': {
    from: ['remixed', 'Dungeon_Tips_9'],
    edits: [['Ne engedd ki A Tengut!', 'Ne engedd ki Tengut!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip11': ['remixed', 'Dungeon_Tips_10'],
  'Sign.tip12': ['remixed', 'Dungeon_Tips_11'],
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': ['remixed', 'Dungeon_Tips_13'],
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': ['remixed', 'Dungeon_Tips_15'],
  'Sign.tip17': ['remixed', 'Dungeon_Tips_16'],
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': ['remixed', 'Dungeon_Tips_19'],
  'Sign.tip21': ['remixed', 'Dungeon_Tips_20'],
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['shattered', 'levels.level.chasm_name'],
  'Chasm.yes': ['shattered', 'levels.features.chasm.yes'],
  'Chasm.no': ['shattered', 'levels.features.chasm.no'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      [
        'Tényleg beleakarsz ugorni? Meg is halhatsz.',
        'Tényleg le akarsz ugrani a szakadékba? Valószínűleg belehalsz.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Chasm.onDeath': ['shattered', 'levels.features.chasm.ondeath'],
  'AlchemyPot.selectSeed': {
    from: ['remixed', 'AlchemyPot_SelectSeed'],
    edits: [['Válaszd ki a magot a dobáshoz', 'Válaszd ki a bedobandó magot']],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
