// 对应 [Toast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toast.java#Toast,MARGIN_HOR,MARGIN_VER,bg,close,text:33-33,createChildren,layout,text:78-81,onClose)。
// 同时只有一条由给它文字的一方保证。
// 对应 [SimpleButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/SimpleButton.java#SimpleButton,createChildren,image,layout,onClick)。

import { t } from '@ui/hud/i18n';
import { Icons } from '@content/Icons';
import { Icon } from '../widgets/Icon';
import { Isolated } from '../widgets/Isolated';
import './hud.css';

export function Toast(props: { text: string; onClose: () => void }) {
  return (
    <div class="pd-toast frame--toast-tr" role="status">
      <span>
        <Isolated text={props.text} />
      </span>
      <button
        type="button"
        aria-label={t('Toast.close')}
        onClick={() => {
          props.onClose();
        }}
      >
        <Icon rect={Icons.CLOSE} />
      </button>
    </div>
  );
}
