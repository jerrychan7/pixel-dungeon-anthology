// 每条匈牙利语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': {
    from: ['shattered', 'badges.endorsed'],
    edits: [['Medált szereztél: %s.', 'Medál elismerve: {badge}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['Új szuper kitűző: %s', 'Új szupermedál: {badge}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badges.new': {
    from: ['remixed', 'Badges_Info3'],
    edits: [['Új kitűző: %s', 'Új medál: {badge}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['gyógykút', 'Gyógykút']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['éberség kútja', 'Éberség kútja']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.wellOfTransmutation': {
    from: ['remixed', 'Journal_WellTransmut'],
    edits: [['Az Átalakulás Kútja', 'Átalakulás kútja']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['shattered', 'levels.level.alchemy_name'],
  'Journal.garden': {
    from: ['shattered', 'journal.notes$landmark.garden'],
    edits: [['kert', 'Kert']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.statue': {
    from: ['shattered', 'actors.mobs.statue.name'],
    edits: [['élő szobor', 'Élő szobor']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.ghost': {
    from: ['shattered', 'actors.mobs.npcs.ghost.name'],
    edits: [['bánatos kísértet', 'Bánatos kísértet']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.wandmaker': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['öreg pálcakészítő', 'Öreg pálcakészítő']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.troll': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['troll kovács', 'Troll kovács']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['nagyravágyó kobold', 'Becsvágyó kisördög']],
    reason: '对照英文改正，未经母语者审校',
  },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [
      [
        'Légy óvatos, mert a kripta éjszaka még veszélyesebb!',
        'Légy óvatos, mert a kazamata éjszaka még veszélyesebb!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LevelChange.chasm': {
    from: ['shattered', 'levels.level$feeling.chasm_desc'],
    edits: [
      ['A lépteid visszhangja átjárja a kazamatákat.', 'A lépteid visszhangoznak a kazamatában.'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
