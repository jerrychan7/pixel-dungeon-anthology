// 对应 [WndInfoPlant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoPlant.java#WndInfoPlant)。
// 标题右端的 wiki 链接原版没有。

import { Icon } from '../widgets/Icon';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { WikiCorner } from '../widgets/WikiCorner';
import { plantRect } from './info-layout';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndInfoPlant(props: {
  image: number;
  title: string;
  text: string;
  subject: string;
}) {
  return (
    <>
      <WindowSize of="WndInfoPlant" />
      <IconTitle
        icon={<Icon rect={plantRect(props.image)} />}
        title={props.title}
        corner={<WikiCorner subject={props.subject} alone />}
      />
      <HighlightedText text={props.text} />
    </>
  );
}
