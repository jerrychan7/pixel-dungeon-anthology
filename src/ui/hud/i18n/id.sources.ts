// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': {
    from: ['remixed', 'Toolbar_Info2'],
    edits: [['sel yang', 'petak untuk']],
    reason: '短句改顺',
  },
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': ['shattered', 'windows.wndkeybindings.wait'],
  'Toolbar.search': {
    from: ['remixed', 'Hero_Search'],
    edits: [['cari', 'Cari']],
    reason: '大小写、标点照英文',
  },
  'Toolbar.examine': ['shattered', 'scenes.gamescene.examine'],
  'Toolbar.inventory': {
    from: ['shattered', 'windows.wndkeybindings.inventory'],
    edits: [['perlengkapan', 'Perlengkapan']],
    reason: '大小写、标点照英文',
  },
  'QuickSlot.selectItem': {
    from: ['remixed', 'QuickSlot_SelectedItem'],
    edits: [['item', 'barang']],
    reason: '短句改顺',
  },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': {
    from: ['remixed', 'SurfaceScene_GameOver'],
    edits: [['Berakhir', 'berakhir']],
    reason: '大小写、标点照英文',
  },
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': ['shattered', 'scenes.gamescene.pick_up'],
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': {
    from: ['shattered', 'windows.wndgameinprogress.health'],
    edits: [['Darah', 'HP']],
    reason: '生命值全书统一写 HP',
  },
  'StatusPane.menu': ['shattered', 'windows.wndkeybindings.menu'],
  'Toast.close': ['shattered', 'windows.wndsupportprompt.close'],
} satisfies TranslationSources<typeof en>;
