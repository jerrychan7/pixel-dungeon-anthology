// 窗口标题右端的 wiki 链接。原版的窗口里没有。新写的。
// 放在标题那一行，离窗口下面的动作按钮远，不容易按错。

import { Show } from 'solid-js';
import { wikiUrl } from '../wiki-href';
import { WikiLink } from './WikiLink';

export function WikiCorner(props: {
  /** 窗口讲的是什么，见 logic/queries/subject.ts。wiki 里没有时什么也不放 */
  subject: string | null;
  /**
   * 窗口里没有别的按钮时给 true。打开窗口时浏览器把焦点给第一个能获得焦点的元素，这时放一个看不见的
   * 元素接住焦点，免得刚打开窗口按一下回车就打开了 wiki。有别的按钮时由那个按钮写 autofocus。
   */
  alone: boolean;
}) {
  return (
    <Show when={wikiUrl(props.subject)}>
      {(href) => (
        <>
          <Show when={props.alone}>
            <span class="pd-focus-start" tabindex="-1" autofocus />
          </Show>
          <WikiLink href={href()} class="pd-wiki-corner" />
        </>
      )}
    </Show>
  );
}
