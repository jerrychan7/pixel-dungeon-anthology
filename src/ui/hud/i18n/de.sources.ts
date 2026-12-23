// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Toolbar.examinePrompt': ['remixed', 'Toolbar_Info2'],
  'QuickSlot.selectItem': ['remixed', 'QuickSlot_SelectedItem'],
  'Banner.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'StatusPane.health': ['shattered', 'windows.wndgameinprogress.health'],
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': ['shattered', 'actors.hero.hero.search'],
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
} satisfies TranslationSources<typeof en>;
