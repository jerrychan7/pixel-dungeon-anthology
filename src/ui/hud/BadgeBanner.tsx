// 得到徽章时自己淡出、不挡点击的图。放在 widgets/TopLayer 里。图标上的星光还没做，声音由画面放。
// 对应 [BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#BadgeBanner,update,show)。

import { For } from 'solid-js';
import { Icon } from '../widgets/Icon';
import { badgeRect } from '../windows/WndBadge';
import './hud.css';

export interface BadgeShown {
  readonly image: number;
  readonly description: string;
}

export function BadgeBanner(props: { badge: BadgeShown | null }) {
  return (
    <For each={props.badge === null ? [] : [props.badge]}>
      {(badge) => (
        <span class="pd-badge-banner">
          <Icon rect={badgeRect(badge.image)} label={badge.description} />
        </span>
      )}
    </For>
  );
}
