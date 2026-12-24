// 对应 [WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem,fillFields)，
// 对应 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#createDescription) 没有按钮时的样子。

import type { ItemLook } from '@logic/GameEvent';
import type { TitleTone } from '@logic/queries/item-view';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { ItemIcon } from '../widgets/ItemIcon';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndInfoItem(props: {
  look: ItemLook;
  title: string;
  titleTone: TitleTone;
  text: string;
}) {
  return (
    <>
      <WindowSize of="WndInfoItem" />
      <IconTitle icon={<ItemIcon look={props.look} />} title={props.title} tone={props.titleTone} />
      <HighlightedText text={props.text} />
    </>
  );
}
