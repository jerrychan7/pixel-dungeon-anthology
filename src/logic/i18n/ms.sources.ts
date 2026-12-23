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
  'Journal.statue': ['remixed', 'Journal_Statue'],
  'Journal.ghost': {
    from: ['remixed', 'Journal_Ghost'],
    edits: [['sedu', 'sedih']],
    reason: 'sedu 是抽泣，不是难过',
  },
  'Journal.wandmaker': ['remixed', 'Journal_Wandmaker'],
  'Journal.troll': ['remixed', 'Journal_Troll'],
  'Journal.imp': ['remixed', 'Journal_Imp'],
  'LevelChange.welcome': {
    from: ['remixed', 'GameScene_Welcome'],
    edits: [['%d Remixed', '{depth} Pixel']],
    reason: '来源写的是它自己的游戏名',
  },
  'LevelChange.welcomeBack': {
    from: ['remixed', 'GameScene_WelcomeBack'],
    edits: [['%d Remixed', '{depth} Pixel']],
    reason: '来源写的是它自己的游戏名',
  },
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [['semakin merbahaya diwaktu', 'lebih berbahaya lagi pada waktu']],
    reason: 'berbahaya 拼成了 merbahaya；介词 di 应分写',
  },
  'LevelChange.chasm': ['remixed', 'GameScene_Chasm'],
  'LevelChange.water': {
    from: ['remixed', 'GameScene_Water'],
    edits: [['disekitar', 'di sekitar']],
    reason: '大小写、标点照英文',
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
    reason: 'lantai 是地板，地城层用 aras',
  },
} satisfies TranslationSources<typeof en>;
