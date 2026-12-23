// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Badges.endorsed': ['Badges', 'displayBadge()'],
  'Badges.newSuper': ['Badges', 'displayBadge()', 1],
  'Badges.new': ['Badges', 'displayBadge()', 2],
  'GameQueries.itemGone': { own: '本项目加的：界面拿着的物品编号失效时显示，原版没有' },
  'Journal.wellOfHealth': ['Journal', 'WELL_OF_HEALTH'],
  'Journal.wellOfAwareness': ['Journal', 'WELL_OF_AWARENESS'],
  'Journal.wellOfTransmutation': ['Journal', 'WELL_OF_TRANSMUTATION'],
  'Journal.sacrificialFire': ['Journal', 'SACRIFICIAL_FIRE'],
  'Journal.alchemy': ['Journal', 'ALCHEMY'],
  'Journal.garden': ['Journal', 'GARDEN'],
  'Journal.statue': ['Journal', 'STATUE'],
  'Journal.ghost': ['Journal', 'GHOST'],
  'Journal.wandmaker': ['Journal', 'WANDMAKER'],
  'Journal.troll': ['Journal', 'TROLL'],
  'Journal.imp': ['Journal', 'IMP'],
  'LevelChange.welcome': ['scenes/GameScene', 'TXT_WELCOME'],
  'LevelChange.welcomeBack': ['scenes/GameScene', 'TXT_WELCOME_BACK'],
  'LevelChange.nightMode': ['scenes/GameScene', 'TXT_NIGHT_MODE'],
  'LevelChange.chasm': ['scenes/GameScene', 'TXT_CHASM'],
  'LevelChange.water': ['scenes/GameScene', 'TXT_WATER'],
  'LevelChange.grass': ['scenes/GameScene', 'TXT_GRASS'],
  'LevelChange.secrets': ['scenes/GameScene', 'TXT_SECRETS'],
  'DeathSubject.wandOfMagicMissile': ['items/wands/WandOfMagicMissile', 'name'],
  'DeathSubject.wandOfLightning': ['items/wands/WandOfLightning', 'name'],
  'DeathSubject.wandOfAvalanche': ['items/wands/WandOfAvalanche', 'name'],
  'DeathSubject.wandOfFirebolt': ['items/wands/WandOfFirebolt', 'name'],
} satisfies JavaSources<typeof en>;
