// 每条Esperanto出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': { own: '自译，未经母语者审校；旧译文不用：endorsed 是再次确认' },
  'Badges.newSuper': { own: '自译，未经母语者审校' },
  'Badges.new': { own: '自译，未经母语者审校' },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': ['shattered', 'journal.notes$landmark.well_of_health'],
  'Journal.wellOfAwareness': ['shattered', 'journal.notes$landmark.well_of_awareness'],
  'Journal.wellOfTransmutation': { own: '自译，未经母语者审校' },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['shattered', 'levels.level.alchemy_name'],
  'Journal.garden': ['shattered', 'journal.notes$landmark.garden'],
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Journal.wandmaker': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': ['shattered', 'actors.mobs.npcs.imp.name'],
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': { own: '自译，未经母语者审校' },
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': { own: '自译，未经母语者审校' },
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
