// 从 sheets.ts 里没有登记大小的图片上切一块：状态栏、工具栏和职业的图。长度都是 --px 的倍数。
// 新写的，原版没有。

import { assetUrl } from '../widgets/assets';

const px = (n: number): string => `calc(var(--px) * ${n})`;

export function HudSprite(props: {
  sheet: string;
  size: readonly [width: number, height: number];
  x: number;
  y: number;
  width: number;
  height: number;
  class?: string;
}) {
  return (
    <span
      class={['pd-sprite', props.class]}
      aria-hidden="true"
      style={{
        width: px(props.width),
        height: px(props.height),
        'background-image': `url("${assetUrl(props.sheet)}")`,
        'background-position': `${px(-props.x)} ${px(-props.y)}`,
        'background-size': `${px(props.size[0])} ${px(props.size[1])}`,
      }}
    />
  );
}
