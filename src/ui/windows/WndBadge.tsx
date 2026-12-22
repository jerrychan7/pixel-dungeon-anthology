// 对应 [WndBadge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBadge.java#WndBadge,WIDTH,MARGIN)。图标上的星光还没做。

import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import { Icon } from '../widgets/Icon';
import './windows.css';

export const badgeRect = (image: number) => gridRect(Assets.BADGES, 16, image);

export function WndBadge(props: { image: number; description: string }) {
  return (
    <div class="pd-badge">
      <Icon rect={badgeRect(props.image)} class="pd-badge-large" />
      <p class="pd-text">{props.description}</p>
    </div>
  );
}
