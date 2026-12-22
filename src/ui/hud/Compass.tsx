// 对应 [Compass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Compass.java#Compass,RAD_2_G,RADIUS,cell,cellCenter,lastScroll,update)。
// 出口知道以后一直显示，由 hud-state.ts 记着。

import { Icons } from '@content/Icons';
import { Icon } from '../widgets/Icon';
import './hud.css';

export function Compass(props: { angle: number }) {
  return (
    <span class="pd-compass" style={{ transform: `rotate(${props.angle}deg)` }}>
      <Icon rect={Icons.COMPASS} />
    </span>
  );
}
