// 对应 [IconTitle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/IconTitle.java#IconTitle,imIcon,tfLabel,health:38-38,healthLvl,createChildren,layout,icon,label:101-103,label:105-108,color,health:114-117)。
// 左边图标、右边标题，标题下可以带一条血条或耐久条。图标由调用的地方给。
// 对应 [IconTitle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/IconTitle.java#GAP)。

import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import { Bar } from './Bar';
import { Isolated } from './Isolated';

export function IconTitle(props: {
  icon?: JSX.Element;
  title: string;
  tone?: 'normal' | 'degraded' | 'upgraded' | 'broken' | undefined;
  health?: number | null | undefined;
  /** 血条或耐久条的名称，不给时用标题 */
  healthLabel?: string;
  /** 紧跟在标题右边的东西，例如怪物身上的状态图标 */
  beside?: JSX.Element;
  /** 这一行最右端的东西，例如 wiki 链接 */
  corner?: JSX.Element;
}) {
  return (
    <div class="pd-icon-title">
      {props.icon}
      <div>
        <div class="pd-title-row">
          <h2 class={['pd-title', `pd-title-${props.tone ?? 'normal'}`]}>
            <Isolated text={props.title} />
          </h2>
          {props.beside}
        </div>
        <Show when={props.health !== undefined && props.health !== null}>
          <Bar level={props.health ?? 0} label={props.healthLabel ?? props.title} />
        </Show>
      </div>
      {props.corner}
    </div>
  );
}
