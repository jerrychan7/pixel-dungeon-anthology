// 页面正文分成的几块：条目、别的带框的一节、小标题、收起的通用规则。

import { dynamic, type JSX } from '@solidjs/web';
import { createContext, useContext } from 'solid-js';
import { anchorOf } from '../core/anchors';
import { usePage } from '../core/page-context';
import type { EntryId } from '../core/types';

interface Place {
  /** 所在的那一节的锚点。 */
  readonly anchor: string | undefined;
  /** 那一节是不是一个条目。 */
  readonly entry: boolean;
}

/** 写在哪一节里面。 */
const PlaceContext = createContext<Place>({ anchor: undefined, entry: false });

/** 所在的那一节的锚点，不在带锚点的一节里时是 undefined。只能在组件里调用。 */
export const useSectionAnchor = (): string | undefined => useContext(PlaceContext).anchor;

/**
 * 一个条目的一节：带锚点和标题。
 * 条目里的小标题要写在这个标签里面，不能先存进变量再放进来：变量在进入条目以前就算好了，级别会错。
 * 级别错了、正文为空，生成页面时都会抛错（core/body.ts 的 checkBody）。
 */
export function Entry(props: { id: EntryId; children: JSX.Element }) {
  const page = usePage();
  const { anchor } = anchorOf(props.id);
  page.claim(anchor, 'entry');
  return (
    <section id={anchor}>
      <h2>{page.title(props.id)}</h2>
      <PlaceContext value={{ anchor, entry: true }}>{props.children}</PlaceContext>
    </section>
  );
}

/**
 * 页内的小标题。级别跟着位置：条目里是 h3，条目外是 h2，depth 每加一再低一级。给了 anchor 的进页首
 * 目录和搜索；锚点发布以后不改。
 */
export function Heading(props: { anchor?: string; depth?: number; children: JSX.Element }) {
  const page = usePage();
  const { anchor } = props;
  if (anchor !== undefined) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(anchor)) {
      throw new Error(`锚点 ${anchor} 要写成小写字母、数字和连字符。`);
    }
    page.claim(anchor, 'heading');
  }
  const level = Math.min(2 + (props.depth ?? 0), 5) + (useContext(PlaceContext).entry ? 1 : 0);
  const Tag = dynamic(() => `h${level}`);
  return <Tag id={anchor}>{props.children}</Tag>;
}

/** 不是条目的一节，带标题。给了 anchor 的进页首目录和搜索。 */
export function Section(props: { title: JSX.Element; anchor?: string; children: JSX.Element }) {
  return (
    <section>
      <Heading anchor={props.anchor}>{props.title}</Heading>
      <PlaceContext value={{ anchor: props.anchor, entry: false }}>{props.children}</PlaceContext>
    </section>
  );
}

/** 页首收起的一栏通用规则：适用于整页条目、不必每条重复的话。读者点标题展开。 */
export function Rules(props: { title: JSX.Element; children: JSX.Element }) {
  return (
    <details class="rules">
      <summary>{props.title}</summary>
      {props.children}
    </details>
  );
}
