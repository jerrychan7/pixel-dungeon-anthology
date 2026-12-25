// 法杖页和戒指页都用的几块。

import type { JSX } from '@solidjs/web';
import { joined, marksOf } from '../components/List';
import { signed, span } from '../components/numbers';
import { Sprite } from '../components/Sprite';
import { Facts, Table } from '../components/Table';
import { pickupChance } from '../core/found';
import { type PageInfo, usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import type { EntryId } from '../core/types';
import type { collectRings } from './collect-rings';
import type { collectWands } from './collect-wands';

export interface Data {
  readonly wands: ReturnType<typeof collectWands>;
  readonly rings: ReturnType<typeof collectRings>;
}

// 取数结果里各种法杖、戒指每一级的字段不同。存下的结果读回来是普通对象，按字段名取。
export type Row = Readonly<Record<string, unknown>>;

export function num(row: object, key: string): number {
  const value: unknown = Reflect.get(row, key);
  if (typeof value !== 'number') {
    throw new TypeError(`取数结果里没有数 ${key}。`);
  }
  return value;
}

export function obj(row: object, key: string): Row {
  const value: unknown = Reflect.get(row, key);
  if (typeof value !== 'object' || value === null) {
    throw new TypeError(`取数结果里没有 ${key}。`);
  }
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return value as Row;
}

/** 取数结果里叫 key 的那个范围。 */
export function spanAt(row: object, key: string): JSX.Element {
  const value = obj(row, key);
  return span({ min: num(value, 'min'), max: num(value, 'max') });
}

export function rowsOf(entry: object, key = 'levels'): Row[] {
  const value: unknown = Reflect.get(entry, key);
  if (!Array.isArray(value)) {
    throw new TypeError(`取数结果里没有列表 ${key}。`);
  }
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return value as Row[];
}

export type Column = readonly [JSX.Element, (row: Row) => JSX.Element];

// 表里列到的最高等级，再高的用一行说明。
export const SHOWN = 5;

/** 各强化等级的数。 */
export function LevelTable(props: { rows: readonly Row[]; columns: readonly Column[] }) {
  const ctx = usePage();
  const { rows, columns } = props;
  const top = rows.at(-1);
  return (
    <>
      <Table
        head={[ctx.common('level'), ...columns.map(([head]) => head)]}
        rows={rows
          .filter((row) => num(row, 'level') <= SHOWN)
          .map((row) => [signed(num(row, 'level')), ...columns.map(([, cell]) => cell(row))])}
      />
      {top !== undefined && num(top, 'level') > SHOWN && (
        <p>
          {ctx.text('higher', { level: num(top, 'level') })}
          {/* 全角冒号后面不加空格。 */}
          {marksOf(ctx.language).colon === '：' ? '' : ' '}
          {joined(
            columns.map(([head, cell]) => (
              <>
                {head} {cell(top)}
              </>
            )),
            ' · ',
          )}
        </p>
      )}
    </>
  );
}

type Fact = readonly [name: JSX.Element, value: JSX.Element];

// 每层能捡到的概率都差不多，写成一句范围，加上其中有多少来自珍品室。
function foundFact(ctx: PageInfo, id: EntryId): Fact | undefined {
  const rows = ctx.shared.found.filter((row) => row.item === id);
  const chances = rows.map((row) => Math.round(pickupChance(row) * 100)).filter((n) => n > 0);
  if (chances.length === 0) {
    return undefined;
  }
  const total = rows.reduce((sum, row) => sum + row.chance - row.shopChance, 0);
  const vault = rows
    .flatMap((row) => row.rooms)
    .filter((one) => one.room === 'VAULT')
    .reduce((sum, one) => sum + one.chance, 0);
  const min = Math.min(...chances);
  const max = Math.max(...chances);
  const found = ctx.text(min === max ? 'foundSame' : 'foundRange', {
    min,
    max,
    vault: Math.round((vault / total) * 10) * 10,
    room: ctx.common('room.VAULT'),
  });
  return [ctx.common('pickupTitle'), found];
}

/** 条目的几项数值：调用处给的几项，再加每层捡到的概率。一项都没有时不写。 */
export function EntryFacts(props: { id: EntryId; rows?: readonly Fact[] }) {
  const ctx = usePage();
  const found = foundFact(ctx, props.id);
  const rows = [...(props.rows ?? []), ...(found === undefined ? [] : [found])];
  return rows.length > 0 && <Facts rows={rows} />;
}

/** 页末：没鉴定时的几种外观和名字。 */
export function Looks(props: { names: readonly string[]; images: readonly number[] }) {
  const ctx = usePage();
  return (
    <>
      <p>{ctx.text('looks')}</p>
      <p>
        {props.images.map((image, i) => (
          <Sprite of={itemSprite(image)} name={props.names[i] ?? ''} />
        ))}
      </p>
    </>
  );
}
