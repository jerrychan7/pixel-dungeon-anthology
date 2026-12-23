// 对应 [Banner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Banner.java#Banner,State,FADE_IN,STATIC,FADE_OUT,state,time,color,fadeTime,showTime,show:47-56,show:58-60,update)。
// 淡入、停住、淡出用 CSS 动画。每个横幅出现时放进一个新的 widgets/TopLayer，盖住已经开着的窗口。这里不放声音：首领和游戏结束的声音由规则代码发 sound 事件。

import { t } from '@ui/hud/i18n';
import { BannerSprites } from '@content/BannerSprites';
import { For } from 'solid-js';
import { Icon } from '../widgets/Icon';
import { TopLayer } from '../widgets/TopLayer';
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
          <TopLayer>
            <span class={`pd-banner pd-banner-${kind}`}>
              <Icon
                rect={kind === 'gameOver' ? BannerSprites.GAME_OVER : BannerSprites.BOSS_SLAIN}
                label={kind === 'gameOver' ? t('Banner.gameOver') : t('Banner.bossSlain')}
              />
            </span>
          </TopLayer>
        );
      }}
    </For>
  );
}
