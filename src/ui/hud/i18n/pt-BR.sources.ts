// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Toolbar.examinePrompt': ['remixed', 'Toolbar_Info2'],
  'Toolbar.label': {
    own: '自译，未经母语者审校',
  },
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': ['shattered', 'actors.hero.hero.search'],
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
  'QuickSlot.selectItem': {
    from: ['remixed', 'QuickSlot_SelectedItem'],
    edits: [['QuickSlot', 'atalho']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'QuickSlot.empty': {
    own: '自译，未经母语者审校',
  },
  'AttackIndicator.attack': {
    own: '自译，未经母语者审校',
  },
  'Banner.gameOver': {
    from: ['shattered', 'scenes.surfacescene.exit'],
    edits: [['Game Over', 'Fim de Jogo']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Banner.bossSlain': {
    own: '自译，未经母语者审校',
  },
  'BusyIndicator.busy': {
    own: '自译，未经母语者审校',
  },
  'DangerIndicator.visibleEnemies.one': {
    own: '自译，未经母语者审校',
  },
  'DangerIndicator.visibleEnemies.other': {
    own: '自译，未经母语者审校',
  },
  'LootIndicator.pickUp': ['remixed', 'Item_ACPickup'],
  'ResumeButton.resume': {
    own: '自译，未经母语者审校',
  },
  'StatusPane.hero': {
    own: '自译，未经母语者审校',
  },
  'StatusPane.health': ['shattered', 'windows.wndgameinprogress.health'],
  'StatusPane.menu': {
    own: '自译，未经母语者审校',
  },
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
} satisfies TranslationSources<typeof en>;
