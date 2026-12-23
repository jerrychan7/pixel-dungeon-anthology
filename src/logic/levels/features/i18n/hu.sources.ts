// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': ['remixed', 'Dungeon_DeadEnd'],
  'Sign.tip1': {
    from: ['remixed', 'Dungeon_Tips_0'],
    edits: [
      [
        'Ne becsüld túl az erődet, csak olyan fegyvert és páncélt használj amivel meg is tudsz bírkozni.',
        'Ne becsüld túl az erődet, csak olyan fegyvert és páncélt használj, amivel meg is tudsz birkózni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip2': {
    from: ['remixed', 'Dungeon_Tips_1'],
    edits: [
      [
        'A kazamatában nem minden ajtó látható elsőre. Ha elakadsz próbálj meg rejtett ajtókat keresni.',
        'A kazamatában nem minden ajtó látható elsőre. Ha elakadsz, próbálj meg rejtett ajtókat keresni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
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
  'Sign.tip7': {
    from: ['remixed', 'Dungeon_Tips_6'],
    edits: [
      [
        'Azonosítsd a varázsfőzeteidet és a mágikus tekercseidet amint lehetőséged van rá. Ne hagyd az utolsó pillanatra amikor már szükséged van rá.',
        'Azonosítsd a bájitalaidat és a mágikus tekercseidet, amint lehetőséged van rá. Ne hagyd az utolsó pillanatra, amikor már szükséged van rá.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip8': ['remixed', 'Dungeon_Tips_7'],
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': {
    from: ['remixed', 'Dungeon_Tips_9'],
    edits: [['Ne engedd ki A Tengut!', 'Ne engedd ki Tengut!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip11': {
    from: ['remixed', 'Dungeon_Tips_10'],
    edits: [['Pixel-Bolt! Költs pénz. Élj tovább.', 'Pixel-Bolt! Költs pénzt. Élj tovább.']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip12': {
    from: ['remixed', 'Dungeon_Tips_11'],
    edits: [
      [
        'Amikor egyszerre több szörnnyel harcolsz próbálj meg visszavonulni egy szűk helyre mondjuk egy ajtóba.',
        'Amikor egyszerre több szörnnyel harcolsz, próbálj meg egy ajtó mögé visszavonulni.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': ['remixed', 'Dungeon_Tips_13'],
  'Sign.tip15': ['remixed', 'Dungeon_Tips_14'],
  'Sign.tip16': ['remixed', 'Dungeon_Tips_15'],
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'Amikor egy megbűvölt fegyvert fejlesztesz van rá esély hogy a bűvölet megsemmisül.',
        'Amikor egy megbűvölt fegyvert fejlesztesz, van rá esély, hogy a bűvölet megsemmisül.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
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
