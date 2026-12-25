import { Mob } from '@logic/actors/mobs/Mob';
import { itemOf, objectOf } from '../core/game';
import { usePage } from '../core/page-context';
import { itemSprite, mobSprite } from '../core/png';
import { spriteCorner } from '../core/sprite-atlas';
import type { EntryId, SpriteRef } from '../core/types';

/** 从整张图里切出一块显示，按整数倍放大，默认两倍。没有名字的图只是装饰，读屏器跳过。 */
export function Sprite(props: { of: SpriteRef; name?: string; scale?: number }) {
  const { atlas, atlasUrl } = usePage();
  const { under, ...top } = props.of;
  if (under !== undefined) {
    return (
      <span class="layers">
        <Sprite of={under} scale={props.scale} />
        <Sprite of={top} name={props.name} scale={props.scale} />
      </span>
    );
  }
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

/** 一件物品的图。给了 name 时读屏器念出来；旁边已经写着名字时不给。 */
export function ItemSprite(props: { id: EntryId; name?: string }) {
  return <Sprite of={itemSprite(itemOf(props.id).image())} name={props.name} />;
}

/** 编号对应的怪物或角色。不是时抛错。 */
export function mobOf(id: EntryId): Mob {
  const made = objectOf(id);
  if (!(made instanceof Mob)) {
    throw new TypeError(`${id} 不是怪物。`);
  }
  return made;
}

/** 一种怪物或角色的图是哪一块。 */
export function mobPicture(id: EntryId): SpriteRef {
  const { spriteId } = mobOf(id);
  if (spriteId === null) {
    throw new TypeError(`${id} 没有图。`);
  }
  return mobSprite(spriteId);
}

/** 一种怪物或角色的图，name 的用法和 ItemSprite 一样。 */
export function MobSprite(props: { id: EntryId; name?: string }) {
  return <Sprite of={mobPicture(props.id)} name={props.name} />;
}
