// 对应 [IconTitle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/IconTitle.java#IconTitle,imIcon,tfLabel,health:38-38,healthLvl,createChildren,layout,icon,label:101-103,label:105-108,color,health:114-117)。
// 左边图标、右边标题，标题下可以带一条血条或耐久条。图标由调用的地方给。

import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import { Bar } from './Bar';

export function IconTitle(props: {
  icon?: JSX.Element;
  title: string;
  tone?: 'normal' | 'degraded' | 'upgraded' | 'broken' | undefined;
  health?: number | null | undefined;
}) {
  return (
    <div class="pd-icon-title">
      {props.icon}
      <div>
        <h2 class={['pd-title', `pd-title-${props.tone ?? 'normal'}`]}>{props.title}</h2>
        <Show when={props.health !== undefined && props.health !== null}>
          <Bar level={props.health ?? 0} label={props.title} />
        </Show>
      </div>
    </div>
  );
}
