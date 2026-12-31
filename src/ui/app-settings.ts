// 界面各处用同一份设置。测试局只在内存里记，连全站共用的语言也不读写浏览器里的值。
// 对应 [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#INSTANCE)。

import { GAME_INFO } from '@content/game-info';
import { browserStorage } from '@platform/browser-storage';
import { createSettings } from '@platform/Settings';
import { isTrial } from './trial';

export const appSettings = createSettings(isTrial ? null : browserStorage(), GAME_INFO.id);
