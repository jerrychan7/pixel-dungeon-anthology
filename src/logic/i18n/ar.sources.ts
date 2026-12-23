// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': { own: '自译，未经母语者审校' },
  'Badges.newSuper': ['remixed', 'Badges_Info2'],
  'Badges.new': ['remixed', 'Badges_Info3'],
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': ['shattered', 'journal.notes$landmark.well_of_health'],
  'Journal.wellOfAwareness': ['shattered', 'journal.notes$landmark.well_of_awareness'],
  'Journal.wellOfTransmutation': { own: '自译，未经母语者审校' },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': {
    from: ['shattered', 'levels.level.alchemy_name'],
    edits: [['قدر الخمياء', 'مرجل الخيمياء']],
    reason: '术语统一',
  },
  'Journal.garden': ['shattered', 'journal.notes$landmark.garden'],
  'Journal.statue': ['shattered', 'actors.mobs.statue.name'],
  'Journal.ghost': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Journal.wandmaker': {
    from: ['shattered', 'actors.mobs.npcs.wandmaker.name'],
    edits: [['صانع عصي قديم', 'صانع عصي عجوز']],
    reason: '术语统一',
  },
  'Journal.troll': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Journal.imp': {
    from: ['shattered', 'actors.mobs.npcs.imp.name'],
    edits: [['شيطان طامع', 'عفريت طموح']],
    reason: '原译意思有误，按英文改正',
  },
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [['احذر، فالمتاهة أكثر خطورة في الليل!', 'توخَّ الحذر، فالزنزانة أشد خطرًا في الليل!']],
    reason: '术语统一',
  },
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': {
    from: ['remixed', 'GameScene_Water'],
    edits: [['تسمع صوت الماء يتطاير حولك.', 'سمعت خرير الماء من حولك.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
