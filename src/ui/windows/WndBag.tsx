// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#WndBag,title,listener,mode,onLongClick,onClick:225-228,onClick:413-424)。
// 打开时 frame 给 'tab-set'，width 给 bagWindowWidth(wide)。点了什么只发回调；换标签页只换内容，不回答任何问题。
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#SLOT_SIZE,SLOT_MARGIN,Listener,onSelect)。

import { t } from '@ui/windows/i18n';
import type { ItemRef } from '@logic/GameEvent';
import type { ItemView } from '@logic/queries/item-view';
import type { BagKind, BagsView } from '@logic/queries/windows';
import { createSignal, For, Show } from 'solid-js';
import { Isolated } from '../widgets/Isolated';
import { ItemSlot } from '../widgets/ItemSlot';
import { Tabs } from '../widgets/Tabs';
import { bagColumns, bagSlots, bagTabs, inBag, shownBag } from './bag-layout';
import './windows.css';

export interface WndBagProps {
  readonly view: BagsView;
  /** 空字符串或不给时用包的名字 */
  readonly title?: string | undefined;
  /** 先显示哪个包 */
  readonly initialBag: BagKind;
  /** 横屏一行六格 */
  readonly wide: boolean;
  readonly isSelectable: (ref: ItemRef) => boolean;
  /** 金币格只有范围是全部时能点 */
  readonly goldSelectable: boolean;
  readonly onItem: (item: ItemView) => void;
  readonly onGold: () => void;
  /** 只在没有监听器时给；只有带默认动作的物品算长按 */
  readonly onLongPress?: (item: ItemView) => void;
  /** 换了标签页，界面记住上次看的包 */
  readonly onBagChange?: (kind: BagKind) => void;
}

export function WndBag(props: WndBagProps) {
  const [kind, setKind] = createSignal(() => props.initialBag);
  const bag = () => shownBag(props.view, kind());
  const longPress = (item: ItemView | null) =>
    props.onLongPress === undefined || item === null || !item.hasDefaultAction
      ? undefined
      : () => {
          props.onLongPress?.(item);
          return true;
        };
  return (
    <Tabs
      label={t('WndBag.bags')}
      tabs={bagTabs(props.view)}
      tabWidth={25}
      selected={props.view.bags.indexOf(bag())}
      onSelect={(index) => {
        const next = props.view.bags[index];
        if (next !== undefined) {
          setKind(next.kind);
          props.onBagChange?.(next.kind);
        }
      }}
    >
      <h2 class="pd-title pd-centered">
        <Isolated
          text={props.title === undefined || props.title === '' ? bag().title : props.title}
        />
      </h2>
      <div class="pd-bag" style={{ '--columns': String(bagColumns(props.wide)) }}>
        <For each={bagSlots(props.view, kind())}>
          {(slot) => (
            <Show
              when={slot.type === 'item' ? slot : undefined}
              fallback={
                <div class="pd-bag-gold">
                  <ItemSlot
                    item={slot.item}
                    plain
                    click="tab"
                    disabled={!props.goldSelectable}
                    onClick={() => {
                      props.onGold();
                    }}
                  />
                </div>
              }
            >
              {(cell) => (
                <div class={{ 'pd-bag-new-row': cell().newRow === true }}>
                  <Show
                    when={cell().item}
                    fallback={
                      <ItemSlot
                        item={null}
                        placeholder={cell().placeholder}
                        label={cell().label}
                        disabled
                        onClick={() => {}}
                      />
                    }
                  >
                    {(item) => (
                      <ItemSlot
                        item={inBag(item(), props.view.ownerAlive)}
                        click="tab"
                        disabled={!props.isSelectable(item().ref)}
                        onClick={() => {
                          props.onItem(item());
                        }}
                        onLongClick={longPress(item())}
                      />
                    )}
                  </Show>
                </div>
              )}
            </Show>
          )}
        </For>
      </div>
    </Tabs>
  );
}
