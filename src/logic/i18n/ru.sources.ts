// 每条俄语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badges.endorsed': ['shattered', 'badges.endorsed'],
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['Новый суперзначок:', 'Новая супермедаль:']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Badges.new': {
    from: ['remixed', 'Badges_Info3'],
    edits: [['Новый значок:', 'Новая медаль:']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['источник жизни', 'источник здоровья']],
    reason: '按术语表统一用词',
  },
  'Journal.wellOfAwareness': ['shattered', 'journal.notes$landmark.well_of_awareness'],
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': { own: '按译名表（remixed:Journal_Alchemy），未经母语者审校' },
  'Journal.garden': {
    from: ['shattered', 'journal.notes$landmark.garden'],
    edits: [['тайный ', '']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Journal.wandmaker': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': ['shattered', 'actors.mobs.npcs.imp.name'],
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': {
    from: ['shattered', 'levels.level$feeling.chasm_desc'],
    edits: [['Ваши', 'Твои']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': {
    from: ['shattered', 'levels.level$feeling.secrets_desc'],
    edits: [
      ['вам,', 'тебе,'],
      ['этом уровне', 'этом этаже'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
} satisfies TranslationSources<typeof en>;
