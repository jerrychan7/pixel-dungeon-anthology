// 玩家的设置，存在浏览器里。读写出错（浏览器禁止存储、空间满了）时不让游戏停下：
// 读不出来当作没有存过；存不进去的值留在内存里，刷新页面以前照样读得到。
// 对应 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#lastClass,challenges,intro,scaleUp,zoom,music,soundFx,brightness)。
// scaleUp、zoom、music、soundFx、brightness 这几对读写方法，这里只管存取，生效由改设置的界面调用。
// 对应 [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#Preferences,prefs,get,KEY_LAST_CLASS,KEY_CHALLENGES,KEY_INTRO,KEY_SCALE_UP,KEY_ZOOM,KEY_MUSIC,KEY_SOUND_FX,KEY_BRIGHTNESS,getInt,getBoolean,getString,put)。
// 上次的职业存职业名，不存序号。

import { gameKey, siteKey } from '@shared/storage-names';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

const LAST_CLASS = 'last_class';
const CHALLENGES = 'challenges';
const INTRO = 'intro';
const SCALE_UP = 'scaleup';
const ZOOM = 'zoom';
const MUSIC = 'music';
const SOUND_FX = 'soundfx';
const BRIGHTNESS = 'brightness';
const LANGUAGE = 'language';
// 下面两项是本项目加的：让 AI 玩游戏的开关和暂停状态。
const AGENT = 'agent';
const AGENT_PAUSED = 'agent_paused';

/** store 是 null 时只存在内存里。game 是游戏的编号：语言全站共用，其余每款游戏各存各的。 */
export function createSettings(store: Store | null, game: string) {
  const fullKey = (key: string): string => (key === LANGUAGE ? siteKey(key) : gameKey(game, key));
  // 没能写进 store 的值。
  const unsaved = new Map<string, string>();
  const get = (key: string): string | null => {
    const kept = unsaved.get(key);
    if (kept !== undefined) {
      return kept;
    }
    try {
      return store?.getItem(fullKey(key)) ?? null;
    } catch {
      return null;
    }
  };
  const put = (key: string, value: string): void => {
    try {
      if (store !== null) {
        store.setItem(fullKey(key), value);
        unsaved.delete(key);
        return;
      }
    } catch {
      // 下面留在内存里。
    }
    unsaved.set(key, value);
  };
  // 没存过，或者存的既不是 'true' 也不是 'false' 时，是默认值。
  const flag = (key: string, fallback: boolean): boolean => {
    const value = get(key);
    return value === 'true' || value === 'false' ? value === 'true' : fallback;
  };
  const integer = (key: string): number => {
    const value = Number(get(key));
    return Number.isInteger(value) ? value : 0;
  };
  return {
    /** 界面语言，没存过时是 null。换语言时由 language-session.ts 写。 */
    language: (): string | null => get(LANGUAGE),
    setLanguage: (value: string): void => {
      put(LANGUAGE, value);
    },
    /** 没存过时是 null。 */
    lastClass: (): string | null => get(LAST_CLASS),
    setLastClass: (heroClass: string): void => {
      put(LAST_CLASS, heroClass);
    },
    challenges: (): number => integer(CHALLENGES),
    setChallenges: (value: number): void => {
      put(CHALLENGES, String(value));
    },
    /** 下一次开新局要不要先看介绍。 */
    intro: (): boolean => flag(INTRO, true),
    setIntro: (value: boolean): void => {
      put(INTRO, String(value));
    },
    /** 放大界面。 */
    scaleUp: (): boolean => flag(SCALE_UP, true),
    setScaleUp: (value: boolean): void => {
      put(SCALE_UP, String(value));
    },
    /** 地牢的缩放倍数和默认倍数的差。 */
    zoom: (): number => integer(ZOOM),
    setZoom: (value: number): void => {
      put(ZOOM, String(value));
    },
    music: (): boolean => flag(MUSIC, true),
    setMusic: (value: boolean): void => {
      put(MUSIC, String(value));
    },
    soundFx: (): boolean => flag(SOUND_FX, true),
    setSoundFx: (value: boolean): void => {
      put(SOUND_FX, String(value));
    },
    /** 让浏览器里的 AI 查看和操作游戏。默认开。 */
    agent: (): boolean => flag(AGENT, true),
    setAgent: (value: boolean): void => {
      put(AGENT, String(value));
    },
    /** 玩家暂停了 AI 的操作。 */
    agentPaused: (): boolean => flag(AGENT_PAUSED, false),
    setAgentPaused: (value: boolean): void => {
      put(AGENT_PAUSED, String(value));
    },
    /** 地牢的高亮模式。 */
    brightness: (): boolean => flag(BRIGHTNESS, false),
    setBrightness: (value: boolean): void => {
      put(BRIGHTNESS, String(value));
    },
  };
}

export type Settings = ReturnType<typeof createSettings>;
