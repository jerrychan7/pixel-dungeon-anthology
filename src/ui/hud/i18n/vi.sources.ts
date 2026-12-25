// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': ['remixed', 'Toolbar_Info2'],
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': {
    from: ['shattered', 'actors.hero.hero.search'],
    edits: [['tìm kiếm', 'Tìm kiếm']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
  'QuickSlot.selectItem': {
    from: ['remixed', 'QuickSlot_SelectedItem'],
    edits: [['Chọn một vật phẩm cho khe truy cập nhanh', 'Chọn một vật phẩm cho ô dùng nhanh']],
    reason: '对照英文改正，未经母语者审校',
  },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': {
    from: ['shattered', 'windows.wndgameinprogress.health'],
    edits: [['Sinh lực', 'Máu']],
    reason: '对照英文改正，未经母语者审校',
  },
  'StatusPane.menu': { own: '自译，未经母语者审校' },
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
} satisfies TranslationSources<typeof en>;
