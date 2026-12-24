// 对应 [WndInfoPlant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoPlant.java#WndInfoPlant)。

import { Icon } from '../widgets/Icon';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { plantRect } from './info-layout';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndInfoPlant(props: { image: number; title: string; text: string }) {
  return (
    <>
      <WindowSize of="WndInfoPlant" />
      <IconTitle icon={<Icon rect={plantRect(props.image)} />} title={props.title} />
      <HighlightedText text={props.text} />
    </>
  );
}
