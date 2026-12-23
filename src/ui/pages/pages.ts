// 地牢页和别的页面之间传的数据。新写的。

import type { HeroClass } from '@logic/actors/hero/HeroClass';

/** 进地牢时做什么。 */
export type Launch =
  | {
      readonly kind: 'new';
      readonly heroClass: HeroClass;
      readonly challenges: number;
      readonly skipFirstStory: boolean;
    }
  | { readonly kind: 'continue'; readonly heroClass: HeroClass };

/** 离开地牢去哪里。离开以前，这一层已经关掉了。 */
export type DungeonExit =
  | { readonly kind: 'menu'; readonly notice?: string }
  | { readonly kind: 'restart'; readonly heroClass: HeroClass; readonly challenges: number };
