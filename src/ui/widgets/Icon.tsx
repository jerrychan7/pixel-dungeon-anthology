// 图片里切出的一块小图。给了 label 时读屏软件读它，没给时当装饰。

import type { SheetRect } from '@content/sheets';
import { assetUrl } from './assets';
import { spriteStyle } from './sprite-style';

export function Icon(props: { rect: SheetRect; label?: string | undefined; class?: string }) {
  return (
    <span
      class={['pd-sprite', props.class]}
      style={spriteStyle(props.rect, assetUrl(props.rect.sheet))}
      role={props.label === undefined ? undefined : 'img'}
      aria-label={props.label}
      aria-hidden={props.label === undefined ? 'true' : undefined}
    />
  );
}
