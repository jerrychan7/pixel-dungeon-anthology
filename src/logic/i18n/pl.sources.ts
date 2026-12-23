// 每条俄语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badges.endorsed': {
    own: '自译，未经母语者审校',
  },
  'Badges.newSuper': {
    own: '自译，未经母语者审校',
  },
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': {
    own: '自译，未经母语者审校',
  },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['studnia', 'Studnia']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Journal.wellOfAwareness': {
    own: '自译，未经母语者审校',
  },
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': {
    own: '自译，未经母语者审校',
  },
  'Journal.alchemy': ['shattered', 'levels.level.alchemy_name'],
  'Journal.garden': {
    own: '自译，未经母语者审校',
  },
  'Journal.statue': {
    own: '自译，未经母语者审校',
  },
  'Journal.ghost': {
    own: '自译，未经母语者审校',
  },
  'Journal.wandmaker': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['stary', 'Stary']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Journal.troll': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['troll', 'Troll']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['ambitny', 'Ambitny']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LevelChange.welcome': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.welcomeBack': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.nightMode': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.chasm': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
