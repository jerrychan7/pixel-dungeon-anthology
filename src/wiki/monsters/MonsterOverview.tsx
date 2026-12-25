// 页首总表：每种怪一行，写出现层数和几项常看的数。

import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { joined, marksOf } from '../components/List';
import { ltr, percent, range, span } from '../components/numbers';
import { Overview, type OverviewRow } from '../components/Overview';
import { MobSprite } from '../components/Sprite';
import { markupOf } from '../core/markup';
import { type PageInfo, usePage } from '../core/page-context';
import type { Range } from '../core/types';
import { type Data, type MonsterRow, QUEST_DEPTHS } from './collect';
import { REGULAR_DEPTHS } from './floors';
import { onlyRanged } from './Moves';
import { chances } from './StatTables';

// 几个层数写成几段。中间只隔着不出普通怪物的层（首领层等）时算连着。
function floorRuns(depths: readonly number[], ctx: PageInfo): JSX.Element {
  const runs: { from: number; to: number }[] = [];
  for (const depth of depths) {
    const last = runs.at(-1);
    if (last !== undefined && REGULAR_DEPTHS.every((one) => one <= last.to || one >= depth)) {
      last.to = depth;
    } else {
      runs.push({ from: depth, to: depth });
    }
  }
  return joined(
    runs.map(({ from, to }) => range(from, to)),
    marksOf(ctx.language).comma,
  );
}

// 有固定出怪层的按最早出现的层排，稀有变种紧跟常见种。其余的（任务、特殊房间等）另成一组。
function overviewGroups(data: Data): MonsterRow[][] {
  const first = (monster: MonsterRow): number => monster.floors[0]?.depth ?? 0;
  const spawned = data.monsters.filter((monster) => monster.floors.length > 0);
  const common = spawned
    .filter((monster) => monster.variantOf === null)
    .toSorted((a, b) => first(a) - first(b));
  return [
    common.flatMap((monster) => [
      monster,
      ...spawned.filter((one) => one.variantOf === monster.id),
    ]),
    data.monsters.filter((monster) => monster.floors.length === 0),
  ];
}

// 总表里一个怪在某一层的数。
interface Figures {
  readonly health: number;
  readonly damage: Range | null;
  readonly armor: number;
  readonly youHit: number;
  readonly hitsYou: Range;
}

const single = (value: number): Range => ({ min: value, max: value });

// 数值固定的怪只有一份；随层数变的给第一层和最后一层两份。
function figures(monster: MonsterRow): readonly Figures[] {
  const rows = monster.byDepth;
  if (rows === undefined) {
    const { health, damage, armor, youHit = 0, hitsYou = 0 } = monster;
    return [{ health, damage, armor, youHit, hitsYou: single(hitsYou) }];
  }
  return [rows.at(0), rows.at(-1)].flatMap((row) => (row === undefined ? [] : [row]));
}

// 第一层和最后一层的数分两行；两行一样时只写一行。
function twoFloors(ends: readonly Figures[], cell: (one: Figures) => JSX.Element): JSX.Element {
  const [first = null, last = first] = ends.map(cell);
  return markupOf(() => first) === markupOf(() => last)
    ? first
    : [
        first,
        <>
          <br />
          <bdi dir="ltr" class="wraps arrow">
            → {last}
          </bdi>
        </>,
      ];
}

function rangedLine(value: JSX.Element, ctx: PageInfo): JSX.Element {
  return (
    <small>
      {ctx.text('rangedTag')}
      <br />
      {value}
    </small>
  );
}

function damageCell(monster: MonsterRow, ctx: PageInfo): JSX.Element {
  // 活化石像的伤害随手里的武器变，写在条目的表里。
  if (monster.weapons !== undefined) {
    return <EntryLink id={monster.id}>{ctx.text('byWeapon')}</EntryLink>;
  }
  const value = twoFloors(figures(monster), ({ damage }) =>
    damage === null ? null : span(damage),
  );
  if (onlyRanged(monster)) {
    return [<small>{ctx.text('rangedTag')}</small>, value];
  }
  return [value, monster.zap !== undefined && rangedLine(span(monster.zap.damage), ctx)];
}

function hitsYouCell(monster: MonsterRow, ctx: PageInfo): JSX.Element {
  const value = twoFloors(figures(monster), ({ hitsYou }) => chances(hitsYou));
  // 邪眼没有近战，取到的命中率就是光束的。
  if (onlyRanged(monster) || (monster.damage === null && monster.zap !== undefined)) {
    return [<small>{ctx.text('rangedTag')}</small>, value];
  }
  return [value, monster.zap !== undefined && rangedLine(percent(monster.zap.hitsYou), ctx)];
}

// 名字下面的小字：稀有变种，或者分两行的数各是哪一层。
function nameTag(monster: MonsterRow, ctx: PageInfo): JSX.Element {
  if (monster.variantOf !== null) {
    return ctx.text('variantTag');
  }
  const first = monster.byDepth?.at(0);
  const last = monster.byDepth?.at(-1);
  return (
    first !== undefined &&
    last !== undefined && (
      <>
        {ctx.common('floor', { depth: ltr(first.depth) })} →
        <br />
        {ctx.common('floor', { depth: ltr(last.depth) })}
      </>
    )
  );
}

function overviewRow(monster: MonsterRow, ctx: PageInfo): OverviewRow {
  const ends = figures(monster);
  const { id } = monster;
  const depths =
    monster.floors.length > 0
      ? monster.floors.map(({ depth }) => depth)
      : (monster.byDepth?.map(({ depth }) => depth) ?? QUEST_DEPTHS);
  // 有的怪物颜色很深，在页面的底色上看不清，垫一格它最早出现的那个区域的地板；食人鱼住在水里，垫水面。
  const region = Math.floor((Math.min(...depths) - 1) / 5);
  const swims = id === 'actors.mobs.Piranha';
  const ground = swims ? 'water' : 'floor';
  return {
    id,
    picture: (
      <span class={swims ? 'tile water' : 'tile'} style={`--floor:var(--${ground}-${region})`}>
        <MobSprite id={id} />
      </span>
    ),
    note: nameTag(monster, ctx),
    cells: [
      floorRuns(depths, ctx),
      twoFloors(ends, ({ health }) => ltr(health)),
      damageCell(monster, ctx),
      twoFloors(ends, ({ youHit }) => percent(youHit)),
      hitsYouCell(monster, ctx),
      twoFloors(ends, ({ armor }) => range(0, armor)),
    ],
  };
}

export function MonsterOverview(props: { data: Data }) {
  const ctx = usePage();
  return (
    <Overview
      tables={[
        {
          caption: ctx.common('page.monsters'),
          columns: [
            { label: ctx.text('monster') },
            { label: ctx.common('depth') },
            { label: ctx.common('health') },
            { label: ctx.common('damage') },
            { label: ctx.common('youHit') },
            { label: ctx.common('hitsYou'), wide: true },
            { label: ctx.common('armor'), wide: true },
          ],
          note: ctx.text('hitAgainst'),
          groups: overviewGroups(props.data).map((group, i) => ({
            ...(i > 0 && { heading: ctx.text('notSpawned') }),
            rows: group.map((one) => overviewRow(one, ctx)),
          })),
        },
      ]}
    />
  );
}
