// 每条Italiano出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Badges.newSuper': ['remixed', 'Badges_Info2'],
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['pozzo', 'Pozzo']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['pozzo', 'Pozzo']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.wellOfTransmutation': {
    from: ['remixed', 'Journal_WellTransmut'],
    edits: [['di Trasmutazione', 'della trasmutazione']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Journal.garden': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Journal.statue': {
    from: ['shattered', 'actors.mobs.statue.name'],
    edits: [['statua', 'Statua']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.ghost': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Journal.wandmaker': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Journal.troll': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Journal.imp': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
