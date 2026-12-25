// 每条荷兰语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': {
    from: ['remixed', 'Toolbar_Info2'],
    edits: [['cel', 'vakje']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
  'QuickSlot.selectItem': { own: '原译文不能直接用；自译，未经母语者审校' },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': {
    from: ['shattered', 'scenes.surfacescene.exit'],
    edits: [['Spel', 'spel']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.one': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': {
    from: ['shattered', 'scenes.gamescene.pick_up'],
    edits: [['Op', 'op']],
    reason: '按术语对照表、标点和语法，订正原译文',
  },
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': ['shattered', 'windows.wndgameinprogress.health'],
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
} satisfies TranslationSources<typeof en>;
