// 对应 [ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#ItemSlot,DEGRADED,UPGRADED,WARNING,ENABLED,DISABLED,icon,topLeft,topRight,bottomRight,createChildren,layout,item,enable,showParams)
// 和 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#NORMAL,EQUIPPED,bg,durability) 里格子的底色和耐久方块。
// 三个角的文字和颜色由查询算好，这里只显示。空格子和占位格不造假物品：item 是 null，可以给一张占位图。

import { Assets } from '@content/Assets';
import { Icons } from '@content/Icons';
import { gridRect } from '@content/sheets';
import type { ItemView } from '@logic/query-types';
import { Repeat, Show } from 'solid-js';
import { assetUrl } from './assets';
import { Icon } from './Icon';
import { DURABILITY_BARS, greenBars, slotLabel, splitDepthMark } from './item-slot';
import { pressHandlers } from './press-handlers';
import { spriteStyle } from './sprite-style';

export interface ItemSlotProps {
  readonly item: ItemView | null;
  /** 空格子上画的图的编号 */
  readonly placeholder?: number;
  /** 空格子的名称 */
  readonly label?: string;
  readonly disabled?: boolean;
  /** 只变淡，仍能点。快捷栏里用完的格子用。 */
  readonly dimmed?: boolean;
  /** 捡东西的按钮只显示左上角 */
  readonly hideParams?: boolean;
  /** 金币没有底色 */
  readonly noBackground?: boolean;
  readonly onClick: () => void;
  readonly onLongClick?: () => boolean;
}

const itemRect = (image: number) => gridRect(Assets.ITEMS, 16, image);

const rgb = (color: number): string => `#${color.toString(16).padStart(6, '0')}`;

// 发光：盖一层和图标同样形状的纯色，不透明度在 0 和 0.6 之间来回，单程用时是 period 秒。
function Glow(props: { image: number; color: number; period: number }) {
  const style = () => {
    const sprite = spriteStyle(itemRect(props.image), assetUrl(Assets.ITEMS));
    return {
      'mask-image': sprite['background-image'],
      'mask-position': sprite['background-position'],
      'mask-size': sprite['background-size'],
      'background-color': rgb(props.color),
      'animation-duration': `${props.period}s`,
    };
  };
  return <span class="pd-glow" style={style()} aria-hidden="true" />;
}

function Contents(props: { item: ItemView; hideParams: boolean }) {
  return (
    <>
      <span class="pd-slot-icon">
        <Icon rect={itemRect(props.item.look.image)} />
        <Show when={props.item.look.glowing}>
          {(glowing) => (
            <Glow image={props.item.look.image} color={glowing().color} period={glowing().period} />
          )}
        </Show>
      </span>
      <span class="pd-slot-top-left">
        {splitDepthMark(props.item.topLeft).text}
        <Show when={splitDepthMark(props.item.topLeft).depth}>
          <Icon rect={Icons.DEPTH} />
        </Show>
      </span>
      <Show when={!props.hideParams}>
        <span class={['pd-slot-top-right', `pd-tone-${props.item.strength?.tone ?? 'normal'}`]}>
          {props.item.strength?.text}
        </span>
        <span class={['pd-slot-bottom-right', `pd-tone-${props.item.level?.tone ?? 'normal'}`]}>
          {props.item.level?.text}
        </span>
      </Show>
      <Show when={props.item.durability !== null}>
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
    props.onLongClick === undefined ? undefined : () => props.onLongClick?.() ?? false,
  );
  return (
    <button
      type="button"
      class={[
        'pd-slot',
        {
          'pd-equipped': props.item?.equipped === true,
          'pd-cursed': props.item?.mark === 'cursed',
          'pd-unidentified': props.item?.mark === 'unidentified',
          'pd-no-background': props.noBackground === true,
          'pd-dimmed': props.dimmed === true,
        },
      ]}
      disabled={props.disabled === true || (props.item === null && props.label === undefined)}
      aria-label={props.item === null ? (props.label ?? 'empty') : slotLabel(props.item)}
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
        {(item) => <Contents item={item()} hideParams={props.hideParams === true} />}
      </Show>
    </button>
  );
}
