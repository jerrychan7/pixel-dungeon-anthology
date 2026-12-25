// 条目开头的图和游戏里的说明。单独做成组件，是因为一个条目要分得出名字、图、说明和数值、其余几块：
// 换外观时只改这几个组件、Facts 和样式表，各分类不用动。

import type { JSX } from '@solidjs/web';
import { itemOf } from '../core/game';
import { usePage } from '../core/page-context';
import { itemSprite } from '../core/png';
import type { EntryId, SpriteRef } from '../core/types';
import { useSectionAnchor } from './sections';
import { mobOf, mobPicture, Sprite } from './Sprite';

/** 游戏里的说明，原文照放。wiki 自己写的话用 <p>。 */
export function Description(props: { children: JSX.Element }) {
  return <p class="about">{props.children}</p>;
}

// 一节开头的图。标题已经写着名字，读屏器跳过它。
function Picture(props: { of: SpriteRef; planks?: boolean }) {
  const anchor = useSectionAnchor();
  if (anchor !== undefined) {
    const page = usePage();
    page.depict(anchor, props.of);
    page.stand(anchor, props.of);
  }
  return (
    <span class={props.planks === true ? 'slot planks' : 'slot'}>
      <Sprite of={props.of} />
    </span>
  );
}

/**
 * 图和说明，写在一节的最前面。没有图时不给 picture，没有说明时不写内容。东西摆在木地板上时给 planks，
 * 走进地牢外观里图后面的石砖换成木板。
 */
export function Intro(props: { picture?: SpriteRef; planks?: boolean; children?: JSX.Element }) {
  const text = props.children;
  return (
    <>
      {props.picture !== undefined && <Picture of={props.picture} planks={props.planks} />}
      {text !== undefined && <Description>{text}</Description>}
    </>
  );
}

/** 一件物品的图和说明。游戏里显示的是另一种说明（例如 info()）时写在内容里。 */
export function ItemIntro(props: { id: EntryId; children?: JSX.Element }) {
  const item = itemOf(props.id);
  return <Intro picture={itemSprite(item.image())}>{props.children ?? item.desc()}</Intro>;
}

/** 一种怪物或角色的图和说明。说明要改过再放时写在内容里。 */
export function MobIntro(props: { id: EntryId; children?: JSX.Element }) {
  return (
    <Intro picture={mobPicture(props.id)}>{props.children ?? mobOf(props.id).description()}</Intro>
  );
}
