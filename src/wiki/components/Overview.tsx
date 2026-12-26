// 一页开头的总表：每个条目一行，名字链到条目。有总表的页面不再列页首目录（样式表里藏起来）。

import type { JSX } from '@solidjs/web';
import { plainText } from '../core/markup';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { EntryLink } from './links';
import { ltr } from './numbers';

export interface OverviewColumn {
  readonly label: JSX.Element;
  /** 窄屏不显示。 */
  readonly wide?: boolean;
}

export interface OverviewRow {
  /** 这一行是哪个条目。第一格是它的图和名字，链到条目。 */
  readonly id: EntryId;
  readonly picture: JSX.Element;
  /** 名字下面的小字。 */
  readonly note?: JSX.Element;
  /** 和列一一对应。 */
  readonly cells: readonly JSX.Element[];
}

export interface OverviewGroup {
  /** 这组开头横跨整张表的一行说明。 */
  readonly heading?: JSX.Element;
  readonly rows: readonly OverviewRow[];
}

export interface OverviewTable {
  readonly caption: JSX.Element;
  /** 第一列是名字，它的表头也在这里。 */
  readonly columns: readonly OverviewColumn[];
  /** 读表要知道的话，写在表标题下面。 */
  readonly note?: JSX.Element;
  /** 一组行一个 tbody。 */
  readonly groups: readonly OverviewGroup[];
}

// 窄屏藏起的列单独用一个空格补上，说明这一格的跨度才和看得见的列数一致。
function GroupHeading(props: { columns: readonly OverviewColumn[]; children: JSX.Element }) {
  const hidden = props.columns.filter(({ wide }) => wide === true).length;
  return (
    <tr>
      <th scope="rowgroup" colspan={props.columns.length - hidden}>
        {props.children}
      </th>
      {hidden > 0 && <td class="wide" colspan={hidden} />}
    </tr>
  );
}

function OneTable(props: { table: OverviewTable }) {
  const page = usePage();
  const { caption, columns, note, groups } = props.table;
  const wide = (i: number): string | undefined => (columns[i]?.wide === true ? 'wide' : undefined);
  return (
    <div class="scroll">
      <table>
        <caption>
          <span dir="auto">{caption}</span>
          {note !== undefined && <small dir="auto">{note}</small>}
        </caption>
        <thead>
          <tr>
            {columns.map(({ label }, i) => (
              <th scope="col" class={wide(i)}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map(({ heading, rows }) => (
          <tbody>
            {heading !== undefined && <GroupHeading columns={columns}>{heading}</GroupHeading>}
            {rows.map(({ id, picture, note: tag = false, cells }) => (
              <tr>
                <th scope="row">
                  <EntryLink id={id}>
                    {picture}
                    {/* 有小字时名字和小字要包在一起，和图并排；只有名字时不用。 */}
                    {tag === false ? (
                      page.title(id)
                    ) : (
                      <span>
                        {page.title(id)}
                        <small>{tag}</small>
                      </span>
                    )}
                  </EntryLink>
                </th>
                {cells.map((cell, i) => (
                  <td class={wide(i + 1)}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** 代替页首目录的一栏，默认展开，可以收起。 */
export function Overview(props: { tables: readonly OverviewTable[] }) {
  const label = usePage().common('overview');
  const rows = props.tables.flatMap(({ groups }) => groups.flatMap((group) => group.rows));
  return (
    <nav aria-label={plainText(label)}>
      <details class="overview" open>
        <summary>
          <span dir="auto">{label}</span> ({ltr(rows.length)})
        </summary>
        {props.tables.map((table) => (
          <OneTable table={table} />
        ))}
      </details>
    </nav>
  );
}
