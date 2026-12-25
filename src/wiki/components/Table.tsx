import type { JSX } from '@solidjs/web';
import { plainText } from '../core/markup';

type Row = readonly JSX.Element[];

/**
 * 有表头的表格，例如各强化等级的数。外面包一层可以横向滚动的框，窄屏时页面本身不横向滚动。
 */
export function Table(props: { head: Row; rows: readonly Row[] }) {
  return (
    <div class="scroll">
      <table>
        <thead>
          <tr>
            {props.head.map((cell) => (
              <th>{cell}</th>
            ))}
          </tr>
        </thead>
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

// 写出来大约多宽，按拉丁字母数。汉字、假名、谚文算两个字母。
const widthOf = (text: string): number =>
  text.length + (text.match(/[\u3000-\u9FFF\uAC00-\uD7AF\uFF00-\uFFEF]/g)?.length ?? 0);

/** 值写出来超过这么宽时自己占一行，不和别的数值并排。 */
const LONG = 20;

/**
 * 一个条目的几项数值，一行一项：左边是名称，右边是值。没有表头。
 * 紧跟在 Intro、ItemIntro 或 MobIntro 后面写，一个条目最多一个：走进地牢把它和图放在一起。
 */
export function Facts(props: {
  rows: readonly (readonly [name: JSX.Element, value: JSX.Element])[];
}) {
  return (
    <table class="facts">
      <tbody>
        {props.rows.map(([name, value]) => (
          <tr class={widthOf(plainText(value)) > LONG ? 'long' : undefined}>
            <th scope="row">{name}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
