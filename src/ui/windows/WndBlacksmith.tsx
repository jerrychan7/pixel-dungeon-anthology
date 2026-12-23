// 对应 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith,btnItem1,btnItem2,btnReforge,TXT_PROMPT,TXT_REFORGE,ItemButton,bg,slot,item:132-132,createChildren,onClick:159-159,layout,item:172-174)。
// 两格里放什么、能不能重铸都由外面给；点格子、点重铸只发回调。打开背包、调用 verifyReforge、收起窗口由外面做。
// 对应 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#BTN_GAP)。

import { capitalizeShown } from '@shared/i18n';
import { t } from '@ui/windows/i18n';
import type { ItemView } from '@logic/queries/item-view';
import type { JSX } from '@solidjs/web';
import { Button } from '../widgets/Button';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { ItemSlot } from '../widgets/ItemSlot';
import './windows.css';

export function WndBlacksmith(props: {
  icon?: JSX.Element;
  first: ItemView | null;
  second: ItemView | null;
  canReforge: boolean;
  onPick: (slot: 0 | 1) => void;
  onReforge: () => void;
}) {
  return (
    <>
      <IconTitle icon={props.icon} title={capitalizeShown(t('WndBlacksmith.name'))} />
      <HighlightedText text={t('WndBlacksmith.prompt')} />
      <div class="pd-reforge">
        <div class="frame--button">
          <ItemSlot
            item={props.first}
            plain
            click="button"
            label={t('WndBlacksmith.firstItem')}
            onClick={() => {
              props.onPick(0);
            }}
          />
        </div>
        <div class="frame--button">
          <ItemSlot
            item={props.second}
            plain
            click="button"
            label={t('WndBlacksmith.secondItem')}
            onClick={() => {
              props.onPick(1);
            }}
          />
        </div>
      </div>
      <Button
        disabled={!props.canReforge}
        onClick={() => {
          props.onReforge();
        }}
      >
        {t('WndBlacksmith.reforge')}
      </Button>
    </>
  );
}
