// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Toolbar.examinePrompt': { own: '自译，未经母语者审校' },
  'Toolbar.label': { own: '自译，未经母语者审校' },
  'Toolbar.wait': {
    from: ['shattered', 'windows.wndkeybindings.wait'],
    edits: [['انتظر', 'انتظار']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Toolbar.search': ['shattered', 'actors.hero.hero.search'],
  'Toolbar.examine': {
    from: ['shattered', 'scenes.gamescene.examine'],
    edits: [['يفحص', 'فحص']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Toolbar.inventory': {
    from: ['shattered', 'windows.wndkeybindings.inventory'],
    edits: [['مخزن', 'الحقيبة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'QuickSlot.selectItem': { own: '自译，未经母语者审校' },
  'QuickSlot.empty': { own: '自译，未经母语者审校' },
  'AttackIndicator.attack': { own: '自译，未经母语者审校' },
  'Banner.gameOver': {
    from: ['shattered', 'scenes.surfacescene.exit'],
    edits: [['لقد مت', 'انتهت اللعبة']],
    reason: '改成不分性别、通顺的说法',
  },
  'Banner.bossSlain': { own: '自译，未经母语者审校' },
  'BusyIndicator.busy': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.zero': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.one': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.two': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.few': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.many': { own: '自译，未经母语者审校' },
  'DangerIndicator.visibleEnemies.other': { own: '自译，未经母语者审校' },
  'LootIndicator.pickUp': {
    from: ['shattered', 'scenes.gamescene.pick_up'],
    edits: [['التقط', 'التقاط']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ResumeButton.resume': { own: '自译，未经母语者审校' },
  'StatusPane.hero': { own: '自译，未经母语者审校' },
  'StatusPane.health': {
    from: ['shattered', 'windows.wndgameinprogress.health'],
    edits: [['صحه', 'الصحة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'StatusPane.menu': {
    from: ['shattered', 'windows.wndkeybindings.menu'],
    edits: [['قائمه', 'القائمة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Toast.close': {
    from: ['shattered', 'windows.wndsupportprompt.close'],
    edits: [['اغلاق', 'إغلاق']],
    reason: '对照英文改正拼写、标点和写法',
  },
} satisfies TranslationSources<typeof en>;
