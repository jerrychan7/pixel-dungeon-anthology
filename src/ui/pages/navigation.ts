// 现在是哪一页，和离开地牢以后去哪一页。新写的。
// 浏览器的后退按钮第一版不接：页面切换不写进浏览器的历史，按后退按钮会离开本站。
// 安卓的返回手势是另一回事，见 back-gesture.ts。
// 对应 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#noStory)。
// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#noFade)。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { DungeonExit, Launch, NewGame } from './pages';

export type Page =
  | { readonly kind: 'title' }
  | { readonly kind: 'start'; readonly error: string | null }
  | { readonly kind: 'rankings' }
  | { readonly kind: 'badges' }
  | { readonly kind: 'about' }
  /** 第一次玩时开局前的介绍页，关掉以后照 launch 进地牢 */
  | { readonly kind: 'intro'; readonly launch: NewGame }
  | { readonly kind: 'dungeon'; readonly launch: Launch }
  | {
      readonly kind: 'surface';
      readonly heroClass: HeroClass;
      readonly night: boolean;
      readonly badge: string | null;
    }
  | { readonly kind: 'amulet'; readonly heroClass: HeroClass; readonly noText: boolean };

const MENU_PAGES: ReadonlySet<Page['kind']> = new Set([
  'title',
  'start',
  'rankings',
  'badges',
  'about',
]);

/**
 * 换页时新的一页要不要从黑色淡入，from 是 null 表示刚打开网页。菜单类页面之间直接换；
 * 启动、从地牢、结局页、护身符页回来，以及进介绍页、结局页、护身符页时淡入。地牢页的淡入归画面。
 */
export function fadesIn(from: Page['kind'] | null, to: Page['kind']): boolean {
  if (to === 'intro' || to === 'surface' || to === 'amulet') {
    return true;
  }
  return MENU_PAGES.has(to) && (from === null || !MENU_PAGES.has(from));
}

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
