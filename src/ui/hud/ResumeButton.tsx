// 对应 [ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#ResumeButton,icon,createChildren,layout,update,onClick)。

import { t } from '@ui/hud/i18n';
import { Icons } from '@content/Icons';
import { Icon } from '../widgets/Icon';
import { Tag } from './Tag';

export function ResumeButton(props: { disabled: boolean; onClick: () => void }) {
  return (
    <Tag
      color="#cdd5c0"
      label={t('ResumeButton.resume')}
      flashKey="resume"
      disabled={props.disabled}
      onClick={props.onClick}
    >
      <Icon rect={Icons.RESUME} class="pd-tag-resume" />
    </Tag>
  );
}
