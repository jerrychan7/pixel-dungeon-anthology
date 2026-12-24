// 对应 [WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem,BUTTON_WIDTH,BUTTON_HEIGHT,GAP,WIDTH)。
// 点动作只发回调：先收起这个窗口和背包窗口、再调用 useItem，由打开窗口的地方做。

import { t } from '@ui/windows/i18n';
import { actionLabel } from '../action-label';
import type { ItemDetails } from '@logic/queries/item-view';
import { For, Show } from 'solid-js';
import { Button } from '../widgets/Button';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { ItemIcon } from '../widgets/ItemIcon';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndItem(props: {
  details: ItemDetails;
  /** 只在从背包和图鉴打开时给；排行榜里打开的只能看 */
  onAction?: (action: string) => void;
}) {
  return (
    <>
      <WindowSize of="WndItem" />
      <IconTitle
        icon={<ItemIcon look={props.details.item.look} />}
        title={props.details.title}
        tone={props.details.titleTone}
        health={props.details.item.durability}
        healthLabel={t('WndItem.durability')}
      />
      <HighlightedText text={props.details.info} />
      <Show when={props.onAction !== undefined && props.details.actions.length > 0}>
        <div class="pd-actions">
          <For each={props.details.actions}>
            {(action) => (
              <Button
                tone={action === props.details.defaultAction ? 'highlighted' : undefined}
                onClick={() => {
                  props.onAction?.(action);
                }}
              >
                {actionLabel(action)}
              </Button>
            )}
          </For>
        </div>
      </Show>
    </>
  );
}
