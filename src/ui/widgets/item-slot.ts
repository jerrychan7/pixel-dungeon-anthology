// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#NBARS) 里耐久方块个数的算法，
// 和新写的物品格可读名称。

import type { ItemView } from '@logic/query-types';

export const DURABILITY_BARS = 3;

/** 绿色方块的个数。durability 是耐久和最大耐久的比。 */
export function greenBars(durability: number): number {
  return Math.min(DURABILITY_BARS, Math.max(0, Math.round(DURABILITY_BARS * durability)));
}

// 钥匙左上角的文字末尾带 U+007F，原版的位图字体把它画成表示层数的小图。系统字体画不出来，
// 这里拿掉它，由格子改画 Icons.DEPTH。
const DEPTH_MARK = '\u007F';

export function splitDepthMark(text: string | null): { text: string | null; depth: boolean } {
  const depth = text?.includes(DEPTH_MARK) === true;
  return { text: depth ? text.replace(DEPTH_MARK, '') : text, depth };
}

/** 读屏软件读出的名称：格子里画出来的信息都写成字。 */
export function slotLabel(item: ItemView): string {
  const parts = [item.name];
  if (item.topLeft !== null && item.topLeft !== '') {
    const { text, depth } = splitDepthMark(item.topLeft);
    parts.push(depth ? `depth ${text}` : (text ?? ''));
  }
  if (item.strength !== null) {
    const strength = item.strength.text.replace(/[:?]/g, '');
    const typical = item.strength.text.endsWith('?') ? ' (typical)' : '';
    const tooWeak = item.strength.tone === 'degraded' ? ', too heavy' : '';
    parts.push(`strength ${strength}${typical}${tooWeak}`);
  }
  if (item.level !== null && item.level.text !== '') {
    parts.push(`level ${item.level.text}`);
  }
  if (item.equipped) {
    parts.push('equipped');
  }
  if (item.mark !== null) {
    parts.push(item.mark);
  }
  if (item.durability !== null) {
    parts.push(`durability ${greenBars(item.durability)} of ${DURABILITY_BARS}`);
  }
  return parts.join(', ');
}
