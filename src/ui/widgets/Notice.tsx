// 页面上的一条提示：深色外框，一段话和几个按钮。新写的。
// 外层带 role 的元素一直在页面上，读屏软件才会播报后放进来的字；提示出现时不移动焦点。

import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import './notice.css';
import './widgets.css';

export function Notice(props: {
  /** alert 马上念；status 等读屏软件念完手上的话再念。 */
  readonly role: 'alert' | 'status';
  readonly shown: boolean;
  readonly text: JSX.Element;
  /** 按钮。 */
  readonly children: JSX.Element;
}) {
  return (
    <div role={props.role}>
      <Show when={props.shown}>
        <div class="pd-notice frame--toast">
          <p class="pd-notice-text">{props.text}</p>
          <div class="pd-notice-actions">{props.children}</div>
        </div>
      </Show>
    </div>
  );
}
