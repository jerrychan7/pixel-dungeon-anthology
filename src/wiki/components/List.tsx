import type { JSX } from '@solidjs/web';

/** 几样东西写在一行里，中间用 separator 隔开。 */
export function joined(items: readonly JSX.Element[], separator: string): JSX.Element {
  return items.map((item, i) => (i === 0 ? item : [separator, item]));
}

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
