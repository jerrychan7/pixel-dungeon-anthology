// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Toolbar.examinePrompt': {
    own: '自译，未经母语者审校',
  },
  'Toolbar.label': {
    own: '自译，未经母语者审校',
  },
  'Toolbar.wait': {
    own: '自译，未经母语者审校',
  },
  'Toolbar.search': {
    own: '自译，未经母语者审校',
  },
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
  'QuickSlot.selectItem': ['remixed', 'QuickSlot_SelectedItem'],
  'QuickSlot.empty': {
    own: '自译，未经母语者审校',
  },
  'AttackIndicator.attack': {
    own: '自译，未经母语者审校',
  },
  'Banner.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'Banner.bossSlain': {
    own: '自译，未经母语者审校',
  },
  'BusyIndicator.busy': {
    own: '自译，未经母语者审校',
  },
  'DangerIndicator.visibleEnemies.one': {
    own: '自译，未经母语者审校',
  },
  'DangerIndicator.visibleEnemies.few': {
    own: '自译，未经母语者审校',
  },
  'DangerIndicator.visibleEnemies.many': {
    own: '自译，未经母语者审校',
  },
  'DangerIndicator.visibleEnemies.other': {
    own: '自译，未经母语者审校',
  },
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'ResumeButton.resume': {
    own: '自译，未经母语者审校',
  },
  'StatusPane.hero': {
    own: '自译，未经母语者审校',
  },
  'StatusPane.health': ['shattered', 'windows.wndgameinprogress.health'],
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
} satisfies TranslationSources<typeof en>;
