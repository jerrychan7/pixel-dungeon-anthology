// 武器页和护甲页都用的几块。

import type { JSX } from '@solidjs/web';
import { EntryLink } from '../components/links';
import { List } from '../components/List';
import { percent, signed } from '../components/numbers';
import { Heading } from '../components/sections';
import { Table } from '../components/Table';
import { must } from '../core/must';
import { usePage } from '../core/page-context';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;

/** 表里列到的最高等级，再往上用一行写每级的变化。 */
export const TOP_LEVEL = 5;

/** 表只列到最高等级；再往上每级的变化相同，写成一行。 */
export function upToTop<T extends { readonly level: number }>(rows: readonly T[]): readonly T[] {
  return rows.filter(({ level }) => level <= TOP_LEVEL);
}

/** 各强化等级能用多少次。 */
export function Durability(props: { rows: Data['rules']['weapon']['durability'] }) {
  const ctx = usePage();
  const { rows } = props;
  const last = must(rows.at(-1));
  const floor = must(rows.find(({ hits }) => hits === last.hits));
  const before = must(rows.find(({ level }) => level === TOP_LEVEL - 1));
  const top = must(rows.find(({ level }) => level === TOP_LEVEL));
  return (
    <>
      <Table
        head={[ctx.common('level'), ctx.text('hits')]}
        rows={upToTop(rows).map((row) => [signed(row.level), row.hits])}
      />
      <p>
        {ctx.text('beyondHits', {
          top: signed(TOP_LEVEL),
          step: before.hits - top.hits,
          floor: floor.hits,
          level: signed(floor.level),
        })}
      </p>
    </>
  );
}

/**
 * 捡到的是什么样的。前几句和后几句武器、护甲都一样；special 是带附魔或刻印的概率那一句，own 是
 * 自己那一页才有的一句，identify 是用几次认出来那一句。
 */
export function FoundRules(props: {
  data: Data;
  rule: {
    readonly equipTime: number;
    readonly swapTime: number;
    readonly found: { readonly levels: Data['rules']['weapon']['found']['levels'] };
  };
  special: JSX.Element;
  own: JSX.Element;
  identify: JSX.Element;
}) {
  const ctx = usePage();
  const { rules } = props.data;
  const { rule } = props;
  return (
    <>
      <Heading>{ctx.text('foundTitle')}</Heading>
      <List
        items={[
          props.special,
          ctx.text('ratKing', {
            king: <EntryLink id="actors.mobs.npcs.RatKing" />,
            lowest: signed(rules.ratKingLowest),
          }),
          ctx.text('equipTime', { one: rule.equipTime, swap: rule.swapTime }),
          props.own,
          props.identify,
          ctx.text('cursed'),
          ctx.text('shopRule'),
          ctx.text('enchantedPrice', { factor: percent(rules.weapon.enchantedPrice) }),
        ]}
      />
      <Table
        head={[ctx.common('level'), ctx.common('chance')]}
        rows={rule.found.levels.map((row) => [signed(row.level), percent(row.chance)])}
      />
      <p>{ctx.text('beforePick')}</p>
    </>
  );
}
