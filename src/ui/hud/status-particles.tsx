// 状态栏头像滴血和升级时飞散的星星，用 CSS 动画做，做法和原版的差别见网页版的页面和地牢界面调研。
// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#blood,createChildren:88-92,update)、
// 对应 [BloodParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/BloodParticle.java#BloodParticle,FACTORY,reset,update)、
// 对应 [Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java#reset,update) 里 STAR 的部分。

import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import { For } from 'solid-js';
import { Icon } from '../widgets/Icon';

// 血滴在头像里的起点，都落在脸和身上不透明的地方；每 0.3 秒出一滴。
const DROPS = [
  [4, 4],
  [7, 9],
  [5, 12],
  [8, 5],
  [6, 7],
  [3, 10],
  [7, 3],
  [5, 8],
] as const;

export function Blood() {
  return (
    <span class="pd-blood" aria-hidden="true">
      <For each={DROPS}>
        {([x, y], index) => (
          <i
            style={{
              left: `calc(var(--px) * ${x - 2})`,
              top: `calc(var(--px) * ${y - 2})`,
              'animation-delay': `${index() * 0.3}s`,
            }}
          />
        )}
      </For>
    </span>
  );
}

// 12 颗星：方向和速度（0 到 128）随机，起始角度和转速随机。
function stars() {
  return Array.from({ length: 12 }, () => {
    const direction = Math.random() * 2 * Math.PI;
    const speed = Math.random() * 128;
    return {
      '--vx': String(Math.cos(direction) * speed),
      '--vy': String(Math.sin(direction) * speed),
      '--angle': `${Math.random() * 360}deg`,
      '--spin': `${Math.random() * 720 - 360}deg`,
    };
  });
}

export function LevelStars() {
  return (
    <span class="pd-level-stars" aria-hidden="true">
      <For each={stars()}>
        {(style) => (
          <span style={style}>
            <Icon rect={gridRect(Assets.SPECKS, 7, 1)} />
          </span>
        )}
      </For>
    </span>
  );
}
