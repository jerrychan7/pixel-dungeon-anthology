// 地牢页和别的页面之间传的数据。新写的。

import type { HeroClass } from '@logic/actors/hero/HeroClass';

/** 开新的一局。 */
export interface NewGame {
  readonly kind: 'new';
  readonly heroClass: HeroClass;
  readonly challenges: number;
  readonly skipFirstStory: boolean;
}

/** 进地牢时做什么。 */
export type Launch = NewGame | { readonly kind: 'continue'; readonly heroClass: HeroClass };

/** 离开地牢去哪里。离开以前，这一层已经关掉了。 */
export type DungeonExit =
  | { readonly kind: 'menu'; readonly notice?: string }
  /** 死后或通关后看排行榜 */
  | { readonly kind: 'rankings' }
  | { readonly kind: 'restart'; readonly heroClass: HeroClass; readonly challenges: number }
  /** 换层、开局或读档出错以后，回选职业页 */
  | { readonly kind: 'start' }
  /** 走到了地面，徽章已经给过 */
  | {
      readonly kind: 'surface';
      readonly heroClass: HeroClass;
      readonly night: boolean;
      /** 走到地面这一步得到的徽章的名字 */
      readonly badge: string | null;
    }
  /** 打开护身符页 */
  | { readonly kind: 'amulet'; readonly heroClass: HeroClass; readonly noText: boolean };
