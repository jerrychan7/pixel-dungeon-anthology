// 对应 [HighlightedText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HighlightedText.java#HighlightedText,normal,highlighted,nColor,hColor,layout,text,setColor)。
// 一段文字，强调的部分放进 <em>。原文里的换行照样换行。

import { For, Show } from 'solid-js';
import { splitHighlighted } from './highlight';

export function HighlightedText(props: { text: string; large?: boolean; id?: string | undefined }) {
  return (
    <p id={props.id} class={['pd-text', { 'pd-text-large': props.large === true }]}>
      <For each={splitHighlighted(props.text)}>
        {(part) => (
          <Show when={part.highlighted} fallback={part.text}>
            <em>{part.text}</em>
          </Show>
        )}
      </For>
    </p>
  );
}
