// 配额累计数的表，药水页、卷轴页和楼层页用同一种写法。

import type { RenderContext } from './category';
import { html, type Html, percent } from './html';
import type { PlacedUpTo } from './quota';

/** 一格里的几种个数和各自的概率。 */
function outcomesCell(ctx: RenderContext, { outcomes }: PlacedUpTo): Html {
  const [only] = outcomes;
  if (outcomes.length === 1 && only !== undefined) {
    return html`${only.value}`;
  }
  return html`${outcomes.map(
    ({ value, p }) => html`<div>${ctx.common('countChance', { n: value, p: percent(p) })}</div>`,
  )}`;
}

/** 第一列是算到哪里为止，后面每个 columns 一列。 */
export function placedRows(
  ctx: RenderContext,
  columns: readonly (readonly PlacedUpTo[])[],
): Html[][] {
  const [first = []] = columns;
  return first.map((row, i) => [
    i === first.length - 1 ? ctx.common('wholeRun') : ctx.common('upToFloor', { depth: row.depth }),
    ...columns.map((column) => {
      const one = column[i];
      return one === undefined ? html`` : outcomesCell(ctx, one);
    }),
  ]);
}
