// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': ['shattered', 'badges.endorsed'],
  'Badges.newSuper': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Journal.wellOfAwareness': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Journal.garden': {
    from: ['shattered', 'journal.notes$landmark.garden'],
    edits: [['tuin', 'Tuin']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.statue': {
    from: ['shattered', 'actors.mobs.statue.name'],
    edits: [['levend', 'Levend']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.ghost': {
    from: ['shattered', 'actors.mobs.npcs.ghost.name'],
    edits: [['droevige', 'Droevige']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.wandmaker': { own: '按术语对照表统一用词，和上游译法不同；自译，未经母语者审校' },
  'Journal.troll': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['trollensmid', 'Trollensmid']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Journal.imp': { own: '原译文不能直接用；自译，未经母语者审校' },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
