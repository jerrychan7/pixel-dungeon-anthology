// 武器页和护甲页都用的几块。

import { itemOf } from '../core/game';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { EntryLink } from '../components/links';
import { percent, signed } from '../components/numbers';
import { ItemSprite } from '../components/Sprite';
import { Table } from '../components/Table';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;

/** 表里列到的最高等级，再往上用一行写每级的变化。 */
export const TOP_LEVEL = 5;

export function must<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new Error('取数结果里缺这一项。');
  }
  return value;
}

/** 表只列到最高等级；再往上每级的变化相同，写成一行。 */
export function upToTop<T extends { readonly level: number }>(rows: readonly T[]): readonly T[] {
  return rows.filter(({ level }) => level <= TOP_LEVEL);
}

/** 条目开头的图和游戏里的说明。 */
export function ItemIntro(props: { id: EntryId }) {
  return (
    <>
      <ItemSprite id={props.id} named />
      <p>{itemOf(props.id).desc()}</p>
    </>
  );
}

/** 指到一种状态的链接，name 是状态的类名。 */
export function StatusLink(props: { name: string }) {
  return <EntryLink id={`actors.buffs.${props.name}`} />;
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

/** 地上捡到的是几级，各有多大概率。 */
export function LevelChances(props: { levels: Data['rules']['weapon']['found']['levels'] }) {
  const ctx = usePage();
  return (
    <>
      <Table
        head={[ctx.common('level'), ctx.common('chance')]}
        rows={props.levels.map((row) => [signed(row.level), percent(row.chance)])}
      />
      <p>{ctx.text('beforePick')}</p>
    </>
  );
}
