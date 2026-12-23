// 对应 [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#AttackIndicator,ENABLED,DISABLED,sprite,createChildren,layout,updateImage,visible,onClick)。
// 挑目标在 hud-state.ts。目标的图由 portrait 画；没给时只写种类名。

import { t } from '@ui/hud/i18n';
import type { JSX } from '@solidjs/web';
import type { CharLook } from '@logic/GameEvent';
import { lookName } from './look-name';
import { Tag } from './Tag';

export function AttackIndicator(props: {
  look: CharLook;
  flashKey: number;
  disabled: boolean;
  portrait?: ((look: CharLook) => JSX.Element) | undefined;
  onClick: () => void;
}) {
  return (
    <Tag
      color="#ff4c4c"
      label={t('AttackIndicator.attack', { name: lookName(props.look) })}
      flashKey={props.flashKey}
      height={24}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      <span class="pd-tag-target">{props.portrait?.(props.look) ?? props.look.kind}</span>
    </Tag>
  );
}
