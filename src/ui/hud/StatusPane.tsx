// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#StatusPane,createChildren:69-131,layout:134-159,update,shield,avatar,blood,lastTier,hp,exp,lastLvl,level,depth,lastKeys,keys,btnMenu)。
// 右边那一列标签和指示器由 Hud.tsx 摆。
// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#MenuButton,image,createChildren:255-261,layout:263-269,onTouchDown,onTouchUp,onClick)。

import { t } from '@ui/hud/i18n';
import { Assets } from '@content/Assets';
import type { HudView } from '@logic/queries/hud';
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import { assetUrl } from '../widgets/assets';
import { clickOnPress } from '../widgets/click';
import { Icon } from '../widgets/Icon';
import { avatarFrame, portrait, ratio } from './hud-data';
import { HudSprite } from './hud-sprite';
import { Blood, LevelStars } from './status-particles';
import './hud.css';

// 状态栏的底图里这一块已经画着菜单按钮，按钮上再盖同一块，按下时只让这一块变亮。
const MENU_IMAGE = { sheet: Assets.STATUS, x: 114, y: 3, width: 12, height: 11 };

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
      {/* 原版 tint(0xcc0000, 0.4)：颜色乘 0.6，再加 0.4 倍的红。 */}
      <svg class="pd-filters" aria-hidden="true">
        <filter id="pd-bleeding" color-interpolation-filters="sRGB">
          <feColorMatrix values="0.6 0 0 0 0.32  0 0.6 0 0 0  0 0 0.6 0 0  0 0 0 1 0" />
        </filter>
      </svg>
      <div
        class="pd-status-frame"
        style={{ '--status-sheet': `url("${assetUrl(Assets.STATUS)}")` }}
      />
      <button
        type="button"
        class="pd-avatar"
        aria-label={t('StatusPane.hero')}
        onClick={() => {
          props.onHero();
        }}
      >
        <span class={`pd-portrait pd-portrait-${portrait(props.view.hp, props.view.ht)}`}>
          <HudSprite sheet={sheet()} size={[256, 128]} {...avatarFrame(props.view.armorTier)} />
        </span>
        <Show when={portrait(props.view.hp, props.view.ht) === 'bleeding'}>
          <Blood />
        </Show>
        {props.compass}
      </button>
      <div
        class="pd-hp"
        role="meter"
        aria-label={t('StatusPane.health')}
        aria-valuemin="0"
        aria-valuemax={props.view.ht}
        aria-valuenow={props.view.hp}
      >
        <div
          style={{
            width: `calc(var(--px) * ${64 * ratio(props.view.hp, props.view.ht)})`,
            'background-image': `url("${assetUrl(Assets.HP_BAR)}")`,
          }}
        />
      </div>
      <div
        class="pd-exp"
        style={{
          width: `${100 * ratio(props.view.exp, props.view.maxExp)}%`,
          'background-image': `url("${assetUrl(Assets.XP_BAR)}")`,
        }}
      />
      <span class="pd-level">
        <bdi dir="ltr">{props.view.level}</bdi>
      </span>
      <Show when={props.levelUps > 0}>
        <For each={[props.levelUps]}>{() => <LevelStars />}</For>
      </Show>
      <span class="pd-depth">
        <bdi dir="ltr">{props.view.depth}</bdi>
      </span>
      <span class="pd-keys">
        <bdi dir="ltr">{props.view.keys}</bdi>
      </span>
      {props.buffs}
      <button
        type="button"
        class="pd-menu"
        aria-label={t('StatusPane.menu')}
        {...clickOnPress(() => {
          props.onMenu();
        })}
      >
        <Icon rect={MENU_IMAGE} />
      </button>
    </header>
  );
}
