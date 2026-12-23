// 对应 [DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#DangerIndicator,COLOR,number,icon,lastNumber,createChildren,layout,placeNumber,update)。
// 点了以后轮到哪个敌人在 hud-state.ts。

import { t } from '@ui/hud/i18n';
import { Icons } from '@content/Icons';
import { Icon } from '../widgets/Icon';
import { Tag } from './Tag';

export function DangerIndicator(props: { count: number; onClick: () => void }) {
  return (
    <Tag
      color="#ff4c4c"
      label={t('DangerIndicator.visibleEnemies', { count: props.count })}
      flashKey={props.count}
      height={16}
      onClick={props.onClick}
    >
      <span class="pd-tag-number">
        <bdi dir="ltr">{props.count}</bdi>
      </span>
      <Icon rect={Icons.SKULL} class="pd-tag-skull" />
    </Tag>
  );
}
