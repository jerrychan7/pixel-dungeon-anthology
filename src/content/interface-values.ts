// 游戏画面和 wiki 里讲界面的几页读同一份的值：飘字的颜色、长按要按多久、主动搜索花几回合、
// 工具栏和菜单按钮在原版图片上是哪一块。wiki 的代码不能引用画面和界面的代码，所以放在这里。
// 对应 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#DEFAULT,POSITIVE,NEGATIVE,WARNING,NEUTRAL)。
// 对应 [Button.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Button.java#longClick)。
// 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#TIME_TO_SEARCH)。
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#createChildren:71-126)。
// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#MenuButton)。

import { Assets } from './Assets';
import type { SheetRect } from './sheets';

/** 头上飘起的字的颜色，0xRRGGBB。 */
export const STATUS_COLORS = {
  default: 0xffffff,
  positive: 0x00ff00,
  negative: 0xff0000,
  warning: 0xff8800,
  neutral: 0xffff00,
} as const;

/** 按住按钮这么久算长按，毫秒。 */
export const LONG_PRESS_MS = 1000;

/** 主动搜索花的回合。 */
export const TIME_TO_SEARCH = 2;

function tool(x: number, width: number): SheetRect {
  return { sheet: Assets.TOOLBAR, x, y: 7, width, height: 25 };
}

/** 工具栏图上各个按钮的那一块。quickslot 是快捷栏的底框。 */
export const TOOLBAR_SPRITES = {
  wait: tool(0, 20),
  search: tool(20, 20),
  examine: tool(40, 21),
  inventory: tool(60, 23),
  quickslot: tool(83, 22),
} as const;

/** 状态栏的底图里楼梯和钥匙的小图，数字写在它们左边。 */
export const STATUS_GLYPHS = {
  depth: { sheet: Assets.STATUS, x: 88, y: 6, width: 6, height: 6 },
  keys: { sheet: Assets.STATUS, x: 104, y: 6, width: 5, height: 6 },
} as const;

/** 状态栏的底图里这一块画着菜单按钮。 */
export const MENU_SPRITE: SheetRect = {
  sheet: Assets.STATUS,
  x: 114,
  y: 3,
  width: 12,
  height: 11,
};
