import type { JSX } from '@solidjs/web';

type Row = readonly JSX.Element[];

// 外面包一层可以横向滚动的框，窄屏时页面本身不横向滚动。
function Scroll(props: { head?: Row; rows: readonly Row[] }) {
  return (
    <div class="scroll">
      <table>
        {props.head !== undefined && (
          <thead>
            <tr>
              {props.head.map((cell) => (
                <th>{cell}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {props.rows.map((row) => (
            <tr>
              {row.map((cell) => (
                <td>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 有表头的表格，例如各强化等级的数。 */
export function Table(props: { head: Row; rows: readonly Row[] }) {
  return <Scroll head={props.head} rows={props.rows} />;
}

/** 一个条目的几项数值，一行一项：左边是名称，右边是值。没有表头。 */
export function Facts(props: {
  rows: readonly (readonly [name: JSX.Element, value: JSX.Element])[];
}) {
  return <Scroll rows={props.rows} />;
}
