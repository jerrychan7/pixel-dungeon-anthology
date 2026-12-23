// 徽章图标上的星光。放在和放大后的图标同样大小的定位容器里。徽章页、徽章窗口和得到徽章的横幅共用。
// 对应 [BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#highlight)
// 对应 [Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java#DISCOVER,LIGHT) 里这种光点的样子。

import { Assets } from '@content/Assets';
import { badgeHighlight } from '@content/badge-highlight';
import { gridRect } from '@content/sheets';
import { Icon } from './Icon';
import './badge-star.css';

export function BadgeStar(props: {
  image: number;
  /** 图标放大了几倍 */
  scale: number;
}) {
  const point = () => badgeHighlight(props.image);
  return (
    <span
      class="pd-star"
      aria-hidden="true"
      style={{
        left: `calc(var(--px) * ${point()[0] * props.scale})`,
        top: `calc(var(--px) * ${point()[1] * props.scale})`,
        '--angle': `${Math.random() * 360}deg`,
      }}
    >
      <Icon rect={gridRect(Assets.SPECKS, 7, 2)} />
    </span>
  );
}
