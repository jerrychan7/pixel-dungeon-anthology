// 对应 [LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#LootIndicator,slot,lastItem,lastQuantity,createChildren,layout,update)。

import { t } from '@ui/hud/i18n';
import type { LootView } from '@logic/queries/hud';
import { ItemIcon } from '../widgets/ItemIcon';
import { shownText } from '../widgets/item-slot';
import { Tag } from './Tag';

export function LootIndicator(props: { loot: LootView; disabled: boolean; onClick: () => void }) {
  return (
    <Tag
      color="#1f75cc"
      label={t('LootIndicator.pickUp')}
      flashKey={`${props.loot.key} ${props.loot.topLeft ?? ''}`}
      disabled={props.disabled}
      // 原版的物品格不能点时收不到按下，中途变得能点了，这一次也不算。另外两个标签只看松手时。
      enabled={() => !props.disabled}
      onClick={props.onClick}
    >
      <ItemIcon class="pd-tag-item" look={props.loot.look} />
      {/* 放在图后面，层数记号才不被钥匙的图盖住。 */}
      <span class="pd-tag-count">
        <bdi dir="ltr">{shownText(props.loot.topLeft)}</bdi>
      </span>
    </Tag>
  );
}
