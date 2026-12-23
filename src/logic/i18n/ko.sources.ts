// 每条韩语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badges.endorsed': {
    from: ['remixed', 'Badges_Info1'],
    edits: [['%s', '{badge}']],
    reason: '取自 remixed 的 Badges_Info1，去掉仓库译文首尾的空格',
  },
  'Badges.newSuper': ['remixed', 'Badges_Info2'],
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['회복의 우물', '체력의 우물']],
    reason: '按术语表统一用词',
  },
  'Journal.wellOfAwareness': ['shattered', 'journal.notes$landmark.well_of_awareness'],
  'Journal.wellOfTransmutation': ['remixed', 'Journal_WellTransmut'],
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['remixed', 'Journal_Alchemy'],
  'Journal.garden': ['shattered', 'journal.notes$landmark.garden'],
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Journal.wandmaker': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': ['shattered', 'actors.mobs.npcs.imp.name'],
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
