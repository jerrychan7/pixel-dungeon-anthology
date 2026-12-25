import type { JSX } from '@solidjs/web';

/** 表格。外面包一层可以横向滚动的框，窄屏时页面本身不横向滚动。没有表头时不给 head。 */
export function Table(props: {
  head?: readonly JSX.Element[];
  rows: readonly (readonly JSX.Element[])[];
}) {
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
