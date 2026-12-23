// 地牢以外页面里的判断和排版数据，都是纯函数。
// 对应 [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#create,update)
// 对应 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#StatsTab,ItemsTab)。

import { t } from '@ui/windows/i18n';
import type { RankingView } from '@logic/GameInput';
import type { ItemRef } from '@logic/GameEvent';

export interface BadgeGrid {
  readonly columns: number;
  readonly rows: number;
  /** 一格的边长，原版像素 */
  readonly size: number;
}

/** width、height 是页面的大小，单位是原版像素。 */
export function badgeGrid(width: number, height: number): BadgeGrid {
  const landscape = width > height;
  const pw = Math.trunc(Math.min(width, (landscape ? 224 : 128) * 3)) - 16;
  const ph = Math.trunc(Math.min(height, (landscape ? 160 : 224) * 3)) - 32;
  const guess = Math.sqrt((pw * ph) / 27);
  const columns = Math.ceil(pw / guess);
  const rows = Math.ceil(ph / guess);
  // 原版的 pw / nCols 是整数除法。
  const size = Math.min(Math.trunc(pw / columns), Math.trunc(ph / rows));
  return { columns, rows, size };
}

/** 离下一次闪星光还有几秒。原版每帧以「经过的秒数 × 0.1」的概率闪一次。random 在 0 到 1 之间，不含 1。 */
export function nextSparkDelay(random: number): number {
  return -Math.log(1 - random) * 10;
}

export interface StatRow {
  readonly label: string;
  readonly value: number;
}

/** 排行榜第一页的数字，分成原版里隔开的几组。 */
export function statGroups(view: RankingView): readonly (readonly StatRow[])[] {
  return [
    [
      { label: t('WndRanking.strength'), value: view.strength },
      { label: t('WndRanking.health'), value: view.health },
    ],
    [
      {
        label: t('WndRanking.gameDuration'),
        value: Number.isNaN(view.duration) ? 0 : view.duration,
      },
    ],
    [
      { label: t('WndRanking.maximumDepth'), value: view.depth },
      { label: t('WndRanking.mobsKilled'), value: view.enemiesSlain },
      { label: t('WndRanking.goldCollected'), value: view.goldCollected },
    ],
    [
      { label: t('WndRanking.foodEaten'), value: view.foodEaten },
      { label: t('WndRanking.potionsCooked'), value: view.potionsCooked },
      { label: t('WndRanking.ankhsUsed'), value: view.ankhsUsed },
    ],
  ];
}

/** 第二页：每件一行带名字的，和最后并排不写名字的两件。 */
export function rankingItemRows(
  equipment: readonly ItemRef[],
  quickslots: readonly ItemRef[],
): { readonly labelled: readonly ItemRef[]; readonly compact: readonly ItemRef[] } {
  if (equipment.length >= 4 && quickslots.length === 2) {
    return { labelled: equipment, compact: quickslots };
  }
  return { labelled: [...equipment, ...quickslots], compact: [] };
}

export interface LightSpeck {
  /** 相对头像左上角，原版像素 */
  readonly x: number;
  readonly y: number;
  readonly angle: number;
  /** 出现前等几秒 */
  readonly delay: number;
}

/**
 * 选职业时头像上冒的 7 个光点，每 0.05 秒一个。原版从头像不透明的像素里取位置，
 * 这里取头像框中间的一块。
 */
export function lightSpecks(
  width: number,
  height: number,
  random: () => number,
): readonly LightSpeck[] {
  return Array.from({ length: 7 }, (_, i) => ({
    x: width * (0.2 + 0.6 * random()),
    y: height * (0.15 + 0.7 * random()),
    angle: 360 * random(),
    delay: 0.05 * i,
  }));
}
