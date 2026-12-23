// 每条德语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badges.endorsed': ['shattered', 'badges.endorsed'],
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['Neue Super Medaille', 'Neues Super-Abzeichen']],
    reason: '按术语对照表统一叫法',
  },
  'Badges.new': {
    from: ['remixed', 'Badges_Info3'],
    edits: [['Neue Medaille', 'Neues Abzeichen']],
    reason: '按术语对照表统一叫法',
  },
  'GameQueries.itemGone': {
    own: '自译，未经母语者审校',
  },
  'Journal.wellOfHealth': ['shattered', 'journal.notes$landmark.well_of_health'],
  'Journal.wellOfAwareness': ['shattered', 'journal.notes$landmark.well_of_awareness'],
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': {
    own: '自译，未经母语者审校',
  },
  'Journal.alchemy': ['remixed', 'Journal_Alchemy'],
  'Journal.garden': ['shattered', 'journal.notes$landmark.garden'],
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Journal.wandmaker': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': ['shattered', 'actors.mobs.npcs.imp.name'],
  'LevelChange.welcome': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.welcomeBack': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': {
    from: ['shattered', 'levels.level$feeling.chasm_desc'],
    edits: [['as', 'en']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': {
    from: ['shattered', 'levels.level$feeling.grass_desc'],
    edits: [
      ['Ein beißender Geruch von Vegetation liegt', 'Der Geruch von Vegetation liegt schwer'],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
