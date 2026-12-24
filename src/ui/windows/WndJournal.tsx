// 对应 [WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal,TXT_TITLE,ListItem,feature,depth,icon,createChildren,layout)。
// 对应 [WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#txtTitle,list)。

import { t } from '@ui/windows/i18n';
import { Icons } from '@content/Icons';
import type { JournalEntry } from '@logic/queries/windows';
import { For } from 'solid-js';
import { Icon } from '../widgets/Icon';
import { ScrollList } from '../widgets/ScrollList';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndJournal(props: { entries: readonly JournalEntry[] }) {
  return (
    <>
      <WindowSize of="WndJournal" />
      <h2 class="pd-title pd-centered">{t('WndJournal.title')}</h2>
      <ScrollList label={t('WndJournal.title')}>
        <ul class="pd-rows pd-journal">
          <For each={props.entries}>
            {(entry) => (
              <li class={entry.current ? 'pd-current' : undefined}>
                <span class="pd-row-text">{entry.text}</span>
                <span class="pd-journal-depth">
                  <bdi dir="ltr">{entry.depth}</bdi>
                </span>
                <Icon rect={Icons.DEPTH} />
              </li>
            )}
          </For>
        </ul>
      </ScrollList>
    </>
  );
}
