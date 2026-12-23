// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#Toolbar,btnWait,btnSearch,btnInfo,btnInventory,btnQuick1,btnQuick2,createChildren:71-126,layout:129-140,Tool,BGCOLOR,base,createChildren:247-252,layout:255-260,enable:276-285,update:143-159,secondQuickslot:167-169,secondQuickslot:171-176)。
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#onTouchDown,onTouchUp)。

import { t } from '@ui/hud/i18n';
import { Assets } from '@content/Assets';
import type { JSX } from '@solidjs/web';
import { pressHandlers } from '../widgets/press-handlers';
import { longPressUnlessDisabled, toolsEnabled } from './hud-data';
import { HudSprite } from './hud-sprite';
import './hud.css';

function Tool(props: {
  x: number;
  width: number;
  label: string;
  disabled: boolean;
  onClick: () => void;
  onLongPress?: () => void;
  children?: JSX.Element;
}) {
  const handlers = pressHandlers(
    () => {
      if (!props.disabled) {
        props.onClick();
      }
    },
    props.onLongPress === undefined
      ? undefined
      : () => longPressUnlessDisabled(props.disabled, () => props.onLongPress?.()),
    undefined,
    // 原版不能点的按钮收不到按下，中途变得能点了，这一次也不算。
    () => !props.disabled,
  );
  return (
    <button
      type="button"
      class="pd-tool"
      aria-label={props.label}
      // 不用 disabled：按钮变得不能点时，键盘焦点要留在上面。
      aria-disabled={props.disabled ? 'true' : undefined}
      {...handlers}
    >
      <HudSprite
        sheet={Assets.TOOLBAR}
        size={[128, 32]}
        x={props.x}
        y={7}
        width={props.width}
        height={25}
      />
      {props.children}
    </button>
  );
}

export function Toolbar(props: {
  ready: boolean;
  alive: boolean;
  onWait: () => void;
  onRest: () => void;
  onSearch: () => void;
  onInfo: () => void;
  onInventory: () => void;
  onCatalogue: () => void;
  /** 第一格；不给第二格时传 null */
  first: JSX.Element;
  second: JSX.Element;
  /** 叠在背包按钮上的金币数和捡起动画 */
  overlay?: JSX.Element;
}) {
  const enabled = () => toolsEnabled(props.ready, props.alive);
  return (
    <nav class="pd-toolbar" aria-label={t('Toolbar.label')}>
      {/* 原版不能点时 tint(0x7B8073, 0.7)；快捷栏按下时把物品图标 lightness(0.7)。 */}
      <svg class="pd-filters" aria-hidden="true">
        <filter id="pd-tool-off" color-interpolation-filters="sRGB">
          <feColorMatrix values="0.3 0 0 0 0.3376  0 0.3 0 0 0.3514  0 0 0.3 0 0.3157  0 0 0 1 0" />
        </filter>
        <filter id="pd-item-press" color-interpolation-filters="sRGB">
          <feColorMatrix values="0.6 0 0 0 0.4  0 0.6 0 0 0.4  0 0 0.6 0 0.4  0 0 0 1 0" />
        </filter>
      </svg>
      <Tool
        x={0}
        width={20}
        label={t('Toolbar.wait')}
        disabled={!enabled().actions}
        onClick={props.onWait}
        onLongPress={props.onRest}
      />
      <Tool
        x={20}
        width={20}
        label={t('Toolbar.search')}
        disabled={!enabled().actions}
        onClick={props.onSearch}
      />
      <Tool
        x={40}
        width={21}
        label={t('Toolbar.examine')}
        disabled={!enabled().actions}
        onClick={props.onInfo}
      />
      <span class="pd-toolbar-gap" />
      <span class="pd-inventory">
        <Tool
          x={60}
          width={23}
          label={t('Toolbar.inventory')}
          disabled={!enabled().inventory}
          onClick={props.onInventory}
          onLongPress={props.onCatalogue}
        />
        {props.overlay}
      </span>
      {props.second}
      {props.first}
    </nav>
  );
}
