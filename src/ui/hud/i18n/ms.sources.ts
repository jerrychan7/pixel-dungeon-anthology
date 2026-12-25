// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': {
    from: ['remixed', 'Toolbar_Info2'],
    edits: [['sel', 'petak']],
    reason: '格子叫 petak，sel 会读成牢房',
  },
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': { own: '自译，未经母语者审校' },
  'Toolbar.search': {
    from: ['remixed', 'Hero_Search'],
    edits: [['cari', 'Cari']],
    reason: '首字母大写',
  },
  'Toolbar.examine': ['remixed', 'WndHats_InfoButton'],
  'Toolbar.inventory': {
    from: ['remixed', 'CharAction_PetInventory'],
    edits: [['inventori', 'Inventori']],
    reason: '首字母大写',
  },
  'QuickSlot.selectItem': ['remixed', 'QuickSlot_SelectedItem'],
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': ['remixed', 'SurfaceScene_GameOver'],
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': ['remixed', 'Item_ACPickup'],
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': ['remixed', 'WndHero_Health'],
  'StatusPane.menu': { own: '自译，未经母语者审校' },
  'Toast.close': ['remixed', 'Wnd_Button_Close'],
} satisfies TranslationSources<typeof en>;
