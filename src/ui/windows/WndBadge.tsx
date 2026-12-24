// 对应 [WndBadge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBadge.java#WndBadge,WIDTH,MARGIN)。

import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import { BadgeStar } from '../widgets/BadgeStar';
import { Icon } from '../widgets/Icon';
import { Words } from '../widgets/Words';
import { WindowSize } from './WindowSize';
import './windows.css';

export const badgeRect = (image: number) => gridRect(Assets.BADGES, 16, image);

export function WndBadge(props: { image: number; description: string }) {
  return (
    <div class="pd-badge">
      <WindowSize of="WndBadge" />
      <span class="pd-badge-shine">
        <Icon rect={badgeRect(props.image)} class="pd-badge-large" />
        <BadgeStar image={props.image} scale={2} />
      </span>
      <p class="pd-text">
        <Words text={props.description} />
      </p>
    </div>
  );
}
