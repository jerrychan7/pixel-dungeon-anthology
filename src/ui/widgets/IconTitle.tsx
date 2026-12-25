// 对应 [IconTitle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/IconTitle.java#IconTitle,imIcon,tfLabel,health:38-38,healthLvl,createChildren,layout,icon,label:101-103,label:105-108,color,health:114-117)。
// 左边图标、右边标题，标题下可以带一条血条或耐久条。图标由调用的地方给。
// 对应 [IconTitle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/IconTitle.java#GAP)。

import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import { Bar } from './Bar';
import { Isolated } from './Isolated';
import { wikiUrl } from '../wiki-href';
import { WikiLink } from './WikiLink';

export function IconTitle(props: {
  icon?: JSX.Element;
  title: string;
  tone?: 'normal' | 'degraded' | 'upgraded' | 'broken' | undefined;
  health?: number | null | undefined;
  /** 血条或耐久条的名称，不给时用标题 */
  healthLabel?: string;
  /** 紧跟在标题右边的东西，例如怪物身上的状态图标 */
  beside?: JSX.Element;
  /**
   * 给了时标题这一行的右端放 wiki 链接（原版没有），值是窗口讲的是什么，见 logic/queries/subject.ts；
   * wiki 里没有时什么也不放。链接离窗口下面的动作按钮远，不容易按错。
   */
  wikiSubject?: string | null;
  /**
   * 窗口里没有别的按钮时给 true。打开窗口时浏览器把焦点给第一个能获得焦点的元素，放了 wiki 链接就会是它，
   * 刚打开窗口按一下回车就打开了 wiki。这时改由标题接住焦点；标题在能滚动的窗口框里，方向键照样能滚。
   * 有别的按钮时由那个按钮写 autofocus。
   */
  takesFocus?: boolean;
}) {
  const href = () => (props.wikiSubject === undefined ? null : wikiUrl(props.wikiSubject));
  const focused = () => props.takesFocus === true && href() !== null;
  return (
    <div class="pd-icon-title">
      {props.icon}
      <div>
        <div class="pd-title-row">
          <h2
            class={['pd-title', `pd-title-${props.tone ?? 'normal'}`]}
            tabindex={focused() ? '-1' : undefined}
            autofocus={focused()}
          >
            <Isolated text={props.title} />
          </h2>
          {props.beside}
        </div>
        <Show when={props.health !== undefined && props.health !== null}>
          <Bar level={props.health ?? 0} label={props.healthLabel ?? props.title} />
        </Show>
      </div>
      <Show when={href()}>{(url) => <WikiLink href={url()} class="pd-wiki-corner" />}</Show>
    </div>
  );
}
