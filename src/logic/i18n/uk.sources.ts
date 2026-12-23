// 每条乌克兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'Badges.new': {
    own: '自译，未经母语者审校',
  },
  'GameQueries.itemGone': {
    own: '自译，未经母语者审校',
  },
  'Journal.wellOfHealth': {
    own: '自译，未经母语者审校',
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
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Journal.wandmaker': {
    own: '自译，未经母语者审校',
  },
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.welcome': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.welcomeBack': {
    own: '自译，未经母语者审校',
  },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': {
    from: ['shattered', 'levels.level$feeling.chasm_desc'],
    edits: [
      ['Ваші ', 'Твої '],
      ['підземеллі', 'підземеллі.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': {
    from: ['shattered', 'levels.level$feeling.grass_desc'],
    edits: [['трав.', 'рослин.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LevelChange.secrets': {
    from: ['shattered', 'levels.level$feeling.secrets_desc'],
    edits: [
      ['ховає ', 'приховує '],
      ['таємниць', 'таємниць.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
} satisfies TranslationSources<typeof en>;
