// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#StatusPane,createChildren:69-131,layout:134-159,update,shield,avatar,blood,lastTier,hp,exp,lastLvl,level,depth,lastKeys,keys,btnMenu)。
// 右边那一列标签和指示器由 Hud.tsx 摆。

import { Assets } from '@content/Assets';
import type { HudView } from '@logic/queries/hud';
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import { assetUrl } from '../widgets/assets';
import { playClick } from '../widgets/click';
import { avatarFrame, portrait, ratio } from './hud-data';
import { HudSprite } from './hud-sprite';
import './hud.css';

export function StatusPane(props: {
  view: HudView;
  /** 升级一次加 1，刚打开时是 0 */
  levelUps: number;
  compass?: JSX.Element;
  buffs?: JSX.Element;
  onHero: () => void;
  onMenu: () => void;
}) {
  const sheet = () => Assets[props.view.heroClass];
  return (
    <header class="pd-status">
      <div
        class="pd-status-frame"
        style={{ '--status-sheet': `url("${assetUrl(Assets.STATUS)}")` }}
      />
      <button
        type="button"
        class="pd-avatar"
        aria-label="Hero"
        onClick={() => {
          props.onHero();
        }}
      >
        <span class={`pd-portrait pd-portrait-${portrait(props.view.hp, props.view.ht)}`}>
          <HudSprite sheet={sheet()} size={[256, 128]} {...avatarFrame(props.view.armorTier)} />
        </span>
        {props.compass}
      </button>
      <div
        class="pd-hp"
        role="meter"
        aria-label="Health"
        aria-valuemin="0"
        aria-valuemax={props.view.ht}
        aria-valuenow={props.view.hp}
      >
        <div
          style={{
            width: `calc(var(--px) * ${64 * ratio(props.view.hp, props.view.ht)})`,
          }}
        />
      </div>
      <div class="pd-exp" style={{ width: `${100 * ratio(props.view.exp, props.view.maxExp)}%` }} />
      <span class="pd-level">{props.view.level}</span>
      <Show when={props.levelUps > 0}>
        <For each={[props.levelUps]}>{() => <span class="pd-level-star">★</span>}</For>
      </Show>
      <span class="pd-depth">{props.view.depth}</span>
      <span class="pd-keys">{props.view.keys}</span>
      {props.buffs}
      <button
        type="button"
        class="pd-menu"
        aria-label="Menu"
        onPointerDown={(event) => {
          if (event.button === 0) {
            playClick();
          }
        }}
        onClick={(event) => {
          // 键盘触发的点击没有按下这一步。
          if (event.detail === 0) {
            playClick();
          }
          props.onMenu();
        }}
      >
        ≡
      </button>
    </header>
  );
}
