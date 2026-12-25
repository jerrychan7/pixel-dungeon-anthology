// 每个英文词条出自原版哪里，测试按它逐条核对。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Toolbar.examinePrompt': ['ui/Toolbar', 'prompt()'],
  'QuickSlot.selectItem': ['ui/QuickSlot', 'TXT_SELECT_ITEM'],
  'QuickSlot.empty': { own: '原版没有这句话：本项目加的无障碍名称' },
  'AttackIndicator.attack': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Banner.gameOver': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Banner.bossSlain': { own: '原版没有这句话：本项目加的无障碍名称' },
  'BusyIndicator.busy': { own: '原版没有这句话：本项目加的无障碍名称' },
  'DangerIndicator.visibleEnemies.one': { own: '原版没有这句话：本项目加的无障碍名称' },
  'DangerIndicator.visibleEnemies.other': { own: '原版没有这句话：本项目加的无障碍名称' },
  'LootIndicator.pickUp': { own: '原版没有这句话：本项目加的无障碍名称' },
  'ResumeButton.resume': { own: '原版没有这句话：本项目加的无障碍名称' },
  'StatusPane.hero': { own: '原版没有这句话：本项目加的无障碍名称' },
  'StatusPane.health': { own: '原版没有这句话：本项目加的无障碍名称' },
  'StatusPane.menu': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Toast.close': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Toolbar.label': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Toolbar.wait': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Toolbar.search': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Toolbar.examine': { own: '原版没有这句话：本项目加的无障碍名称' },
  'Toolbar.inventory': { own: '原版没有这句话：本项目加的无障碍名称' },
} satisfies JavaSources<typeof en>;
