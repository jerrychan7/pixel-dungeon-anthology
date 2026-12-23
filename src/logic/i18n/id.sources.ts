// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': { own: '自译，未经母语者审校' },
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['Medali super baru: %s', 'Lencana super baru: {badge}']],
    reason: '对照英文订正并统一术语',
  },
  'Badges.new': { own: '自译，未经母语者审校' },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['sumur kesehatan', 'Sumur Kesehatan']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['sumur pengetahuan', 'Sumur Pengetahuan']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': { own: '自译，未经母语者审校' },
  'Journal.garden': {
    from: ['shattered', 'journal.notes$landmark.garden'],
    edits: [['taman', 'Taman']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.statue': { own: '自译，未经母语者审校' },
  'Journal.ghost': {
    from: ['shattered', 'actors.mobs.npcs.ghost.name'],
    edits: [['hantu', 'Hantu']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.wandmaker': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['pembuat tongkat sihir', 'Pembuat tongkat tua']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.troll': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['pandai', 'Pandai']],
    reason: '对照英文订正并统一术语',
  },
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['imp', 'Imp']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.welcome': {
    from: ['remixed', 'GameScene_Welcome'],
    edits: [['ditingkat %d dari Remixed', 'di lantai {depth} Pixel']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.welcomeBack': {
    from: ['remixed', 'GameScene_WelcomeBack'],
    edits: [['ditingkat %ddari Remixed', 'di lantai {depth} Pixel']],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [
      [
        'Hati-hati, karena Dungeon akan lebih berbahaya',
        'Berhati-hatilah, dungeon lebih berbahaya lagi',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.chasm': {
    from: ['shattered', 'levels.level$feeling.chasm_desc'],
    edits: [
      ['Langkahmu bergema di sepanjang terungku.', 'Langkah kakimu bergema di seluruh dungeon.'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.water': {
    from: ['remixed', 'GameScene_Water'],
    edits: [
      [
        'Anda mendengar air bercipratan di sekitar Anda.',
        'Kamu mendengar percikan air di sekitarmu.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'LevelChange.grass': { own: '自译，未经母语者审校' },
  'LevelChange.secrets': {
    from: ['shattered', 'levels.level$feeling.secrets_desc'],
    edits: [
      [
        'Hawa-hawanya lantai ini menyembunyikan',
        'Suasananya mengisyaratkan bahwa lantai ini menyimpan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
