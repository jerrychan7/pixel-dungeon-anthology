// 对应 [GoldIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GoldIndicator.java#GoldIndicator,TIME,lastValue,tf,time,createChildren,layout,update)。
// 显示两秒、后一秒淡出用 CSS 动画；金币一变就重新放。建出来时有金币就显示一次。
// 有过金币以后变成 0 也显示。

import { For } from 'solid-js';
import './hud.css';

export function GoldIndicator(props: { gold: number }) {
  let held = false;
  return (
    <For each={[props.gold]}>
      {(gold) => {
        held ||= gold > 0;
        return held ? (
          <span class="pd-gold">
            <bdi dir="ltr">{gold}</bdi>
          </span>
        ) : null;
      }}
    </For>
  );
}
