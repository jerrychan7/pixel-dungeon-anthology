// 几页叠在同一个位置，只显示一页。窗口按最高、最宽的那一页定大小，换页时不变。
// 对应 [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#WndHero)、
// 对应 [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WndClass)
// 里按两页的最大高度调用 resize 的部分。

import type { JSX } from '@solidjs/web';
import './widgets.css';

export function TabPages(props: { children: JSX.Element }) {
  return <div class="pd-tab-pages">{props.children}</div>;
}

export function TabPage(props: { shown: boolean; children: JSX.Element }) {
  return (
    <div class={['pd-tab-page', { 'pd-tab-page-hidden': !props.shown }]} inert={!props.shown}>
      {props.children}
    </div>
  );
}
