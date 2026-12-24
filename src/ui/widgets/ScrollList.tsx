// 对应 [ScrollPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ScrollPane.java#ScrollPane,THUMB_COLOR,content:35-35,thumb,scrollTo,content:99-101)。
// 拖动、滑块、拖动和点击的区分都交给浏览器。滑块的样子写在 widgets.css。tabindex 让键盘也能滚动。
// 对应 [ScrollPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ScrollPane.java#THUMB_ALPHA)。

import type { JSX } from '@solidjs/web';

export function ScrollList(props: { label: string; children: JSX.Element }) {
  return (
    <div class="pd-scroll" role="group" aria-label={props.label} tabindex="0">
      {props.children}
    </div>
  );
}
