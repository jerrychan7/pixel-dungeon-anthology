// 对应 [ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#ItemSlot,DEGRADED,UPGRADED,WARNING,ENABLED,DISABLED,icon,topLeft,topRight,bottomRight,createChildren,layout,item,enable,showParams)
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#NORMAL,EQUIPPED,bg,durability) 里格子的底色和耐久方块。
// 三个角的文字和颜色由查询算好，这里只显示。空格子和占位格不造假物品：item 是 null，可以给一张占位图。
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#ItemButton,createChildren,layout:338-351,onTouchDown,onTouchUp)。

import { t } from '@ui/widgets/i18n';
import type { ItemView } from '@logic/queries/item-view';
import { Repeat, Show, untrack } from 'solid-js';
import { Icon } from './Icon';
import { ItemIcon, itemRect } from './ItemIcon';
import { type Click, playClick } from './click';
import { DURABILITY_BARS, greenBars, shownText, slotClasses, slotLabel } from './item-slot';
import { pressHandlers } from './press-handlers';

export interface ItemSlotProps {
  readonly item: ItemView | null;
  /** 空格子上画的图的编号 */
  readonly placeholder?: number | undefined;
  /** 空格子的名称 */
  readonly label?: string | undefined;
  readonly disabled?: boolean;
  /** 只变淡，仍能点。快捷栏里用完的格子用。 */
  readonly dimmed?: boolean;
  /** 捡东西的按钮只显示左上角 */
  readonly hideParams?: boolean;
  /** 没有底色、偏色和耐久方块：金币和铁匠的两格 */
  readonly plain?: boolean;
  /** 按下时放哪种点击声，不给时不放（快捷栏和捡东西的按钮） */
  readonly click?: Click | undefined;
  readonly onClick: () => void;
  readonly onLongClick?: (() => boolean) | undefined;
  /** 按下时返回假的整次不算，见 LongPressOptions.enabled */
  readonly enabled?: () => boolean;
}

// 三个角的文字已经写进按钮的名称（slotLabel），对读屏软件藏起来，免得读两遍。
function Contents(props: { item: ItemView; hideParams: boolean; plain: boolean }) {
  return (
    <>
      <ItemIcon class="pd-slot-icon" look={props.item.look} />
      <span class="pd-slot-top-left" aria-hidden="true">
        <bdi dir="ltr">{shownText(props.item.topLeft)}</bdi>
      </span>
      <Show when={!props.hideParams}>
        <span
          class={['pd-slot-top-right', `pd-tone-${props.item.strength?.tone ?? 'normal'}`]}
          aria-hidden="true"
        >
          <bdi dir="ltr">{props.item.strength?.text}</bdi>
        </span>
        <span
          class={['pd-slot-bottom-right', `pd-tone-${props.item.level?.tone ?? 'normal'}`]}
          aria-hidden="true"
        >
          <bdi dir="ltr">{props.item.level?.text}</bdi>
        </span>
      </Show>
      <Show when={!props.plain && props.item.durability !== null}>
        <span class="pd-slot-durability" aria-hidden="true">
          <Repeat count={DURABILITY_BARS}>
            {(i) => <i class={{ 'pd-worn': i >= greenBars(props.item.durability ?? 0) }} />}
          </Repeat>
        </span>
      </Show>
    </>
  );
}

export function ItemSlot(props: ItemSlotProps) {
  const handlers = pressHandlers(
    () => {
      props.onClick();
    },
    untrack(() => props.onLongClick) === undefined
      ? undefined
      : () => props.onLongClick?.() ?? false,
    () => (props.disabled !== true && props.click !== undefined ? playClick(props.click) : true),
    () => props.enabled?.() !== false,
  );
  return (
    <button
      type="button"
      class={['pd-slot', slotClasses(props)]}
      disabled={props.disabled === true || (props.item === null && props.label === undefined)}
      aria-label={
        props.item === null ? (props.label ?? t('ItemSlot.empty')) : slotLabel(props.item)
      }
      aria-keyshortcuts={props.onLongClick === undefined ? undefined : 'Shift+Enter'}
      {...handlers}
    >
      <Show
        when={props.item}
        fallback={
          <Show when={props.placeholder !== undefined}>
            <span class="pd-slot-icon pd-placeholder">
              <Icon rect={itemRect(props.placeholder ?? 0)} />
            </span>
          </Show>
        }
      >
        {(item) => (
          <Contents
            item={item()}
            hideParams={props.hideParams === true}
            plain={props.plain === true}
          />
        )}
      </Show>
    </button>
  );
}
