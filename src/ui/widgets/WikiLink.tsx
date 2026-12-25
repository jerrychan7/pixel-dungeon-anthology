// 指到内置 wiki 的链接。原版没有内置 wiki。新写的。
// 在新标签页打开，正在玩的这一局留在原来的页面里。各种语言都写「Wiki」，不用翻译。

import { WIKI_LABEL } from '@shared/wiki-path';
import { playClick } from './click';
import './widgets.css';

export function WikiLink(props: {
  href: string;
  class?: string;
  /** 在菜单里和别的按钮一样用按钮的框；别处用灰框，不会当成动作按钮 */
  inMenu?: boolean;
}) {
  return (
    <a
      class={['pd-wiki', props.inMenu === true ? 'frame--button' : 'frame--toast', props.class]}
      href={props.href}
      target="_blank"
      rel="noopener"
      lang="en"
      onClick={() => {
        playClick();
      }}
    >
      {WIKI_LABEL}
    </a>
  );
}
