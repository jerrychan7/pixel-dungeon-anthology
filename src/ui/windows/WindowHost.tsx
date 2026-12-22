// 把窗口栈里的窗口画出来。整个页面只放一个。

import type { JSX } from '@solidjs/web';
import { createSignal, For, onSettled } from 'solid-js';
import { GameWindow } from './GameWindow';
import type { OpenWindow, WindowStack } from './window-stack';

export function WindowHost(props: { stack: WindowStack<() => JSX.Element> }) {
  const [entries, setEntries] = createSignal<readonly OpenWindow<() => JSX.Element>[]>([]);

  onSettled(() => {
    const { stack } = props;
    const sync = () => {
      setEntries(stack.entries);
    };
    sync();
    return stack.subscribe(sync);
  });

  return (
    <For each={entries()}>
      {(entry) => (
        <GameWindow
          label={entry.label}
          frame={entry.frame}
          width={entry.width}
          onOutside={() => {
            props.stack.back();
          }}
        >
          {entry.content()}
        </GameWindow>
      )}
    </For>
  );
}
