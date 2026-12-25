// 对应 [WndInfoMob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoMob.java#WndInfoMob,desc,MobTitle,image,name,health,buffs,layout)。
// 标题右端的 wiki 链接原版没有。

import type { JSX } from '@solidjs/web';
import type { CellView } from '@logic/queries/describe-cell';
import { BuffIndicator } from '../hud/BuffIndicator';
import { HighlightedText } from '../widgets/HighlightedText';
import { IconTitle } from '../widgets/IconTitle';
import { WikiCorner } from '../widgets/WikiCorner';
import { WindowSize } from './WindowSize';
import './windows.css';

export function WndInfoMob(props: {
  view: Extract<CellView, { readonly kind: 'mob' }>;
  /** 怪物的图，由打开窗口的地方画好 */
  icon: JSX.Element;
}) {
  return (
    <>
      <WindowSize of="WndInfoMob" />
      <IconTitle
        icon={props.icon}
        title={props.view.title}
        health={props.view.health}
        beside={<BuffIndicator buffs={props.view.buffs} />}
        corner={<WikiCorner subject={props.view.subject} alone />}
      />
      <HighlightedText text={props.view.text} />
    </>
  );
}
