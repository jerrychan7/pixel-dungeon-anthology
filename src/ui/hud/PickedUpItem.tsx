// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#pickedUp,pickup,PickedUpItem,DISTANCE,DURATION,dstX,dstY,left,reset,update:358-374)。
// 每次 pickedUp 事件给一个新对象，后一件顶掉前一件。

import type { ItemLook } from '@logic/GameEvent';
import { For } from 'solid-js';
import { ItemIcon } from '../widgets/ItemIcon';
import './hud.css';

export function PickedUpItem(props: { pickup: { readonly look: ItemLook } | null }) {
  return (
    <For each={props.pickup === null ? [] : [props.pickup]}>
      {(pickup) => (
        <span class="pd-picked-up" aria-hidden="true">
          <ItemIcon look={pickup.look} />
        </span>
      )}
    </For>
  );
}
