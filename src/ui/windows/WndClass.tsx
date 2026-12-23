// 对应 [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WndClass,TXT_MASTERY,PerksTab,MasteryTab,RankingTab)。
// 打开时 frame 给 'tab-set'。

import { createSignal, For, Show } from 'solid-js';
import { HighlightedText } from '../widgets/HighlightedText';
import { Tabs } from '../widgets/Tabs';
import './windows.css';

export function WndClass(props: {
  title: string;
  perks: readonly string[];
  /** 专精解锁了才给，有它才有第二页 */
  mastery: string | null;
}) {
  const [selected, setSelected] = createSignal(0);
  return (
    <Tabs
      label={props.title}
      tabs={[{ label: props.title }, ...(props.mastery === null ? [] : [{ label: 'Mastery' }])]}
      selected={selected()}
      onSelect={setSelected}
    >
      <Show when={selected() === 0} fallback={<HighlightedText text={props.mastery ?? ''} />}>
        <ul class="pd-perks">
          <For each={props.perks}>{(perk) => <li>{perk}</li>}</For>
        </ul>
      </Show>
    </Tabs>
  );
}
