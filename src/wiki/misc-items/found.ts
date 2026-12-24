// 条目里“每层捡到的概率”那一行：把各层的数归成一两句话。

import { type Html, type HtmlValue, html, percent } from '../core/html';
import type { RenderContext } from '../core/category';
import { pickupChance } from '../core/found';
import type { FoundOnFloor } from '../core/types';

interface Floor {
  readonly depth: number;
  readonly p: number;
}

// 五个区域里除首领层和第 21 层以外的层。
const NORMAL_FLOORS = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19, 22, 23, 24];
// 实验室固定出现在这些层（RegularLevel 按层数排房间），铁钥匙和金钥匙的概率跟着不同。
const isLabFloor = (depth: number): boolean => depth % 5 === 2;

/** 中文用全角标点和顿号。 */
export function marks(ctx: RenderContext): { list: string; colon: string; semicolon: string } {
  return ctx.language.startsWith('zh')
    ? { list: '、', colon: '：', semicolon: '；' }
    : { list: ', ', colon: ': ', semicolon: '; ' };
}

// 连续的层数写成一段。
function spans(depths: readonly number[]): string[] {
  const out: [number, number][] = [];
  for (const depth of depths) {
    const last = out.at(-1);
    if (last !== undefined && last[1] === depth - 1) {
      last[1] = depth;
    } else {
      out.push([depth, depth]);
    }
  }
  return out.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`));
}

function where(ctx: RenderContext, floors: readonly Floor[]): Html {
  const depths = floors.map((floor) => floor.depth);
  if (depths.join() === NORMAL_FLOORS.join()) {
    return ctx.text('found.normal');
  }
  const key = depths.length === 1 ? 'found.depth' : 'found.depths';
  return ctx.text(key, { list: spans(depths).join(marks(ctx).list) });
}

const mean = (floors: readonly Floor[]): number =>
  floors.reduce((sum, floor) => sum + floor.p, 0) / floors.length;

// 抽样值只写整数百分比。
const rounded = (p: number): HtmlValue => percent(Math.round(p * 100) / 100);

function clauses(ctx: RenderContext, floors: readonly Floor[]): Html[] {
  if (floors.length === 0) {
    return [];
  }
  const lab = floors.filter((floor) => isLabFloor(floor.depth));
  const rest = floors.filter((floor) => !isLabFloor(floor.depth));
  if (lab.length > 0 && rest.length > 0) {
    const [low, high] = [mean(lab), mean(rest)].toSorted((a, b) => a - b);
    // 两组差得多才分开写。
    if ((high ?? 0) - (low ?? 0) >= 0.04 && (high ?? 0) >= (low ?? 0) * 1.3) {
      return [lab, rest].map((group, i) =>
        ctx.text('found.about', {
          where: i === 0 ? where(ctx, group) : ctx.text('found.others'),
          chance: rounded(mean(group)),
        }),
      );
    }
  }
  return [ctx.text('found.about', { where: where(ctx, floors), chance: rounded(mean(floors)) })];
}

/** 不靠商店能捡到它的那些层。 */
export function pickupFloors(rows: readonly FoundOnFloor[]): Floor[] {
  return rows
    .map((row) => ({ depth: row.depth, p: pickupChance(row) }))
    .filter((floor) => floor.p > 0)
    .toSorted((a, b) => a.depth - b.depth);
}

export function pickupLine(ctx: RenderContext, rows: readonly FoundOnFloor[]): Html | false {
  const floors = pickupFloors(rows);
  if (floors.length === 0) {
    return false;
  }
  const sure = floors.filter((floor) => floor.p === 1);
  const parts = [
    ...(sure.length > 0 ? [ctx.text('found.sure', { where: where(ctx, sure) })] : []),
    ...clauses(
      ctx,
      floors.filter((floor) => floor.p < 1),
    ),
  ];
  const { colon, semicolon } = marks(ctx);
  return html`<p>
    ${ctx.common('pickupTitle')}${colon}${parts.map((part, i) => html`${i > 0 && semicolon}${part}`)}
  </p>`;
}
