// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Toolbar.examinePrompt': {
    from: ['remixed', 'Toolbar_Info2'],
    edits: [['检查', '检视']],
    reason: '和按钮的名字统一用「检视」',
  },
  'QuickSlot.selectItem': ['remixed', 'QuickSlot_SelectedItem'],
  'QuickSlot.empty': { own: '本项目自写的文字' },
  'AttackIndicator.attack': { own: '本项目自写的文字' },
  'Banner.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'Banner.bossSlain': { own: '本项目自写的文字' },
  'BusyIndicator.busy': { own: '本项目自写的文字' },
  'DangerIndicator.visibleEnemies.other': { own: '本项目自写的文字' },
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'ResumeButton.resume': { own: '本项目自写的文字' },
  'StatusPane.hero': ['espd', 'windows.wndeasysettings.herotab'],
  'StatusPane.health': ['shattered', 'windows.wndgameinprogress.health'],
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
  'Toolbar.label': { own: '本项目自写的文字' },
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': ['shattered', 'actors.hero.hero.search'],
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
} satisfies TranslationSources<typeof en>;
