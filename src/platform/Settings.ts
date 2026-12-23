// 玩家的设置，存在浏览器里。读写出错（浏览器禁止存储、空间满了）时当作没有存过，不让游戏停下。
// 对应 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#lastClass,challenges,intro)
// 和 [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#KEY_LAST_CLASS,KEY_CHALLENGES,KEY_INTRO,getInt,getBoolean,getString,put)。
// 别的设置项还没有页面用到。上次的职业存职业名，不存序号。

type Store = Pick<Storage, 'getItem' | 'setItem'>;

const LAST_CLASS = 'last_class';
const CHALLENGES = 'challenges';
const INTRO = 'intro';

/** store 是 null 时什么也存不下。 */
export function createSettings(store: Store | null) {
  const get = (key: string): string | null => {
    try {
      return store?.getItem(key) ?? null;
    } catch {
      return null;
    }
  };
  const put = (key: string, value: string): void => {
    try {
      store?.setItem(key, value);
    } catch {
      // 存不下时这一项下次回到默认值。
    }
  };
  return {
    /** 没存过时是 null。 */
    lastClass: (): string | null => get(LAST_CLASS),
    setLastClass: (heroClass: string): void => {
      put(LAST_CLASS, heroClass);
    },
    challenges: (): number => {
      const value = Number(get(CHALLENGES));
      return Number.isInteger(value) ? value : 0;
    },
    setChallenges: (value: number): void => {
      put(CHALLENGES, String(value));
    },
    /** 下一次开新局要不要先看介绍。 */
    intro: (): boolean => get(INTRO) !== 'false',
    setIntro: (value: boolean): void => {
      put(INTRO, String(value));
    },
  };
}

export type Settings = ReturnType<typeof createSettings>;
