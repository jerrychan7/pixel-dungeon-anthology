// 一页开头的总表：每个条目一行，名字链到条目。有总表的页面不再列页首目录（样式表里藏起来）。

import { html, type Html, type HtmlValue, ltr } from '../core/html';

export interface OverviewColumn {
  readonly label: HtmlValue;
  /** 窄屏不显示。 */
  readonly wide?: boolean;
}

export interface OverviewRow {
  /** 指到条目的链接，里面是图和名字。 */
  readonly name: Html;
  /** 和列一一对应。 */
  readonly cells: readonly HtmlValue[];
}

export interface OverviewTable {
  readonly caption: HtmlValue;
  /** 第一列是名字，它的表头也在这里。 */
  readonly columns: readonly OverviewColumn[];
  /** 一组行一个 tbody。 */
  readonly groups: readonly (readonly OverviewRow[])[];
}

function tableOf({ caption, columns, groups }: OverviewTable): Html {
  const wide = (i: number): Html | false => columns[i]?.wide === true && html` class="wide"`;
  return html`<div class="scroll">
    <table>
      <caption>
        <span dir="auto">${caption}</span>
      </caption>
      <thead>
        <tr>
          ${columns.map(({ label }, i) => html`<th scope="col" ${wide(i)}>${label}</th>`)}
        </tr>
      </thead>
      ${groups.map(
        (rows) =>
          html`<tbody>
            ${rows.map(
              ({ name, cells }) =>
                html`<tr>
                  <th scope="row">${name}</th>
                  ${cells.map((cell, i) => html`<td ${wide(i + 1)}>${cell}</td>`)}
                </tr>`,
            )}
          </tbody>`,
      )}
    </table>
  </div>`;
}

/** 代替页首目录的一栏，默认展开，可以收起。label 用页首目录的标题。 */
export function overview(label: HtmlValue, tables: readonly OverviewTable[]): Html {
  const count = tables.reduce(
    (sum, { groups }) => sum + groups.reduce((n, rows) => n + rows.length, 0),
    0,
  );
  return html`<details class="overview" open>
    <summary><span dir="auto">${label}</span> (${ltr(count)})</summary>
    ${tables.map(tableOf)}
  </details>`;
}
