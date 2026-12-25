// 附魔和刻印两部分都用的几块。

import type { JSX } from '@solidjs/web';
import { Names, marksOf } from '../components/List';
import { ltr, percent } from '../components/numbers';
import { Table } from '../components/Table';
import { usePage } from '../core/page-context';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;

/** 表里单独列出的最高等级，再往上写成一行。 */
const TABLE_TOP = 5;

export const levelLabel = (level: number): JSX.Element => ltr(level === 0 ? '≤0' : `+${level}`);

type Line<Row> = readonly [JSX.Element, (row: Row) => JSX.Element];

/**
 * 每个强化等级一列的表。负的等级和零级一样（测试里核对），合成一列。高于 TABLE_TOP 的等级不进表，
 * 只把最高的那一级写成一行。
 */
export function ByLevel<Row extends { readonly level: number }>(props: {
  rows: readonly Row[];
  lines: readonly Line<Row>[];
}) {
  const ctx = usePage();
  const { rows, lines } = props;
  const shown = rows.filter(({ level }) => level <= TABLE_TOP);
  const last = rows.at(-1);
  return (
    <>
      <Table
        head={[ctx.common('level'), ...shown.map(({ level }) => levelLabel(level))]}
        rows={lines.map(([label, cell]) => [label, ...shown.map(cell)])}
      />
      {last !== undefined && (
        <p>
          {ctx.text('higher', { level: levelLabel(last.level) })}
          {marksOf(ctx.language).space}
          <Names
            items={lines.map(([label, cell]) => (
              <>
                {label} {cell(last)}
              </>
            ))}
          />
        </p>
      )}
    </>
  );
}

export function chanceLine<Row extends { level: number; chance: number }>(): Line<Row> {
  return [usePage().common('chance'), (row) => percent(row.chance)];
}

/** 只有概率一行的按等级的表。 */
export function Chances(props: { rows: readonly { level: number; chance: number }[] }) {
  return <ByLevel rows={props.rows} lines={[chanceLine()]} />;
}
