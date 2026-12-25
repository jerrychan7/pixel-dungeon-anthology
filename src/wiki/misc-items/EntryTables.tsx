// 条目里的表格：随机效果、中毒、各层的数值、各职业能做什么；还有袋子装得下什么。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { capitalizeShown } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { EntryLink, PageLink } from '../components/links';
import { EntryLinks, joined, marksOf } from '../components/List';
import { percent, range, Turns } from '../components/numbers';
import { Table } from '../components/Table';
import { must } from '../core/must';
import { anchorOf } from '../core/anchors';
import { type PageInfo, usePage } from '../core/page-context';
import type { PageId } from '../core/pages';
import type { Effect, Entry } from './collect';

function effectText(ctx: PageInfo, effect: Effect): JSX.Element {
  if (effect.kind === 'nothing') {
    return ctx.text('effect.nothing');
  }
  if (effect.kind === 'heal') {
    return ctx.text('effect.heal', { percent: percent(must(effect.heal) / 100) });
  }
  if (effect.kind === 'cure') {
    return ctx.text('effect.cure', { list: <EntryLinks ids={effect.cured} traditional /> });
  }
  const buff = <EntryLink id={must(effect.buff)} />;
  if (effect.buff === 'actors.buffs.Barkskin') {
    return (
      <>
        {buff} {ctx.text('effect.barkskin', { percent: percent(must(effect.strength) / 100) })}
      </>
    );
  }
  if (effect.buff === 'actors.buffs.Poison') {
    return buff;
  }
  // 燃烧每回合都可能提前熄灭。
  if (effect.buff === 'actors.buffs.Burning') {
    return ctx.text('effect.upTo', { buff, turns: <Turns n={must(effect.turns)} /> });
  }
  return (
    <>
      {buff} <Turns n={must(effect.turns)} />
    </>
  );
}

export function EntryTables(props: { entry: Entry }) {
  const ctx = usePage();
  const { entry } = props;
  const out: JSX.Element[] = [];
  if (entry.effects !== undefined) {
    out.push(
      <Table
        head={[ctx.text('head.effect'), ctx.common('chance')]}
        rows={entry.effects.map((effect) => [effectText(ctx, effect), percent(effect.chance)])}
      />,
    );
  }
  const poison = entry.poison;
  if (poison !== undefined) {
    const byDepth = poison[0]?.depth !== undefined;
    out.push(
      <p>{ctx.text(byDepth ? 'poisonByDepth' : 'poisonByHealth')}</p>,
      <Table
        head={[
          byDepth ? ctx.common('depth') : ctx.text('head.maxHealth'),
          ctx.common('duration'),
          ctx.common('damage'),
        ]}
        rows={poison.map((row) => [
          row.depth ?? row.maxHealth ?? 0,
          <Turns n={row.turns} />,
          row.damage,
        ])}
      />,
    );
  }
  if (Array.isArray(entry.damage)) {
    out.push(
      <Table
        head={[ctx.common('depth'), ctx.common('damage')]}
        rows={entry.damage.map((row) => [row.depth, range(row.damage.min, row.damage.max)])}
      />,
    );
  }
  if (entry.amount !== undefined) {
    out.push(
      <Table
        head={[ctx.common('depth'), ctx.text('head.pile')]}
        rows={entry.amount.map((row) => [row.depth, range(row.amount.min, row.amount.max)])}
      />,
    );
  }
  if (Array.isArray(entry.heal)) {
    out.push(
      <Table
        head={[
          ctx.common('depth'),
          ctx.text('head.healed'),
          capitalizeShown(HeroClass.title('HUNTRESS')),
        ]}
        rows={entry.heal.map((row) => [row.depth, row.heal, row.huntress])}
      />,
    );
  }
  if (entry.drink !== undefined) {
    out.push(
      <Table
        head={[ctx.text('head.drops'), ctx.text('head.healedShare')]}
        rows={entry.drink.map((row) => [row.drops, percent(row.percent / 100)])}
      />,
    );
  }
  if (entry.bee !== undefined) {
    out.push(
      <Table
        head={[ctx.common('depth'), ctx.common('health'), ctx.common('damage')]}
        rows={entry.bee.map((row) => [
          row.depth,
          row.health,
          range(row.damage.min, row.damage.max),
        ])}
      />,
    );
  }
  if (entry.classes !== undefined) {
    out.push(
      <Table
        head={[ctx.text('head.class'), ctx.text('head.ways')]}
        rows={entry.classes.map((row) => [
          capitalizeShown(HeroClass.title(row.heroClass)),
          joined(
            row.ways.map((way) => (way === 'NONE' ? '' : capitalizeShown(HeroSubClass.title(way)))),
            ' / ',
          ),
        ])}
      />,
    );
  }
  return out;
}

// 袋子装哪些东西。整页都能装的只链到那一页。
export function Holds(props: { entry: Entry }) {
  const ctx = usePage();
  const { entry } = props;
  if (entry.holds === undefined) {
    return false;
  }
  const pages = new Map<PageId, string[]>();
  for (const id of entry.holds) {
    const { page } = anchorOf(id);
    pages.set(page, [...(pages.get(page) ?? []), id]);
  }
  const parts = [...pages].map(([page, ids]) => {
    if (page === 'wands' || page === 'scrolls') {
      return <PageLink page={page} />;
    }
    return <EntryLinks ids={ids} traditional />;
  });
  return (
    <p>
      {ctx.text('holds', {
        size: must(entry.size),
        list: joined(parts, marksOf(ctx.language, true).comma),
      })}
    </p>
  );
}
