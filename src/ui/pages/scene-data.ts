// 换层过场页和护身符页上的文字和判断。
// 对应 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#TXT_DESCENDING,TXT_ASCENDING,TXT_LOADING,TXT_RESURRECTING,TXT_RETURNING,TXT_FALLING,ERR_FILE_NOT_FOUND,ERR_GENERIC,create,update) 和
// 对应 [AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#TXT,TXT_EXIT,TXT_STAY,create)。

export type InterlevelMode = 'descend' | 'ascend' | 'continue' | 'resurrect' | 'return' | 'fall';

export const INTERLEVEL_TEXT: Readonly<Record<InterlevelMode, string>> = {
  descend: 'Descending...',
  ascend: 'Ascending...',
  continue: 'Loading...',
  resurrect: 'Resurrecting...',
  return: 'Returning...',
  fall: 'Falling...',
};

export const ERR_FILE_NOT_FOUND = 'File not found. For some reason.';
export const ERR_GENERIC = 'Something went wrong...';

/** 分不出是不是文件不存在时用通用的那句。 */
export function interlevelErrorText(error: unknown): string {
  return error instanceof Error && error.message === ERR_FILE_NOT_FOUND
    ? ERR_FILE_NOT_FOUND
    : ERR_GENERIC;
}

/** 淡出时音乐是不是跟着变小。depth 是换层以后的层数。 */
export function fadesMusic(mode: InterlevelMode, depth: number): boolean {
  return mode === 'continue' || (mode === 'descend' && depth === 1);
}

export interface InterlevelSteps {
  fadeIn(): Promise<unknown>;
  /** 等浏览器画出一帧：换层是同步的，会占住页面。 */
  painted(): Promise<unknown>;
  run(): void;
  fadeOut(): Promise<unknown>;
  /** 页面已经拆掉时返回真，后面的步骤不做。 */
  cancelled(): boolean;
}

export type InterlevelResult =
  | { readonly kind: 'done' }
  | { readonly kind: 'cancelled' }
  | { readonly kind: 'error'; readonly error: unknown };

/** 文字淡入，换层，文字淡出。换层出错时不淡出。 */
export async function runInterlevel(steps: InterlevelSteps): Promise<InterlevelResult> {
  const cancelled: InterlevelResult = { kind: 'cancelled' };
  await steps.fadeIn();
  await steps.painted();
  if (steps.cancelled()) {
    return cancelled;
  }
  try {
    steps.run();
  } catch (error) {
    return { kind: 'error', error };
  }
  await steps.fadeOut();
  return steps.cancelled() ? cancelled : { kind: 'done' };
}

export const AMULET_TEXT =
  'You finally hold it in your hands, the Amulet of Yendor. Using its power ' +
  'you can take over the world or bring peace and prosperity to people or whatever. ' +
  'Anyway, your life will change forever and this game will end here. ' +
  'Or you can stay a mere mortal a little longer.';

export const AMULET_EXIT = "Let's call it a day";
export const AMULET_STAY = "I'm not done yet";

/** 选了结束以后去哪里：第一次捡到时看排行榜，以后用护身符时回标题页。 */
export function pageAfterAmulet(noText: boolean): 'title' | 'rankings' {
  return noText ? 'title' : 'rankings';
}
