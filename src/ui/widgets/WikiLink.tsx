// 指到内置 wiki 的链接。原版没有内置 wiki。新写的。
// 在新标签页打开，正在玩的这一局留在原来的页面里。各种语言都写「Wiki」，不用翻译。

import type { SheetRect } from '@content/sheets';
import { WIKI_LABEL } from '@shared/wiki-path';
import { Show } from 'solid-js';
import { clickOnPress } from './click';
import { Icon } from './Icon';
import './widgets.css';

export function WikiLink(props: {
  href: string;
  class?: string;
  /** 在菜单里和别的按钮一样用按钮的框；别处用灰框，不会当成动作按钮 */
  inMenu?: boolean;
  /** 给了时只画这个图标，没有框和字，「Wiki」由读屏软件念、鼠标停上去时显示。 */
  icon?: SheetRect;
}) {
  return (
    <a
      class={
        props.icon === undefined
          ? ['pd-wiki', props.inMenu === true ? 'frame--button' : 'frame--toast', props.class]
          : ['pd-wiki-icon', props.class]
      }
      aria-label={props.icon === undefined ? undefined : WIKI_LABEL}
      title={props.icon === undefined ? undefined : WIKI_LABEL}
      href={props.href}
      target="_blank"
      rel="noopener"
      lang="en"
      // 和别的按钮一样按下就响：松开以后页面转到后台，声音会被挂起。打开链接由浏览器做。
      {...clickOnPress(() => {})}
    >
      <Show when={props.icon} fallback={WIKI_LABEL}>
        {(icon) => <Icon rect={icon()} />}
      </Show>
    </a>
  );
}
