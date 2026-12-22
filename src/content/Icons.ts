// 对应 [Icons.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Icons.java#Icons,SKULL,BUSY,COMPASS,PREFS,WARNING,TARGET,WATA,WARRIOR,MAGE,ROGUE,HUNTRESS,CLOSE,DEPTH,SLEEP,ALERT,SUPPORT,SUPPORTED,BACKPACK,SEED_POUCH,SCROLL_HOLDER,WAND_HOLSTER,KEYRING,CHECKED,UNCHECKED,EXIT,CHALLENGE_OFF,CHALLENGE_ON,RESUME,get:55-57,get:59-148,get:150-163)。
// 原版返回切好的图，这里只给坐标，画成什么样由用的地方决定。按职业取图标见 heroIcon。

import { Assets } from './Assets';
import type { SheetRect } from './sheets';

// 参数照原版 uvRect：左、上、右、下。
function rect(left: number, top: number, right: number, bottom: number): SheetRect {
  return { sheet: Assets.ICONS, x: left, y: top, width: right - left, height: bottom - top };
}

export const Icons = {
  SKULL: rect(0, 0, 8, 8),
  BUSY: rect(8, 0, 16, 8),
  COMPASS: rect(0, 8, 7, 13),
  PREFS: rect(30, 0, 46, 16),
  WARNING: rect(46, 0, 58, 12),
  TARGET: rect(0, 13, 16, 29),
  WATA: rect(30, 16, 45, 26),
  WARRIOR: rect(0, 29, 16, 45),
  MAGE: rect(16, 29, 32, 45),
  ROGUE: rect(32, 29, 48, 45),
  HUNTRESS: rect(48, 29, 64, 45),
  CLOSE: rect(0, 45, 13, 58),
  DEPTH: rect(45, 12, 54, 20),
  SLEEP: rect(13, 45, 22, 53),
  ALERT: rect(22, 45, 30, 53),
  SUPPORT: rect(30, 45, 46, 61),
  SUPPORTED: rect(46, 45, 62, 61),
  BACKPACK: rect(58, 0, 68, 10),
  SEED_POUCH: rect(78, 0, 88, 10),
  SCROLL_HOLDER: rect(68, 0, 78, 10),
  WAND_HOLSTER: rect(88, 0, 98, 10),
  KEYRING: rect(64, 29, 74, 39),
  CHECKED: rect(54, 12, 66, 24),
  UNCHECKED: rect(66, 12, 78, 24),
  EXIT: rect(98, 0, 114, 16),
  CHALLENGE_OFF: rect(78, 16, 102, 40),
  CHALLENGE_ON: rect(102, 16, 126, 40),
  RESUME: rect(114, 0, 126, 11),
} as const;

export type IconName = keyof typeof Icons;

// 职业名和图标名相同。
export function heroIcon(heroClass: 'WARRIOR' | 'MAGE' | 'ROGUE' | 'HUNTRESS'): SheetRect {
  return Icons[heroClass];
}
