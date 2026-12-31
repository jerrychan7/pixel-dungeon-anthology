// 不在地牢里时给 AI 看的东西：现在是哪一页、各职业有没有存档。全新编写。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { GameQueries } from '@logic/GameQueries';
import type { MenuView, SaveSlot } from './types';

function slot(heroClass: HeroClass): SaveSlot {
  const saved = GameQueries.savedGame(heroClass);
  const damaged = saved === null && GameQueries.isGameDamaged(heroClass);
  return {
    heroClass,
    // 和选职业页一样：女猎手要先打败第三个首领。
    locked: heroClass === 'HUNTRESS' && !GameQueries.isBadgeUnlocked('BOSS_SLAIN_3'),
    saved: saved === null ? null : { depth: saved.depth, level: saved.level },
    ...(damaged ? { damaged } : {}),
  };
}

export function menuView(page: MenuView['page'], rev: number, savesReady: boolean): MenuView {
  // 存档没打开时查了会把「没有存档」记下来，打开以后选职业页上就看不到，开新局也会盖掉它。
  const readable = savesReady && page !== 'loading';
  return { rev, page, classes: readable ? HeroClass.values.map(slot) : [] };
}
