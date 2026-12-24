// 对应 [GameLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GameLog.java#recreateLines,layout)。
// 一段占几行用一个看不见的同宽元素量。

import { For, onSettled } from 'solid-js';
import { logEntries, measureLogWith } from './log-store';
import './hud.css';

export function GameLog() {
  let probe: HTMLParagraphElement | undefined;
  onSettled(() => {
    measureLogWith((text) => {
      if (probe === undefined) {
        return 1;
      }
      probe.textContent = text;
      const line = Number.parseFloat(getComputedStyle(probe).lineHeight);
      return Math.max(1, Math.round(probe.offsetHeight / line));
    });
    return () => {
      measureLogWith(() => 1);
    };
  });
  return (
    <div class="pd-log" role="log">
      <For each={logEntries()}>
        {(entry) => (
          <p class={`pd-log-${entry.kind}`} lang={entry.lang}>
            <bdi dir={entry.dir}>{entry.text}</bdi>
          </p>
        )}
      </For>
      <p
        class="pd-log-probe"
        aria-hidden="true"
        ref={(element: HTMLParagraphElement) => {
          probe = element;
        }}
      />
    </div>
  );
}
