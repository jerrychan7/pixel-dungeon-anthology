// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': {
    from: ['remixed', 'Badges_Info1'],
    edits: [['Medali yang sudah didapat: %s', 'Lencana yang sudah didapat: {badge}']],
    reason: 'badge 全书叫 lencana',
  },
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['Medali super baru: %s', 'Lencana super baru: {badge}']],
    reason: 'badge 全书叫 lencana',
  },
  'Badges.new': {
    from: ['remixed', 'Badges_Info3'],
    edits: [['Medali baru: %s', 'Lencana baru: {badge}']],
    reason: 'badge 全书叫 lencana',
  },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['sumur kesehatan', 'Sumur Kesehatan']],
    reason: '首字母大写',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['sumur pengetahuan', 'Sumur Pengetahuan']],
    reason: '首字母大写',
  },
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['shattered', 'levels.level.alchemy_name'],
  'Journal.garden': {
    from: ['remixed', 'Journal_Garden'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Journal.statue': {
    from: ['remixed', 'Journal_Statue'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Journal.ghost': {
    from: ['remixed', 'Journal_Ghost'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Journal.wandmaker': {
    from: ['remixed', 'Journal_Wandmaker'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Journal.troll': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['pandai', 'Pandai']],
    reason: '首字母大写',
  },
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['imp', 'Imp']],
    reason: '首字母大写',
  },
  'LevelChange.welcome': {
    from: ['remixed', 'GameScene_Welcome'],
    edits: [['ditingkat %d dari Remixed', 'di lantai {depth} Pixel']],
    reason: '来源写的是它自己的游戏名',
  },
  'LevelChange.welcomeBack': {
    from: ['remixed', 'GameScene_WelcomeBack'],
    edits: [['ditingkat %ddari Remixed', 'di lantai {depth} Pixel']],
    reason: '来源写的是它自己的游戏名',
  },
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [
      [
        'Hati-hati, karena Dungeon akan lebih berbahaya',
        'Berhati-hatilah, dungeon lebih berbahaya lagi',
      ],
    ],
    reason: '改顺',
  },
  'LevelChange.chasm': {
    from: ['remixed', 'GameScene_Chasm'],
    edits: [['Anda bergema melintasi di Dungeon.', 'kakimu bergema di seluruh dungeon.']],
    reason: '称呼统一成 kamu、aku',
  },
  'LevelChange.water': {
    from: ['remixed', 'GameScene_Water'],
    edits: [
      [
        'Anda mendengar air bercipratan di sekitar Anda.',
        'Kamu mendengar percikan air di sekitarmu.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'LevelChange.grass': {
    from: ['remixed', 'GameScene_Grass'],
    edits: [['Bau dari tumbuhan tebal', 'Aroma tumbuhan terasa pekat']],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'LevelChange.secrets': {
    from: ['remixed', 'GameScene_Secrets'],
    edits: [
      [
        'Suasana di sini memberitahu Anda bahwa lantai ini memiliki',
        'Suasananya mengisyaratkan bahwa lantai ini menyimpan',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
} satisfies TranslationSources<typeof en>;
