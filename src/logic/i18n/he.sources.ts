// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Badges.endorsed': { own: '自译，未经母语者审校' },
  'Badges.newSuper': {
    from: ['remixed', 'Badges_Info2'],
    edits: [['סופר תג חדש: %s', 'עיטור־על חדש: {badge}']],
    reason: '术语统一',
  },
  'Badges.new': { own: '自译，未经母语者审校' },
  'GameQueries.itemGone': { own: '自译，未经母语者审校' },
  'Journal.wellOfHealth': { own: '自译，未经母语者审校' },
  'Journal.wellOfAwareness': ['remixed', 'Journal_WellAwareness'],
  'Journal.wellOfTransmutation': { own: '自译，未经母语者审校' },
  'Journal.sacrificialFire': { own: '自译，未经母语者审校' },
  'Journal.alchemy': { own: '自译，未经母语者审校' },
  'Journal.garden': { own: '自译，未经母语者审校' },
  'Journal.statue': ['remixed', 'ArmoredStatue_Name'],
  'Journal.ghost': { own: '自译，未经母语者审校' },
  'Journal.wandmaker': { own: '自译，未经母语者审校' },
  'Journal.troll': { own: '自译，未经母语者审校' },
  'Journal.imp': ['remixed', 'ImpShopkeeper_Name'],
  'LevelChange.welcome': { own: '自译，未经母语者审校' },
  'LevelChange.welcomeBack': { own: '自译，未经母语者审校' },
  'LevelChange.nightMode': {
    from: ['remixed', 'GameScene_NightMode'],
    edits: [['היה זהיר, כי המבוך מסוכן עוד יותר בלילה!', 'זהירות, בלילה המבוך מסוכן עוד יותר!']],
    reason: '改成不分性别、通顺的说法',
  },
  'LevelChange.chasm': {
    from: ['remixed', 'GameScene_Chasm'],
    edits: [['צעדיך מהדהדים ברחבי הצינוק.', 'צעדיך מהדהדים ברחבי המבוך.']],
    reason: '术语统一',
  },
  'LevelChange.water': { own: '自译，未经母语者审校' },
  'LevelChange.grass': { own: '自译，未经母语者审校' },
  'LevelChange.secrets': ['remixed', 'GameScene_Secrets'],
} satisfies TranslationSources<typeof en>;
