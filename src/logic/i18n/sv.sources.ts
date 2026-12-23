// 每条瑞典语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': {
    from: ['shattered', 'badges.endorsed'],
    edits: [['Märke godkänt: %s.', 'Emblem bekräftat: {badge}.']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Badges.newSuper': { own: '自译，未经母语者审校' },
  'Badges.new': { own: '自译，未经母语者审校' },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['hälsobrunn', 'Hälsobrunn']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['brunn av insikt', 'Insiktens brunn']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Journal.wellOfTransmutation': { own: '自译，未经母语者审校' },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['shattered', 'levels.level.alchemy_name'],
  'Journal.garden': {
    from: ['shattered', 'journal.notes$landmark.garden'],
    edits: [['trädgård', 'Trädgård']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Journal.statue': {
    from: ['shattered', 'actors.mobs.statue.name'],
    edits: [['animerad staty', 'Animerad staty']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Journal.ghost': {
    from: ['shattered', 'actors.mobs.npcs.ghost.name'],
    edits: [['sorgset spöke', 'Sorgset spöke']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Journal.wandmaker': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['gammal trollstavsmakare', 'Gammal trollstavsmakare']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Journal.troll': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.name'],
    edits: [['trollsmed', 'Trollsmed']],
    reason: '订正误译、语法、主角性别指代或措辞',
  },
  'Journal.imp': { own: '自译，未经母语者审校' },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': { own: '自译，未经母语者审校' },
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': { own: '自译，未经母语者审校' },
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
