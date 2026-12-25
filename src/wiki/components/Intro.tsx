// 条目开头的图和游戏里的说明。单独做成组件，是因为一个条目要分得出名字、说明、图和数值、其余几块：
// 换外观时只改这几个组件、Facts 和 Entry，各分类不用动。

import type { JSX } from '@solidjs/web';
import { itemOf } from '../core/game';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';
import { ItemSprite, MobSprite, mobOf } from './Sprite';

/** 游戏里的说明，原文照放。wiki 自己写的话用 <p>。 */
export function Description(props: { children: JSX.Element }) {
  return <p>{props.children}</p>;
}

/** 图和说明。没有图时不给 picture，没有说明时不写内容。 */
export function Intro(props: { picture?: JSX.Element; children?: JSX.Element }) {
  const text = props.children;
  return (
    <>
      {props.picture}
      {text !== undefined && <Description>{text}</Description>}
    </>
  );
}

/** 一件物品的图和说明。游戏里显示的是另一种说明（例如 info()）时写在内容里。 */
export function ItemIntro(props: { id: EntryId; children?: JSX.Element }) {
  const page = usePage();
  return (
    <Intro picture={<ItemSprite id={props.id} name={page.title(props.id)} />}>
      {props.children ?? itemOf(props.id).desc()}
    </Intro>
  );
}

/** 一种怪物或角色的图和说明。说明要改过再放时写在内容里。 */
export function MobIntro(props: { id: EntryId; children?: JSX.Element }) {
  const page = usePage();
  return (
    <Intro picture={<MobSprite id={props.id} name={page.title(props.id)} />}>
      {props.children ?? mobOf(props.id).description()}
    </Intro>
  );
}
