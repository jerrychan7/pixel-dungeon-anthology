// 两层往上滚的拱门背景，前面一层快一倍。放在页面外层，换页时不重建，位置接得上。
// 对应 [Archs.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Archs.java#Archs,SCROLL_SPEED,arcsBg,arcsFg,offsB,offsF,reversed,createChildren,layout,update)。
// 结局页往反方向滚。

import { Assets } from '@content/Assets';
import { assetUrl } from '../widgets/assets';
import './pages.css';

export function Archs(props: { hidden: boolean; reversed: boolean }) {
  return (
    <div
      class={['pd-archs', { 'pd-archs-off': props.hidden, 'pd-archs-reversed': props.reversed }]}
      aria-hidden="true"
      style={{
        '--archs-back': `url("${assetUrl(Assets.ARCS_BG)}")`,
        '--archs-front': `url("${assetUrl(Assets.ARCS_FG)}")`,
      }}
    >
      <div class="pd-archs-back" />
      <div class="pd-archs-front" />
    </div>
  );
}
