// 右上角的返回按钮。
// 对应 [ExitButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ExitButton.java#ExitButton,image,createChildren,layout,onTouchDown,onTouchUp,onClick)。

import { Icons } from '@content/Icons';
import { playClick } from '../widgets/click';
import { Icon } from '../widgets/Icon';

export function ExitButton(props: { onClick: () => void }) {
  return (
    <button
      type="button"
      class="pd-exit"
      aria-label="Back"
      onClick={() => {
        playClick();
        props.onClick();
      }}
    >
      <Icon rect={Icons.EXIT} />
    </button>
  );
}
