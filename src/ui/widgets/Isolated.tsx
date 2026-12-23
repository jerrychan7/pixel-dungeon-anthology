// 单独显示的名字和整句：来源不定，可能是译文，也可能是英文原文。新写的。

import { isolateSuffixes, textDirection } from '@shared/i18n';
import { Show } from 'solid-js';

/**
 * 从右往左时包一层 <bdi>，这段文字按自己第一个有方向的字母排，括号、+1、句末标点不错位；
 * 对齐仍跟着页面。物品名后面的
 * 强化等级、数量、力量要求另外固定从左往右。从左往右时不加元素，页面结构和原来一样。换语言要刷新页面，方向不会中途变。
 */
export function Isolated(props: { text: string | null }) {
  return (
    <Show when={textDirection() === 'rtl'} fallback={props.text}>
      <bdi>{isolateSuffixes(props.text ?? '')}</bdi>
    </Show>
  );
}
