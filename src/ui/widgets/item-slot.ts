// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#NBARS) 里耐久方块个数的算法，
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#EQUIPPED,Placeholder) 里底色的选法，以及新写的物品格可读名称。
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#isIdentified,isEquipped)。

import { t } from '@ui/widgets/i18n';
import type { ItemView } from '@logic/queries/item-view';

export const DURABILITY_BARS = 3;

/** 绿色方块的个数。durability 是耐久和最大耐久的比。 */
export function greenBars(durability: number): number {
  return Math.min(DURABILITY_BARS, Math.max(0, Math.round(DURABILITY_BARS * durability)));
}

// 钥匙左上角的文字末尾带 U+007F，原版的位图字体把它画成表示层数的小图。WebKit 把这个字符画成空白，
// 所以网页字体在 U+E000 放了同一个字形，画出来以前换过去。
const DEPTH_MARK = '\u007F';

export function shownText(text: string | null): string | null {
  return text?.replace(DEPTH_MARK, '\uE000') ?? null;
}

/** 读屏软件读出的名称：格子里画出来的信息都写成字。 */
export function slotLabel(item: ItemView): string {
  // 用不带后缀的名字：item.name 是 toString()，数量、等级、力量要求、充能这些后缀下面各有一项，
  // 用它会读两遍。后缀里只有「损坏」下面没有，单独加一项。
  const parts = [item.plainName];
  if (item.broken) {
    parts.push(t('ItemSlot.broken'));
  }
  if (item.topLeft !== null && item.topLeft !== '') {
    const { topLeft } = item;
    parts.push(
      topLeft.includes(DEPTH_MARK)
        ? t('ItemSlot.depth', { depth: topLeft.replace(DEPTH_MARK, '') })
        : topLeft,
    );
  }
  if (item.strength !== null) {
    const strength = item.strength.text.replace(/[:?]/g, '');
    parts.push(
      item.strength.text.endsWith('?')
        ? t('ItemSlot.strengthTypical', { strength })
        : t('ItemSlot.strength', { strength }),
    );
    if (item.strength.tone === 'degraded') {
      parts.push(t('ItemSlot.tooHeavy'));
    }
  }
  if (item.level !== null && item.level.text !== '') {
    parts.push(t('ItemSlot.level', { level: item.level.text }));
  }
  if (item.equipped) {
    parts.push(t('ItemSlot.equipped'));
  }
  if (item.mark !== null) {
    parts.push(item.mark === 'cursed' ? t('ItemSlot.cursed') : t('ItemSlot.unidentified'));
  }
  if (item.durability !== null) {
    parts.push(
      t('ItemSlot.durability', { green: greenBars(item.durability), total: DURABILITY_BARS }),
    );
  }
  return parts.join(t('ItemSlot.separator'));
}

/** 格子底色和变淡用的类名。占位格用穿着的底色，原版的占位物品算穿着。 */
export function slotClasses(slot: {
  readonly item: ItemView | null;
  readonly placeholder?: number | undefined;
  readonly plain?: boolean | undefined;
  readonly dimmed?: boolean | undefined;
}): Record<string, boolean> {
  const plain = slot.plain === true;
  const { item } = slot;
  return {
    'pd-equipped':
      !plain && (item === null ? slot.placeholder !== undefined : item.equipped === true),
    'pd-cursed': !plain && item?.mark === 'cursed',
    'pd-unidentified': !plain && item?.mark === 'unidentified',
    'pd-plain': plain,
    'pd-dimmed': slot.dimmed === true,
  };
}
