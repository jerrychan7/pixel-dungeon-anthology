// 对应 [WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#tabs,selected:35-35,add,select:54-56,select:58-70,Tab,selected:116-116,bg,select:131-145,onClick:148-151,LabeledTab,btLabel,select:186-189)。
// 内容在上、一排标签在下。用在 GameWindow 的 frame="tab-set" 里面。
// 方向键、Home、End 换页，Tab 键只停在选中的那个标签上。
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#select,layout:256-269)、[WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#WndTabbed,CUT,layout,createChildren)。

import type { SheetRect } from '@content/sheets';
import { textDirection } from '@shared/i18n';
import type { JSX } from '@solidjs/web';
import { createUniqueId, For, onSettled, Show } from 'solid-js';
import { playClick } from './click';
import { fitContent } from './fit-content';
import { Icon } from './Icon';
import { nextTab } from './tab-keys';

export interface TabItem {
  /** 有图标时只显示图标，label 当它的名称 */
  readonly label: string;
  readonly icon?: SheetRect;
}

export function Tabs(props: {
  label: string;
  tabs: readonly TabItem[];
  /** 一个标签的宽，单位是原版像素，原版各窗口的 TAB_WIDTH；译文放不下时加宽 */
  tabWidth: number;
  selected: number;
  onSelect: (index: number) => void;
  children: JSX.Element;
}) {
  const id = createUniqueId();
  let list: HTMLDivElement | undefined;
  onSettled(() => (list === undefined ? undefined : fitContent(list)));
  const move = (event: KeyboardEvent) => {
    const next = nextTab(props.selected, props.tabs.length, event.key, textDirection());
    if (next === null) {
      return;
    }
    event.preventDefault();
    playClick('tab');
    props.onSelect(next);
    list?.querySelectorAll('button')[next]?.focus();
  };
  return (
    <>
      <div
        id={`${id}-panel`}
        class="pd-tab-panel"
        role="tabpanel"
        aria-labelledby={`${id}-${props.selected}`}
      >
        {props.children}
      </div>
      <div
        class={['pd-tabs', { 'pd-tabs-icons': props.tabs.some((tab) => tab.icon !== undefined) }]}
        style={{ '--tab-width': String(props.tabWidth) }}
        role="tablist"
        aria-label={props.label}
        ref={(element) => {
          list = element;
        }}
        onKeyDown={move}
      >
        <For each={props.tabs}>
          {(tab, index) => (
            <button
              type="button"
              role="tab"
              id={`${id}-${index()}`}
              class={[
                'pd-tab',
                index() === props.selected ? 'frame--tab-selected' : 'frame--tab-unselected',
              ]}
              aria-selected={index() === props.selected ? 'true' : 'false'}
              aria-controls={`${id}-panel`}
              aria-label={tab.icon === undefined ? undefined : tab.label}
              tabindex={index() === props.selected ? 0 : -1}
              onClick={() => {
                if (index() !== props.selected) {
                  playClick('tab');
                  props.onSelect(index());
                }
              }}
            >
              <Show when={tab.icon} fallback={<span class="pd-tab-text">{tab.label}</span>}>
                {(icon) => <Icon rect={icon()} />}
              </Show>
            </button>
          )}
        </For>
      </div>
    </>
  );
}
