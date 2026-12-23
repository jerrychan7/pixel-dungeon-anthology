// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': {
    from: ['remixed', 'Toolbar_Info2'],
    edits: [['sel yang', 'petak untuk']],
    reason: '对照英文订正并统一术语',
  },
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': { own: '自译，未经母语者审校' },
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': { own: '自译，未经母语者审校' },
  'QuickSlot.selectItem': {
    from: ['remixed', 'QuickSlot_SelectedItem'],
    edits: [['item', 'barang']],
    reason: '对照英文订正并统一术语',
  },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': {
    from: ['remixed', 'SurfaceScene_GameOver'],
    edits: [['Berakhir', 'berakhir']],
    reason: '对照英文订正并统一术语',
  },
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': { own: '自译，未经母语者审校' },
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
} satisfies TranslationSources<typeof en>;
