import { itemOf } from '../core/game';
import { usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import { spriteCorner } from '../core/sprite-atlas';
import type { EntryId, SpriteRef } from '../core/types';

/** 从整张图里切出一块显示，按整数倍放大，默认两倍。没有名字的图只是装饰，读屏器跳过。 */
export function Sprite(props: { of: SpriteRef; name?: string; scale?: number }) {
  const { atlas, atlasUrl } = usePage();
  const { sheet, width, height } = props.of;
  const [x, y] = spriteCorner(atlas, props.of);
  const scale = props.scale ?? 2;
  const name = props.name ?? '';
  const px = (value: number): string => `${value * scale}px`;
  // data-sheet 写明切的是哪张原图，打包后的检查（scripts/wiki/built.ts）按它核对图块没有出界。
  return (
    <span
      class="sprite"
      data-sheet={sheet}
      aria-hidden={name === '' ? 'true' : undefined}
      role={name === '' ? undefined : 'img'}
      aria-label={name === '' ? undefined : name}
      style={{
        width: px(width),
        height: px(height),
        'background-image': `url(${atlasUrl})`,
        'background-position': `-${px(x)} -${px(y)}`,
        'background-size': `${px(atlas.width)} ${px(atlas.height)}`,
      }}
    />
  );
}

/** 一件物品的图。named 为真时读屏器念出它的名字；旁边已经写着名字时不用。 */
export function ItemSprite(props: { id: EntryId; named?: boolean }) {
  const page = usePage();
  return (
    <Sprite
      of={itemSprite(itemOf(props.id).image())}
      name={props.named === true ? page.title(props.id) : undefined}
    />
  );
}
