// 每条巴西葡萄牙语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 每条取自哪个仓库的哪一条；第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Badges.endorsed': {
    from: ['shattered', 'badges.endorsed'],
    edits: [['endossado: %s.', 'obtido: {badge}.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['Nova super medalha: %s', 'Novo superemblema: {badge}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Badges.new': {
    from: ['remixed', 'Badges_Info3'],
    edits: [['Nova medalha: %s', 'Novo emblema: {badge}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'GameQueries.itemGone': {
    own: '自译，未经母语者审校',
  },
  'Journal.wellOfHealth': ['shattered', 'journal.notes$landmark.well_of_health'],
  'Journal.wellOfAwareness': {
    from: ['shattered', 'journal.notes$landmark.well_of_awareness'],
    edits: [['de consciência', 'da percepção']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Journal.wellOfTransmutation': {
    from: ['remixed', 'Journal_WellTransmut'],
    edits: [['Bem', 'poço']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
    edits: [['o calabouço é ainda mais perigoso', 'a masmorra é ainda mais perigosa']],
    reason: '按术语对照表统一叫法',
  },
  'LevelChange.chasm': ['shattered', 'levels.level$feeling.chasm_desc'],
  'LevelChange.water': {
    from: ['remixed', 'GameScene_Water'],
    edits: [['ouve o', 'ouve os']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'LevelChange.grass': ['shattered', 'levels.level$feeling.grass_desc'],
  'LevelChange.secrets': ['shattered', 'levels.level$feeling.secrets_desc'],
} satisfies TranslationSources<typeof en>;
