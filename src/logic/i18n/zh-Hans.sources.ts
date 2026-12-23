// 每条简体中文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badges.endorsed': ['remixed', 'Badges_Info1'],
  'Badges.newSuper': ['remixed', 'Badges_Info2'],
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': { own: '本项目自己写的文字，自译' },
  'Journal.wellOfHealth': ['shattered', 'journal.notes$landmark.well_of_health'],
  'Journal.wellOfAwareness': ['shattered', 'journal.notes$landmark.well_of_awareness'],
  'Journal.wellOfTransmutation': ['espd', 'journal.well_of_transmutation'],
  'Journal.sacrificialFire': { own: '三家没有这个名字的译文，自译' },
  'Journal.alchemy': ['remixed', 'Journal_Alchemy'],
  'Journal.garden': ['shattered', 'journal.notes$landmark.garden'],
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Journal.wandmaker': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Journal.troll': ['espd', 'journal.troll'],
  'Journal.imp': ['shattered', 'actors.mobs.npcs.imp.name'],
  'LevelChange.welcome': ['espd', 'scenes.gamescene.welcome'],
  'LevelChange.welcomeBack': ['espd', 'scenes.gamescene.welcome_back'],
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
  'DeathSubject.wandOfMagicMissile': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'DeathSubject.wandOfLightning': ['shattered', 'items.wands.wandoflightning.name'],
  'DeathSubject.wandOfAvalanche': ['espd', 'items.wands.wandofavalanche.name'],
  'DeathSubject.wandOfFirebolt': ['espd', 'items.wands.wandoffirebolt.name'],
} satisfies TranslationSources<typeof en>;
