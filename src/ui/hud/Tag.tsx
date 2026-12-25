// 对应 [Tag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Tag.java#Tag,r,g,b,bg,lightness,createChildren,layout,flash,update)。
// 染好色的外框在启动时切出来，见 chrome-patches.ts。变白再退回原色用 CSS 动画；flashKey 一变就换一个
// 盖层，动画重新放。

import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import type { TagColor } from '../widgets/chrome-patches';
import { pressHandlers } from '../widgets/press-handlers';
import './hud.css';

export interface TagPress {
  readonly disabled?: boolean;
  /** 按下时返回假的整次不算。不给时只看松手那一刻的 disabled。 */
  readonly enabled?: () => boolean;
  readonly onClick: () => void;
}

export function tagHandlers(props: TagPress) {
  return pressHandlers(
    () => {
      if (props.disabled !== true) {
        props.onClick();
      }
    },
    undefined,
    undefined,
    () => props.enabled?.() !== false,
  );
}

export function Tag(
  props: TagPress & {
    color: TagColor;
    label: string;
    flashKey: string | number;
    height?: number;
    children?: JSX.Element;
  },
) {
  const handlers = tagHandlers(props);
  return (
    <button
      type="button"
      class="pd-tag frame--tag"
      style={{
        '--tag-image': `var(--chrome-tag-${props.color.slice(1)})`,
        '--tag-image-rtl': `var(--chrome-tag-${props.color.slice(1)}-rtl)`,
        height: `calc(var(--px) * ${props.height ?? 22})`,
      }}
      aria-label={props.label}
      // 不用 disabled：按钮变得不能点时，键盘焦点要留在上面。
      aria-disabled={props.disabled === true ? 'true' : undefined}
      {...handlers}
    >
      <For each={[props.flashKey]}>
        {() => <span class="pd-tag-flash frame--tag" aria-hidden="true" />}
      </For>
      {props.children}
    </button>
  );
}
