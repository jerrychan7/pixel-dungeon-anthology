// 对应 [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#QuickSlot,itemInSlot,slot,crossB,createChildren,layout,onClick:125-127,onLongClick:130-133,enable,enableSlot,item,refresh,crossM,targeting,cancel)
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#QuickslotTool,slot,createChildren:302-307,layout:310-313,enable:316-319)。
// 能用的物品点了使用；空的、用完的点了选物品；长按总是选物品。

import { t } from '@ui/hud/i18n';
import { Assets } from '@content/Assets';
import { Icons } from '@content/Icons';
import type { QuickslotView } from '@logic/queries/hud';
import { Show } from 'solid-js';
import { Icon } from '../widgets/Icon';
import { ItemSlot } from '../widgets/ItemSlot';
import { longPressUnlessDisabled } from './hud-data';
import { HudSprite } from './hud-sprite';
import './hud.css';

export function QuickSlot(props: {
  view: QuickslotView;
  disabled: boolean;
  aiming: boolean;
  onUse: () => void;
  onSelect: () => void;
}) {
  return (
    // 不把 disabled 传给格子：变得不能点时，键盘焦点要留在上面。
    <span class="pd-quickslot" role="group" aria-disabled={props.disabled ? 'true' : undefined}>
      <HudSprite
        class="pd-quickslot-base"
        sheet={Assets.TOOLBAR}
        size={[128, 32]}
        x={83}
        y={7}
        width={22}
        height={25}
      />
      <ItemSlot
        item={props.view.item}
        label={t('QuickSlot.empty')}
        // 原版的 ItemSlot 没有底色和耐久方块，那些只在 WndBag 的 ItemButton 里。
        plain
        dimmed={!props.view.usable}
        // 原版工具栏不能点时格子收不到按下。用完的格子不算在内，仍然能点。
        enabled={() => !props.disabled}
        onClick={() => {
          if (props.disabled) {
            return;
          }
          if (props.view.item !== null && props.view.usable) {
            props.onUse();
          } else {
            props.onSelect();
          }
        }}
        onLongClick={() =>
          longPressUnlessDisabled(props.disabled, () => {
            props.onSelect();
          })
        }
      />
      <Show when={props.aiming}>
        <span class="pd-crosshair">
          <Icon rect={Icons.TARGET} />
        </span>
      </Show>
    </span>
  );
}
