// 单独显示的名字和整句：来源不定，可能是译文，也可能是英文原文。新写的。

import { textDirection } from '@shared/i18n';
import { Show } from 'solid-js';

/**
 * 从右往左时包一层 <bdi>，这段文字按自己第一个有方向的字母排，括号、+1、句末标点不错位；
 * 对齐仍跟着页面。从左往右时不加元素，页面结构和原来一样。换语言时这些组件会重建，这里不用跟着变。
 */
export function Isolated(props: { text: string | null }) {
  return (
    <Show when={textDirection() === 'rtl'} fallback={props.text}>
      <bdi>{props.text}</bdi>
    </Show>
  );
}
