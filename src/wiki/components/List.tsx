import type { JSX } from '@solidjs/web';

/** 项目列表，一项一行。 */
export function List(props: { items: readonly JSX.Element[] }) {
  return (
    <ul>
      {props.items.map((item) => (
        <li>{item}</li>
      ))}
    </ul>
  );
}
