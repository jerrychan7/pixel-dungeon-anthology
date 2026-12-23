// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': ['remixed', 'Badges_Info1'],
  'Badges.newSuper': ['remixed', 'Badges_Info2'],
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': ['remixed', 'Journal_WellHealt'],
  'Journal.wellOfAwareness': ['remixed', 'Journal_WellAwareness'],
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['remixed', 'Journal_Alchemy'],
  'Journal.garden': ['remixed', 'Journal_Garden'],
  'Journal.statue': {
    from: ['remixed', 'ArmoredStatue_Name'],
    edits: [['patung', 'Patung']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.ghost': {
    from: ['remixed', 'Ghost_Name'],
    edits: [['hantu sedu', 'Hantu sedih']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.wandmaker': {
    from: ['remixed', 'WandMaker_Name'],
    edits: [['pembuat', 'Pembuat']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.troll': {
    from: ['remixed', 'Blacksmith_Name'],
    edits: [['tukang', 'Tukang']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.imp': {
    from: ['remixed', 'ImpShopkeeper_Name'],
    edits: [['momok', 'Imp']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.welcome': {
    from: ['remixed', 'GameScene_Welcome'],
    edits: [['%d Remixed', '{depth} Pixel']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.welcomeBack': {
    from: ['remixed', 'GameScene_WelcomeBack'],
    edits: [['%d Remixed', '{depth} Pixel']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [['semakin merbahaya diwaktu', 'lebih berbahaya lagi pada waktu']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.chasm': ['remixed', 'GameScene_Chasm'],
  'LevelChange.water': {
    from: ['remixed', 'GameScene_Water'],
    edits: [['disekitar', 'di sekitar']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.grass': ['remixed', 'GameScene_Grass'],
  'LevelChange.secrets': {
    from: ['remixed', 'GameScene_Secrets'],
    edits: [
      [
        'Suasana di sini menunjukkan lantai ini ada tersimpan',
        'Suasananya membayangkan bahawa aras ini menyimpan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
