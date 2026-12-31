// 地牢以外的页面要的数据。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#updateClass)、[WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WndClass,PerksTab,MasteryTab)、[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#create)。
// 这里的查询第一次调用时可能读文件，读到的内容记在内存里，不影响规则。

import { DungeonSaves } from '@logic/DungeonSaves';
import { files } from '@logic/outside';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { capitalizeShown } from '@shared/i18n';
import { describeResult } from '@logic/result-cause';
import type { HeroClass as HeroClassName } from '@logic/actors/hero/HeroClass';
import { GamesInProgressInfo } from '@logic/GamesInProgress';
import { Badge } from '@content/Badge';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Badges } from '@logic/Badges';
import { GamesInProgress } from '@logic/GamesInProgress';
import { Rankings } from '@logic/Rankings';

export interface SavedGameView {
  readonly depth: number;
  readonly level: number;
  readonly challenges: boolean;
}

export interface ClassInfoView {
  readonly title: string;
  readonly perks: readonly string[];
  /** 专精徽章解锁了没有：解锁了名字换颜色，职业窗口多一页 */
  readonly masteryUnlocked: boolean;
  readonly mastery: string;
}

export interface BadgeView {
  readonly badge: Badge;
  readonly description: string;
  readonly image: number;
}

export interface RankingView {
  readonly info: string | null;
  readonly win: boolean;
  readonly heroClass: HeroClassName;
  readonly armorTier: number;
  readonly score: number;
  readonly gameFile: string;
}

export interface RankingsView {
  readonly records: readonly RankingView[];
  /** 最近一局在 records 里的位置 */
  readonly latest: number;
  readonly total: number;
  readonly won: number;
  readonly showTotal: boolean;
}

export function savedGame(cl: HeroClassName): SavedGameView | null {
  const info: GamesInProgressInfo | null = GamesInProgress.check(cl);
  return info === null
    ? null
    : { depth: info.depth, level: info.level, challenges: info.challenges };
}

const SUBCLASSES = {
  WARRIOR: ['GLADIATOR', 'BERSERKER'],
  MAGE: ['BATTLEMAGE', 'WARLOCK'],
  ROGUE: ['FREERUNNER', 'ASSASSIN'],
  HUNTRESS: ['SNIPER', 'WARDEN'],
} as const;

// 新写的，见 [文件坏了](/docs/research/original/dungeon-and-badges.md#文件坏了)。没有文件时是假。
export function isGameDamaged(cl: HeroClassName): boolean {
  try {
    const bundle = files.read(DungeonSaves.gameFile(cl));
    if (bundle !== null) {
      DungeonSaves.preview(new GamesInProgressInfo(), bundle);
    }
    return false;
  } catch (error) {
    // 漏登记是程序写错，文件本身可能是好的。
    if (error instanceof NotRegisteredError) {
      throw error;
    }
    return true;
  }
}

export function isBadgeUnlocked(badge: Badge): boolean {
  Badges.loadGlobal();
  return Badges.isUnlocked(badge);
}

export function classInfo(cl: HeroClassName): ClassInfoView {
  return {
    title: capitalizeShown(HeroClass.title(cl)),
    perks: [...HeroClass.perks(cl)],
    masteryUnlocked: isBadgeUnlocked(HeroClass.masteryBadge(cl)),
    mastery: SUBCLASSES[cl].map((sub) => HeroSubClass.desc(sub)).join('\n\n'),
  };
}

// global 是全部局的徽章，local 是现在读进来的这一局的。
export function badges(which: 'global' | 'local'): BadgeView[] {
  Badges.loadGlobal();
  return Badges.filtered(which === 'global').map((badge) => ({
    badge,
    description: Badge.description(badge),
    image: Badge.image(badge),
  }));
}

export function rankings(): RankingsView {
  Rankings.load();
  return {
    records: Rankings.records.map(
      ({ info, cause, win, heroClass, armorTier, score, gameFile }) => ({
        info: info === null ? null : describeResult(info, cause),
        win,
        heroClass,
        armorTier,
        score,
        gameFile,
      }),
    ),
    latest: Rankings.lastRecord,
    total: Rankings.totalNumber,
    won: Rankings.wonNumber,
    showTotal: Rankings.totalNumber >= Rankings.TABLE_SIZE,
  };
}
