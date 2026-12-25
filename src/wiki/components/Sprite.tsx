import { Mob } from '@logic/actors/mobs/Mob';
import { itemOf, objectOf } from '../core/game';
import { usePage } from '../core/page-context';
import { itemSprite, mobSprite } from '../core/png';
import { spriteCorner, type SpriteScale } from '../core/sprite-atlas';
import type { EntryId, SpriteRef } from '../core/types';

/**
 * 从整张图里切出一块显示，按整数倍放大，默认两倍。页面里只写类名，从大图的哪里切写在样式表里
 * （layout/style/sprites.ts）。没有名字的图只是装饰：它是没有文字的空标签，读屏器本来就不念。
 */
export function Sprite(props: { of: SpriteRef; name?: string; scale?: SpriteScale }) {
  const ctx = usePage();
  const { under, ...top } = props.of;
  if (under !== undefined) {
    return (
      <span class="layers">
        <Sprite of={under} scale={props.scale} />
        <Sprite of={top} name={props.name} scale={props.scale} />
      </span>
    );
  }
  // 超出原图时抛错。
  spriteCorner(ctx.atlas, props.of);
  ctx.useSprite(props.of);
  const scale = props.scale ?? 2;
  const name = props.name ?? '';
  return (
    <span
      class={`sprite ${props.of.name}${scale === 2 ? '' : ` x${scale}`}`}
      role={name === '' ? undefined : 'img'}
      aria-label={name === '' ? undefined : name}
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
