// 右上角的按钮：别的页面回标题页，标题页上退出游戏（见 TitleExit.tsx）。
// 对应 [ExitButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ExitButton.java#ExitButton,image,createChildren,layout,onTouchDown,onTouchUp,onClick)。

import { t } from '@ui/pages/i18n';
import { Icons } from '@content/Icons';
import { clickOnPress } from '../widgets/click';
import { Icon } from '../widgets/Icon';

export function ExitButton(props: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      class="pd-exit"
      aria-label={props.label ?? t('ExitButton.back')}
      {...clickOnPress(() => {
        props.onClick();
      })}
    >
      <Icon rect={Icons.EXIT} />
    </button>
  );
}
