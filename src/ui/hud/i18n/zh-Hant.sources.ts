// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Toolbar.examinePrompt': {
    from: ['remixed', 'Toolbar_Info2'],
    edits: [['檢查', '檢視']],
    reason: '和按钮的名字统一用「檢視」',
  },
  'QuickSlot.selectItem': ['remixed', 'QuickSlot_SelectedItem'],
  'Banner.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'StatusPane.health': ['shattered', 'windows.wndgameinprogress.health'],
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': ['shattered', 'actors.hero.hero.search'],
  'Toolbar.examine': { own: '来源写「搜查」，和「搜索」按钮分不清，和简体一样用「檢視」' },
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
