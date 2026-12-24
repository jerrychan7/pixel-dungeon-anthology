// 对应 [WndError.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndError.java#WndError,TXT_TITLE)。

import { t } from '@ui/windows/i18n';
import { Icons } from '@content/Icons';
import { Icon } from '../widgets/Icon';
import { WndDialog } from './WndDialog';

export function WndError(props: { message: string }) {
  return (
    <WndDialog
      from="WndError"
      icon={<Icon rect={Icons.WARNING} />}
      title={t('WndError.title')}
      text={props.message}
    />
  );
}
