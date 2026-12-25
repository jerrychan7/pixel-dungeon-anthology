// 对应 [WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell)。文字由 describeCell 给。
// 标题右端的 wiki 链接原版没有。

import type { CellView } from '@logic/queries/describe-cell';
import { Show } from 'solid-js';
import { Icon } from '../widgets/Icon';
import { IconTitle } from '../widgets/IconTitle';
import { WikiCorner } from '../widgets/WikiCorner';
import { HighlightedText } from '../widgets/HighlightedText';
import { terrainRect } from './info-layout';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndInfoCell(props: { view: Extract<CellView, { readonly kind: 'terrain' }> }) {
  const icon = () => terrainRect(props.view.tiles, props.view.water, props.view.tile);
  return (
    <>
      <WindowSize of="WndInfoCell" />
      <IconTitle
        icon={<Show when={icon()}>{(rect) => <Icon rect={rect()} />}</Show>}
        title={props.view.title}
        corner={<WikiCorner subject={props.view.subject} alone />}
      />
      <HighlightedText text={props.view.text} />
    </>
  );
}
