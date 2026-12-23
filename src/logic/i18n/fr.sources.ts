// 每条法语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badges.endorsed': {
    from: ['shattered', 'badges.endorsed'],
    edits: [[' : %s', ' : {badge}']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [
      [' : %s', ' : {badge}'],
      ['Nouvelle super médaille', 'Nouveau super badge'],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Badges.new': {
    from: ['remixed', 'Badges_Info3'],
    edits: [
      [' : %s', ' : {badge}'],
      ['Nouvelle médaille', 'Nouveau badge'],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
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
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [['Soyez prudent,', 'Prudence,']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': {
    from: ['shattered', 'levels.level$feeling.secrets_desc'],
    edits: [['ce niveau', 'cet étage']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
} satisfies TranslationSources<typeof en>;
