// 得到徽章时自己淡出、不挡点击的图。每个横幅出现时放进一个新的 widgets/TopLayer，盖住已经开着的窗口。图标淡入结束时放一次星光。
// 和原版一样，每个新横幅出现时在这里放一次徽章的声音。
// 对应 [BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#BadgeBanner,update,show,State,FADE_IN,STATIC,FADE_OUT,state,DEFAULT_SCALE,FADE_IN_TIME,STATIC_TIME,FADE_OUT_TIME,index,time,atlas,current,kill,highlight,image)。

import { Assets } from '@content/Assets';
import { playSound } from '@render/sound';
import { For } from 'solid-js';
import { BadgeStar } from '../widgets/BadgeStar';
import { Icon } from '../widgets/Icon';
import { TopLayer } from '../widgets/TopLayer';
import { badgeRect } from '../windows/WndBadge';
import './hud.css';

export interface BadgeShown {
  readonly image: number;
  readonly description: string;
}

export function BadgeBanner(props: { badge: BadgeShown | null }) {
  return (
    <For each={props.badge === null ? [] : [props.badge]}>
      {(badge) => {
        playSound(Assets.SND_BADGE);
        return (
          <TopLayer>
            <span class="pd-badge-banner">
              <Icon rect={badgeRect(badge.image)} label={badge.description} />
            </span>
            {/* 星光不跟着图标放大 3 倍，所以放在图标外面、和放大后的图标重合的一层里。 */}
            <span class="pd-badge-banner-star">
              <BadgeStar image={badge.image} scale={3} />
            </span>
          </TopLayer>
        );
      }}
    </For>
  );
}
