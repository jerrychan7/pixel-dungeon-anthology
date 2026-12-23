// 英雄窗口、查看窗口里要算的数据，都是纯函数。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#StatsTab,BuffsTab)、
// 对应 [WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell)、
// 对应 [WndInfoPlant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoPlant.java#WndInfoPlant)。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#TXT_EXP,TXT_STR,TXT_HEALTH,TXT_GOLD,TXT_DEPTH,statSlot)。

import { t } from '@ui/windows/i18n';
import { Assets } from '@content/Assets';
import { gridRect, type SheetRect } from '@content/sheets';
import type { HeroSheetView } from '@logic/queries/windows';

export type StatRow = readonly [label: string, value: string];

/** 英雄窗口第一页的数值，两组之间空一段。 */
export function heroStats(sheet: HeroSheetView): readonly (readonly StatRow[])[] {
  return [
    [
      [t('WndHero.strength'), String(sheet.strength)],
      [t('WndHero.health'), `${sheet.hp}/${sheet.ht}`],
      [t('WndHero.experience'), `${sheet.exp}/${sheet.maxExp}`],
    ],
    [
      [t('WndHero.goldCollected'), String(sheet.goldCollected)],
      [t('WndHero.maximumDepth'), String(sheet.deepestFloor)],
    ],
  ];
}

export const largeBuffRect = (icon: number): SheetRect => gridRect(Assets.BUFFS_LARGE, 16, icon);

/** 水取水面贴图的左上角一格，其余按地形编号取地砖。 */
export function terrainRect(
  tiles: string | null,
  water: string | null,
  tile: number,
): SheetRect | null {
  if (water !== null) {
    return gridRect(water, 16, 0);
  }
  return tiles === null ? null : gridRect(tiles, 16, tile);
}

export const plantRect = (image: number): SheetRect => gridRect(Assets.PLANTS, 16, image);
