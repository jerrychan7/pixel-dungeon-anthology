// 居中的多行文字要一行一行对齐到整个屏幕像素。浏览器不给「行」这种元素，所以每个词单独成一个
// 行内块，snap-text.ts 挨个对齐，同一行的词挪的距离相同。用 _下划线_ 括起来的部分照
// HighlightedText.tsx 放进 <em>。新写的。

import { For, Show } from 'solid-js';
import { splitHighlighted } from './highlight';
import './widgets.css';

function Spans(props: { text: string }) {
  // 捕获组让空白留在奇数位置，原样放回去，换行照旧。
  return (
    <For each={props.text.split(/(\s+)/)}>
      {(part, index) =>
        index() % 2 === 1 || part === '' ? part : <span class="pd-word">{part}</span>
      }
    </For>
  );
}

export function Words(props: { text: string }) {
  return (
    <For each={splitHighlighted(props.text)}>
      {(part) => (
        <Show when={part.highlighted} fallback={<Spans text={part.text} />}>
          <em>
            <Spans text={part.text} />
          </em>
        </Show>
      )}
    </For>
  );
}
