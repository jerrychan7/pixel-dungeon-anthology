// 对应 [BusyIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BusyIndicator.java#BusyIndicator,update)。

import { t } from '@ui/hud/i18n';
import { Icons } from '@content/Icons';
import { Icon } from '../widgets/Icon';
import './hud.css';

export function BusyIndicator() {
  return (
    <span class="pd-busy">
      <Icon rect={Icons.BUSY} label={t('BusyIndicator.busy')} />
    </span>
  );
}
