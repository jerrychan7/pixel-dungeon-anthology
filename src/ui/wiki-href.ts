// 游戏里指到 wiki 的链接的地址。原版没有内置 wiki。新写的。

import links from 'virtual:wiki-links';
import { language } from '@shared/i18n';
import { wikiPath } from '@shared/wiki-path';
import { SITE_ROOT } from './site-root';

/**
 * subject 是逻辑给出的「这个窗口讲的是什么」，不给时是 wiki 首页。地址按当前语言拼。
 * wiki 里没有对应内容时返回 null。
 */
export function wikiUrl(subject?: string | null): string | null {
  const target = subject === undefined ? '' : subject === null ? undefined : links[subject];
  if (target === undefined) {
    return null;
  }
  const [page = '', anchor] = target.split('#');
  const hash = anchor === undefined ? '' : `#${anchor}`;
  return `${SITE_ROOT}${wikiPath(language(), page)}${hash}`;
}
