// 首领页和角色页都用的几块。

import { Intro } from '../components/Intro';
import { mobOf, mobPicture } from '../components/Sprite';
import type { EntryId } from '../core/types';
import type { collect } from './collect';

export type Data = ReturnType<typeof collect>;
export type Characters = Data['characters'];

/** 图和游戏里的说明。described 为假时只放图。 */
export function Portrait(props: { id: EntryId; described: boolean }) {
  const mob = mobOf(props.id);
  return (
    // 镜像用英雄的图，不在怪物的图里。
    <Intro picture={mob.spriteId === 'MirrorSprite' ? undefined : mobPicture(props.id)}>
      {props.described ? mob.description() : undefined}
    </Intro>
  );
}
