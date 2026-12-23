// 现在是哪一页，和离开地牢以后去哪一页。新写的。
// 浏览器的后退键第一版不接：页面切换不写进浏览器的历史，按后退键会离开本站。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { DungeonExit, Launch } from './pages';

export type Page =
  | { readonly kind: 'title' }
  | { readonly kind: 'start'; readonly error: string | null }
  | { readonly kind: 'rankings' }
  | { readonly kind: 'badges' }
  | { readonly kind: 'about' }
  | { readonly kind: 'dungeon'; readonly launch: Launch }
  | {
      readonly kind: 'surface';
      readonly heroClass: HeroClass;
      readonly night: boolean;
      readonly badge: string | null;
    }
  | { readonly kind: 'amulet'; readonly heroClass: HeroClass; readonly noText: boolean };

/** restart 是直接开下一局，其余是换页。 */
export function pageAfterDungeon(exit: DungeonExit): Page {
  switch (exit.kind) {
    case 'menu':
      return { kind: 'title' };
    case 'rankings':
      return { kind: 'rankings' };
    case 'start':
      return { kind: 'start', error: null };
    case 'surface':
    case 'amulet':
      return exit;
    case 'restart':
      // 和原版一样，死后重开跳过第一章的故事。
      return {
        kind: 'dungeon',
        launch: {
          kind: 'new',
          heroClass: exit.heroClass,
          challenges: exit.challenges,
          skipFirstStory: true,
        },
      };
  }
}
