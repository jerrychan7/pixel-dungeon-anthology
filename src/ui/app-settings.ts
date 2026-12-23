// 界面各处用的设置对象。存在浏览器里，读写的是同一份，所以别处另建的对象看到的值相同。
// 对应 [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#INSTANCE)。

import { createSettings } from '@platform/Settings';

// 浏览器禁止存储时，读 localStorage 这个属性本身就抛错。
function browserStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export const appSettings = createSettings(typeof window === 'undefined' ? null : browserStorage());
