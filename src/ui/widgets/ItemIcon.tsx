// 对应 [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#view,glowing,update) 里界面用到的部分：画物品图，有发光时闪。
// 格子、物品窗口的标题和对话框的图标共用。

import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import type { ItemView } from '@logic/queries/item-view';
import { Show } from 'solid-js';
import { assetUrl } from './assets';
import { Icon } from './Icon';
import { spriteStyle } from './sprite-style';

export const itemRect = (image: number) => gridRect(Assets.ITEMS, 16, image);

const rgb = (color: number): string => `#${color.toString(16).padStart(6, '0')}`;

// 发光：盖一层和图标同样形状的纯色，不透明度在 0 和 0.6 之间来回，单程用时是 period 秒。
function Glow(props: { image: number; color: number; period: number }) {
  const style = () => {
    const sprite = spriteStyle(itemRect(props.image), assetUrl(Assets.ITEMS));
    return {
      'mask-image': sprite['background-image'],
      'mask-position': sprite['background-position'],
      'mask-size': sprite['background-size'],
      'background-color': rgb(props.color),
      'animation-duration': `${props.period}s`,
    };
  };
  return <span class="pd-glow" style={style()} aria-hidden="true" />;
}

export function ItemIcon(props: { look: ItemView['look']; class?: string }) {
  return (
    <span class={['pd-item-icon', props.class]}>
      <Icon rect={itemRect(props.look.image)} />
      <Show when={props.look.glowing}>
        {(glowing) => (
          <Glow image={props.look.image} color={glowing().color} period={glowing().period} />
        )}
      </Show>
    </span>
  );
}
