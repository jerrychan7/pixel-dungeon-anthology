// AI 开新局或读档之前的检查，和选职业页的规则一致。全新编写。

import { openRefusals } from '@agent/messages';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { GameQueries } from '@logic/GameQueries';
import { GamesInProgress } from '@logic/GamesInProgress';
import { isGameDamaged } from '../damaged-game';
import type { Launch } from '../pages/pages';
import { type Saved, startButtons } from '../pages/start-state';

export type OpenRequest =
  | { readonly kind: 'new'; readonly heroClass: HeroClass; readonly replace: boolean }
  | { readonly kind: 'continue'; readonly heroClass: HeroClass };

export type OpenPlan = { readonly refused: string } | { readonly launch: Launch };

/** 正在地牢里、还活着的那一局 */
export interface Playing extends Saved {
  readonly heroClass: HeroClass;
}

/**
 * playing 是现在地牢里的那一局，它和要开的职业相同时按它算存档：写盘可能失败过，只看文件不够。
 * challenges 是设置里选的挑战。
 */
export function planOpen(
  request: OpenRequest,
  playing: Playing | null,
  challenges: number,
): OpenPlan {
  const { kind, heroClass } = request;
  const name = heroClass.toLowerCase();
  // 不信记下的摘要，重新读游戏文件。
  GamesInProgress.setUnknown(heroClass);
  const saved = playing?.heroClass === heroClass ? playing : GameQueries.savedGame(heroClass);
  // 只有女猎手要看徽章，读徽章也要读文件。
  const bossSlain = heroClass === 'HUNTRESS' && GameQueries.isBadgeUnlocked('BOSS_SLAIN_3');
  if (startButtons(heroClass, bossSlain, saved).kind === 'locked') {
    return { refused: openRefusals.locked(name) };
  }
  if (kind === 'continue') {
    if (saved !== null) {
      return { launch: { kind: 'continue', heroClass } };
    }
    const refused = isGameDamaged(heroClass) ? openRefusals.unreadable : openRefusals.noSave;
    return { refused: refused(name) };
  }
  if (!request.replace && saved !== null) {
    return { refused: openRefusals.hasSave(name, saved.depth, saved.level) };
  }
  // 读不出来的存档也是玩家的，现在查不了也一样，不写 replace 不动它。
  if (!request.replace && isGameDamaged(heroClass)) {
    return { refused: openRefusals.damaged(name) };
  }
  // 不看介绍页，也不改「看过介绍」的记录。
  return { launch: { kind: 'new', heroClass, challenges, skipFirstStory: false } };
}
