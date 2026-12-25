// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': { own: '自译，未经母语者审校' },
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': { own: '自译，未经母语者审校' },
  'Toolbar.search': ['remixed', 'Hero_Search'],
  'Toolbar.examine': { own: '自译，未经母语者审校' },
  'Toolbar.inventory': { own: '自译，未经母语者审校' },
  'QuickSlot.selectItem': { own: '自译，未经母语者审校' },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': { own: '自译，未经母语者审校' },
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.one': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.two': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': {
    from: ['remixed', 'Item_ACPickup'],
    edits: [['לקחת', 'איסוף']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': { own: '自译，未经母语者审校' },
  'StatusPane.menu': { own: '自译，未经母语者审校' },
  'Toast.close': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
