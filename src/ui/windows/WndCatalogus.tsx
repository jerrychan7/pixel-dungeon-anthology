// 对应 [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#WndCatalogus,TXT_POTIONS,TXT_SCROLLS,TXT_TITLE,showPotions,updateList,ListItem,onClick:190-197)。
// 打开时 frame 给 'tab-set'。认识的点开说明，身上有的开物品窗口，不认识的点了没有反应。
// 1.9.2a 的改动见 [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#topLeft,createChildren,layout)：身上有的种类在图标左上角写数量。
// 对应 [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#txtTitle,list,items,item,identified,sprite,label,createChildren,layout)。

import { capitalizeShown } from '@shared/i18n';
import { t } from '@ui/windows/i18n';
import type { CatalogueEntry } from '@logic/queries/windows';
import { createSignal, For, Show } from 'solid-js';
import { Isolated } from '../widgets/Isolated';
import { ItemIcon } from '../widgets/ItemIcon';
import { shownText } from '../widgets/item-slot';
import { ScrollList } from '../widgets/ScrollList';
import { Tabs } from '../widgets/Tabs';
import { WindowSize } from './WindowSize';
import './windows.css';

// 上次看的是哪一页，和原版的静态字段一样，整个程序记一份。
let lastShown = 0;

function Entry(props: { entry: CatalogueEntry; onSelect: (entry: CatalogueEntry) => void }) {
  const icon = () => (
    <span class="pd-catalogue-icon">
      <ItemIcon look={{ image: props.entry.image, glowing: null }} />
      <Show when={props.entry.held}>
        {(held) => (
          <span class="pd-catalogue-count">
            <bdi dir="ltr">{shownText(String(held().quantity))}</bdi>
          </span>
        )}
      </Show>
    </span>
  );
  return (
    <Show
      when={props.entry.known}
      fallback={
        <span class="pd-unknown">
          {icon()}
          <Isolated text={props.entry.name} />
        </span>
      }
    >
      {/* 原版的一行不是按钮部件：没有外框，点了没有声音。 */}
      <button
        type="button"
        class="pd-plain-row"
        onClick={() => {
          props.onSelect(props.entry);
        }}
      >
        {icon()}
        <Isolated text={props.entry.name} />
      </button>
    </Show>
  );
}

export function WndCatalogus(props: {
  potions: readonly CatalogueEntry[];
  scrolls: readonly CatalogueEntry[];
  onSelect: (entry: CatalogueEntry) => void;
}) {
  const [tab, setTab] = createSignal(lastShown);
  const list = (entries: readonly CatalogueEntry[], label: string) => (
    <ScrollList label={label}>
      <ul class="pd-rows">
        <For each={entries}>
          {(entry) => (
            <li>
              <Entry entry={entry} onSelect={props.onSelect} />
            </li>
          )}
        </For>
      </ul>
    </ScrollList>
  );
  return (
    <Tabs
      label={t('WndCatalogus.title')}
      tabs={[
        { label: capitalizeShown(t('WndCatalogus.potions')) },
        { label: capitalizeShown(t('WndCatalogus.scrolls')) },
      ]}
      tabWidth={50}
      selected={tab()}
      onSelect={(index) => {
        lastShown = index;
        setTab(index);
      }}
    >
      <WindowSize of="WndCatalogus" />
      <h2 class="pd-title pd-centered">{t('WndCatalogus.title')}</h2>
      {/* 换页时整个列表重建，滚动回到顶上。 */}
      <Show when={tab() === 0} fallback={list(props.scrolls, t('WndCatalogus.scrolls'))}>
        {list(props.potions, t('WndCatalogus.potions'))}
      </Show>
    </Tabs>
  );
}
