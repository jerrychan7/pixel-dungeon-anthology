// 对应 [Tag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Tag.java#Tag,r,g,b,bg,lightness,createChildren,layout,flash,update)。
// 变白再退回原色用 CSS 动画；flashKey 一变就换一个盖层，动画重新放。

import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import './hud.css';

export function Tag(props: {
  color: string;
  label: string;
  flashKey: string | number;
  height?: number;
  disabled?: boolean;
  onClick: () => void;
  children?: JSX.Element;
}) {
  return (
    <button
      type="button"
      class="pd-tag frame--tag"
      style={{ '--tag-color': props.color, height: `calc(var(--px) * ${props.height ?? 22})` }}
      aria-label={props.label}
      // 不用 disabled：按钮变得不能点时，键盘焦点要留在上面。
      aria-disabled={props.disabled === true ? 'true' : undefined}
      onClick={() => {
        if (props.disabled !== true) {
          props.onClick();
        }
      }}
    >
      <For each={[props.flashKey]}>{() => <span class="pd-tag-flash" aria-hidden="true" />}</For>
      {props.children}
    </button>
  );
}
