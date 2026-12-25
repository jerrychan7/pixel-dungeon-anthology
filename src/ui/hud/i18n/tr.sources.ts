// 每条土耳其语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': {
    from: ['remixed', 'Toolbar_Info2'],
    edits: [['Kontrol edilecek bir hüc', 'İncelenecek bir ka']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': {
    from: ['shattered', 'actors.hero.hero.search'],
    edits: [['a', 'A']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': ['shattered', 'windows.wndkeybindings.inventory'],
  'QuickSlot.selectItem': {
    from: ['remixed', 'QuickSlot_SelectedItem'],
    edits: [['kullanım için bir nesne seçin', 'yuva için bir eşya seç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': ['shattered', 'scenes.surfacescene.exit'],
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.one': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': { own: '自译，未经母语者审校' },
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
} satisfies TranslationSources<typeof en>;
