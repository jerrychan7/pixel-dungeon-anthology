// 对应 [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WndClass,TXT_MASTERY,PerksTab,MasteryTab,RankingTab)。
// 打开时 frame 给 'tab-set'。
// 对应 [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#cl,tabPerks,tabMastery,page,select,GAP,DOT)。

import { t } from '@ui/windows/i18n';
import { createSignal, For, Show } from 'solid-js';
import { HighlightedText } from '../widgets/HighlightedText';
import { TabPage, TabPages } from '../widgets/TabPages';
import { Tabs } from '../widgets/Tabs';
import { WindowSize } from './WindowSize';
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
      tabs={[
        { label: props.title },
        ...(props.mastery === null ? [] : [{ label: t('WndClass.mastery') }]),
      ]}
      tabWidth={50}
      selected={selected()}
      onSelect={setSelected}
    >
      <WindowSize of="WndClass" />
      <TabPages>
        <TabPage shown={selected() === 0}>
          <ul class="pd-perks">
            <For each={props.perks}>{(perk) => <li>{perk}</li>}</For>
          </ul>
        </TabPage>
        <Show when={props.mastery !== null}>
          <TabPage shown={selected() === 1}>
            <HighlightedText text={props.mastery ?? ''} />
          </TabPage>
        </Show>
      </TabPages>
    </Tabs>
  );
}
