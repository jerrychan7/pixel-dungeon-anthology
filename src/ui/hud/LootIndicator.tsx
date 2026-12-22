// 对应 [LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#LootIndicator,slot,lastItem,lastQuantity,createChildren,layout,update)。

import { Icons } from '@content/Icons';
import type { LootView } from '@logic/queries/hud';
import { Show } from 'solid-js';
import { Icon } from '../widgets/Icon';
import { ItemIcon } from '../widgets/ItemIcon';
import { splitDepthMark } from '../widgets/item-slot';
import { Tag } from './Tag';

export function LootIndicator(props: { loot: LootView; disabled: boolean; onClick: () => void }) {
  return (
    <Tag
      color="#1f75cc"
      label="Pick up"
      flashKey={`${props.loot.key} ${props.loot.topLeft ?? ''}`}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      <span class="pd-tag-count">
        {splitDepthMark(props.loot.topLeft).text}
        <Show when={splitDepthMark(props.loot.topLeft).depth}>
          <Icon rect={Icons.DEPTH} />
        </Show>
      </span>
      <ItemIcon look={props.loot.look} />
    </Tag>
  );
}
