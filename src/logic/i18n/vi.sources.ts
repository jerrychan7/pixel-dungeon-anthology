// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': {
    from: ['shattered', 'badges.endorsed'],
    edits: [['Huy chương đã chứng nhận: %s.', 'Đã xác nhận huy hiệu: {badge}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Badges.newSuper': ['remixed', 'Badges_Info2'],
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': {
    from: ['shattered', 'journal.notes$landmark.well_of_health'],
    edits: [['giếng sinh lực', 'Giếng sinh lực']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['giếng nhận thức', 'Giếng nhận thức']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.wellOfTransmutation': {
    from: ['remixed', 'Journal_WellTransmut'],
    edits: [['Chuyển Hóa', 'chuyển hóa']],
    reason: '对照英文核对后改正',
  },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': ['shattered', 'levels.level.alchemy_name'],
  'Journal.garden': {
    from: ['shattered', 'journal.notes$landmark.garden'],
    edits: [['vườn', 'Vườn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.statue': {
    from: ['shattered', 'actors.mobs.statue.name'],
    edits: [['tượng sống', 'Tượng sống']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.ghost': {
    from: ['shattered', 'actors.mobs.npcs.ghost.name'],
    edits: [['hồn ma buồn', 'Hồn ma buồn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.wandmaker': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['người làm đũa phép già', 'Người làm đũa phép già']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['imp tham vọng', 'Tiểu quỷ tham vọng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': ['remixed', 'GameScene_NightMode'],
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': ['remixed', 'GameScene_Water'],
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
