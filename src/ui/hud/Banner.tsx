// 对应 [Banner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Banner.java#Banner,State,FADE_IN,STATIC,FADE_OUT,state,time,color,fadeTime,showTime,show:47-56,show:58-60,update)。
// 淡入、停住、淡出用 CSS 动画。放在 widgets/TopLayer 里才能盖住窗口。这里不放声音：首领和游戏结束的声音由规则代码发 sound 事件。

import { BannerSprites } from '@content/BannerSprites';
import { For } from 'solid-js';
import { Icon } from '../widgets/Icon';
import './hud.css';

export interface BannerShown {
  readonly kind: 'bossSlain' | 'gameOver';
}

export function Banner(props: { banner: BannerShown | null }) {
  return (
    <For each={props.banner === null ? [] : [props.banner]}>
      {(banner) => {
        const { kind } = banner;
        return (
          <span class={`pd-banner pd-banner-${kind}`}>
            <Icon
              rect={kind === 'gameOver' ? BannerSprites.GAME_OVER : BannerSprites.BOSS_SLAIN}
              label={kind === 'gameOver' ? 'Game over' : 'Boss slain'}
            />
          </span>
        );
      }}
    </For>
  );
}
