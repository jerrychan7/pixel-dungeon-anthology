// 对应 [BadgesList.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BadgesList.java#BadgesList,items,layout:53-65,onClick:68-75,ListItem,HEIGHT,badge,icon,label,createChildren,layout:104-110,onClick:112-120)。
// 点一行只发回调，打开 WndBadge 由外面做。

import { t } from '@ui/windows/i18n';
import type { BadgeView } from '@logic/queries/records';
import { For } from 'solid-js';
import { Button } from '../widgets/Button';
import { playClick } from '../widgets/click';
import { ScrollList } from '../widgets/ScrollList';
import { badgeRect } from './WndBadge';
import './windows.css';

export function BadgesList(props: {
  badges: readonly BadgeView[];
  onSelect: (badge: BadgeView) => void;
}) {
  return (
    <ScrollList label={t('BadgesList.title')}>
      <div class="pd-badges">
        <For each={props.badges}>
          {(badge) => (
            <Button
              icon={badgeRect(badge.image)}
              silent
              onClick={() => {
                playClick('tab');
                props.onSelect(badge);
              }}
            >
              {badge.description}
            </Button>
          )}
        </For>
      </div>
    </ScrollList>
  );
}
