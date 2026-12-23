// 选职业页里只做判断的部分，不碰页面。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#create,updateClass,onClick,startNewGame,TXT_DPTH_LVL)。

import { t } from '@ui/pages/i18n';
import { HeroClass } from '@logic/actors/hero/HeroClass';

export interface Saved {
  readonly depth: number;
  readonly level: number;
  readonly challenges: boolean;
}

/** 页面下方放什么。 */
export type StartButtons =
  | { readonly kind: 'locked' }
  | { readonly kind: 'new' }
  | { readonly kind: 'saved'; readonly summary: string; readonly challenges: boolean };

/** bossSlain 是打败第三个首领的徽章有没有解锁：没有时女猎手不能玩。 */
export function startButtons(
  heroClass: HeroClass,
  bossSlain: boolean,
  saved: Saved | null,
): StartButtons {
  if (heroClass === 'HUNTRESS' && !bossSlain) {
    return { kind: 'locked' };
  }
  if (saved === null) {
    return { kind: 'new' };
  }
  return {
    kind: 'saved',
    summary: t('StartScene.depthLevel', { depth: saved.depth, level: saved.level }),
    challenges: saved.challenges,
  };
}

/** 一开始选中上次玩的职业；没存过或者认不出时是第一个。 */
export function initialClass(stored: string | null): HeroClass {
  return HeroClass.values.find((one) => one === stored) ?? 'WARRIOR';
}

/** 点「New Game」以后做什么：有存档先确认，确认过了（或没有存档）第一次玩先看介绍。 */
export function newGameStep(
  saved: boolean,
  confirmed: boolean,
  intro: boolean,
): 'confirm' | 'intro' | 'start' {
  if (saved && !confirmed) {
    return 'confirm';
  }
  return intro ? 'intro' : 'start';
}
