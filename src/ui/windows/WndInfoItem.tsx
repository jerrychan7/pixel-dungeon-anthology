// 对应 [WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem,fillFields)，
// 对应 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#createDescription) 没有按钮时的样子。
// 标题右端的 wiki 链接原版没有。

import type { ItemLook } from '@logic/GameEvent';
import type { TitleTone } from '@logic/queries/item-view';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { ItemIcon } from '../widgets/ItemIcon';
import { WikiCorner } from '../widgets/WikiCorner';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndInfoItem(props: {
  look: ItemLook;
  title: string;
  titleTone: TitleTone;
  text: string;
  subject: string | null;
}) {
  return (
    <>
      <WindowSize of="WndInfoItem" />
      <IconTitle
        icon={<ItemIcon look={props.look} />}
        title={props.title}
        tone={props.titleTone}
        corner={<WikiCorner subject={props.subject} alone />}
      />
      <HighlightedText text={props.text} />
    </>
  );
}
