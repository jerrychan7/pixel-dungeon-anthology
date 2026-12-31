// 把窗口栈里的窗口画出来。整个页面只放一个。

import type { JSX } from '@solidjs/web';
import { createContext, createSignal, For, onSettled, untrack } from 'solid-js';
import { GameWindow } from './GameWindow';
import type { OpenWindow, WindowStack } from './window-stack';

/** 窗口里的内容要再开窗口、或者要求别关时用。不在 WindowHost 里时是 null。 */
export const HostStack = createContext<WindowStack<() => JSX.Element> | null>(null);

export function WindowHost(props: {
  stack: WindowStack<() => JSX.Element>;
  /** 画在最上面那个窗口里的东西 */
  overlay?: () => JSX.Element;
}) {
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
    <HostStack value={untrack(() => props.stack)}>
      <For each={entries()}>
        {(entry) => (
          <GameWindow
            label={entry.label}
            describedBy={entry.describedBy}
            frame={entry.frame}
            width={entry.width}
            overlay={entries().at(-1) === entry ? props.overlay?.() : null}
            onOutside={() => {
              props.stack.back();
            }}
          >
            {entry.content()}
          </GameWindow>
        )}
      </For>
    </HostStack>
  );
}
