// 界面各处用的设置对象。存在浏览器里，读写的是同一份，所以别处另建的对象看到的值相同。
// 对应 [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#INSTANCE)。

import { GAME_INFO } from '@content/game-info';
import { browserStorage } from '@platform/browser-storage';
import { createSettings } from '@platform/Settings';

export const appSettings = createSettings(browserStorage(), GAME_INFO.id);
