// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': ['shattered', 'badges.endorsed'],
  'Badges.newSuper': { own: '自译，未经母语者审校' },
  'Badges.new': { own: '自译，未经母语者审校' },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['рыніца', 'алодзеж']],
    reason: '对照英文复查后修改：«крыніца» — гэта не калодзеж',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['рыніца ў', 'алодзеж у']],
    reason: '对照英文复查后修改：«крыніца» — гэта не калодзеж',
  },
  'Journal.wellOfTransmutation': { own: '自译，未经母语者审校' },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': {
    from: ['shattered', 'levels.level.alchemy_name'],
    edits: [['А', 'а']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
  'Journal.garden': { own: '自译，未经母语者审校；旧译文不用：术语或语法' },
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': {
    from: ['shattered', 'actors.mobs.npcs.ghost.name'],
    edits: [['здань', 'прывід']],
    reason: '对照英文复查后修改：«здань» жаночага роду',
  },
  'Journal.wandmaker': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['бміцыёз', 'мбіцый']],
    reason: '对照英文复查后修改：«абміцыёзны» — абдрукоўка',
  },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': { own: '自译，未经母语者审校' },
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': { own: '自译，未经母语者审校' },
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': {
    from: ['shattered', 'levels.level$feeling.secrets_desc'],
    edits: [['узроўні', 'паверсе']],
    reason: '对照英文复查后修改：术语、语法或正字法',
  },
} satisfies TranslationSources<typeof en>;
