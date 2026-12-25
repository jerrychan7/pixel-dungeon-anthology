// 「按图标找」列哪些图标、点了到哪里；不列的写明原因。新写的。
// 身上状态的图标不在这里：collect.ts 从各个状态取。

import type { IconName } from '@content/Icons';
import type { PageId } from '../core/pages';
import type { draft } from './draft';

type Label = keyof typeof draft;

export interface Listed {
  readonly icon: IconName | 'depth-glyph' | 'key-glyph' | 'menu' | ToolName;
  readonly label: Label;
  readonly page: PageId;
  readonly anchor: string;
}

export type ToolName = 'wait' | 'search' | 'examine' | 'inventory' | 'quickslot';

const screen = (icon: Listed['icon'], label: Label, anchor: string): Listed => ({
  icon,
  label,
  page: 'interface/screen',
  anchor,
});
const windows = (icon: Listed['icon'], label: Label, anchor: string): Listed => ({
  icon,
  label,
  page: 'interface/windows',
  anchor,
});

export const LISTED: readonly Listed[] = [
  screen('COMPASS', 'name.compass', 'compass'),
  screen('depth-glyph', 'name.depth', 'depth'),
  screen('key-glyph', 'name.keys', 'keys'),
  screen('menu', 'name.menu', 'menu'),
  screen('BUSY', 'name.busy', 'busy'),
  screen('SKULL', 'name.enemies', 'enemies'),
  screen('RESUME', 'name.resume', 'resume'),
  screen('wait', 'name.wait', 'wait'),
  screen('search', 'name.search', 'search'),
  screen('examine', 'name.examine', 'examine'),
  screen('inventory', 'name.backpack', 'backpack'),
  screen('quickslot', 'name.quickslot', 'quickslot'),
  screen('CLOSE', 'name.cancel', 'prompt'),
  screen('TARGET', 'name.crosshair', 'crosshair'),
  screen('SLEEP', 'name.asleep', 'asleep'),
  screen('ALERT', 'name.alert', 'alert'),
  windows('BACKPACK', 'name.tab-backpack', 'bag'),
  windows('SEED_POUCH', 'name.tab-seeds', 'bag'),
  windows('SCROLL_HOLDER', 'name.tab-scrolls', 'bag'),
  windows('WAND_HOLSTER', 'name.tab-wands', 'bag'),
  windows('KEYRING', 'name.tab-keys', 'bag'),
  windows('DEPTH', 'name.journal-depth', 'journal'),
  windows('PREFS', 'name.title-settings', 'title'),
  windows('EXIT', 'name.exit', 'title'),
  windows('CHALLENGE_OFF', 'name.challenges-off', 'choose-hero'),
  windows('CHALLENGE_ON', 'name.challenges-on', 'choose-hero'),
];

/** Icons 里不列进「按图标找」的，和原因。 */
export const OMITTED: Readonly<Partial<Record<IconName, string>>> = {
  WARNING: '只在出错的对话框里，旁边写着发生了什么。',
  WATA: '关于页上原作者的标志。',
  SUPPORT: '原版的赞助按钮，这个游戏的画面上没有。',
  SUPPORTED: '原版的赞助按钮，这个游戏的画面上没有。',
  WARRIOR: '职业的图标只在排行榜里，读屏软件和排行榜详情写着职业名。',
  MAGE: '同上。',
  ROGUE: '同上。',
  HUNTRESS: '同上。',
  CHECKED: '勾选框，旁边写着名字。',
  UNCHECKED: '勾选框，旁边写着名字。',
};
