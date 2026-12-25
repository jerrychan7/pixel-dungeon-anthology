// 对应 [RedButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/RedButton.java#RedButton,bg,text:32-32,icon:33-33,createChildren,layout,onTouchDown,onTouchUp,enable,text:87-91,textColor,icon:97-106)。
// 按下变亮、不能点时文字变淡写在 widgets.css。按下时放点击声。

import type { SheetRect } from '@content/sheets';
import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import { playClick } from './click';
import { Icon } from './Icon';
import { pressHandlers } from './press-handlers';

export interface ButtonProps {
  readonly onClick: () => void;
  /** 返回有没有处理；没处理的松开时仍算点击 */
  readonly onLongPress?: () => boolean;
  readonly disabled?: boolean;
  /** 正在做它那件事：标给读屏软件，不放点击声。焦点还能留在上面，再点由 onClick 自己不理。 */
  readonly busy?: boolean;
  readonly icon?: SheetRect;
  /** 按钮里没有文字时必须给 */
  readonly label?: string | undefined;
  /** 补充说明这个按钮的元素的 id */
  readonly describedBy?: string | undefined;
  /** 读屏软件念按钮的名称时按这种语言念 */
  readonly lang?: string | undefined;
  /** 一组按钮里正在用的那一个，标给读屏软件 */
  readonly current?: boolean;
  readonly tone?: 'highlighted' | undefined;
  readonly autofocus?: boolean;
  /** 不放默认的点击声，原版不是 RedButton 的部件用 */
  readonly silent?: boolean;
  readonly children?: JSX.Element;
  /** 放在文字那一层外面的东西，可以相对按钮定位 */
  readonly adornment?: JSX.Element;
}

export function Button(props: ButtonProps) {
  const handlers = pressHandlers(
    () => {
      props.onClick();
    },
    // 按钮有没有长按在建出来时就定了。
    props.onLongPress === undefined ? undefined : () => props.onLongPress?.() ?? false,
    () =>
      props.disabled !== true && props.silent !== true && props.busy !== true ? playClick() : true,
  );
  return (
    <button
      type="button"
      class={['pd-button', 'frame--button', { 'pd-highlighted': props.tone === 'highlighted' }]}
      disabled={props.disabled}
      aria-busy={props.busy === true ? 'true' : undefined}
      aria-disabled={props.busy === true ? 'true' : undefined}
      autofocus={props.autofocus}
      aria-label={props.label}
      aria-describedby={props.describedBy}
      aria-current={props.current === true ? 'true' : undefined}
      lang={props.lang}
      aria-keyshortcuts={props.onLongPress === undefined ? undefined : 'Shift+Enter'}
      {...handlers}
    >
      <Show when={props.icon}>{(icon) => <Icon rect={icon()} />}</Show>
      <span class="pd-button-text">{props.children}</span>
      {props.adornment}
    </button>
  );
}
