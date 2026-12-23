// 每条Ελληνικά出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': {
    from: ['shattered', 'badges.endorsed'],
    edits: [['Παράσημο: %s.', 'Το παράσημο επιβεβαιώθηκε: {badge}']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['έμβλημα: %s', 'παράσημο: {badge}']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Badges.new': {
    from: ['remixed', 'Badges_Info3'],
    edits: [['έμβλημα: %s', 'παράσημο: {badge}']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['π', 'Π']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['π', 'Π']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['shattered', 'levels.level.alchemy_name'],
  'Journal.garden': {
    from: ['shattered', 'journal.notes$landmark.garden'],
    edits: [['κ', 'Κ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Journal.statue': {
    from: ['shattered', 'actors.mobs.statue.name'],
    edits: [['κ', 'Κ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Journal.ghost': {
    from: ['shattered', 'actors.mobs.npcs.ghost.name'],
    edits: [['θ', 'Θ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Journal.wandmaker': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['γ', 'Γ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Journal.troll': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['τ', 'Τ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['φ', 'Φ']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': {
    from: ['shattered', 'levels.level$feeling.secrets_desc'],
    edits: [['το επίπεδο', 'αυτός ο όροφος']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
