// 要移植的游戏（下面叫变体）有哪几种，每一种配译文时按什么次序取来源。新写的。

import type { Repo } from '../i18n/translations.ts';

/** project 是本项目已经提交的词条：英文相同时复用审过的译文和它登记的出处。 */
export type Source = 'project' | Repo;

export const VARIANTS = {
  /** 原版。首批词条就是这个次序配的，verify 重跑时用它，所以不含 project。 */
  'pixel-dungeon': ['shattered', 'espd', 'remixed'],
  /** 破碎版和 Remixed 自带多语言：先用它自己的。按英文一样来配，不按它的资源键。 */
  shattered: ['shattered', 'project'],
  remixed: ['remixed', 'project'],
  espd: ['espd', 'project', 'shattered', 'remixed'],
  /** Sprouted 没有译文；espd（Easier Sprouted）由它改出来，类名最接近。 */
  sprouted: ['project', 'espd', 'shattered', 'remixed'],
  'yet-another': ['project', 'shattered', 'espd', 'remixed'],
} as const satisfies Record<string, readonly Source[]>;

export type Variant = keyof typeof VARIANTS;

export function isVariant(value: string): value is Variant {
  return Object.hasOwn(VARIANTS, value);
}

export function isSource(value: string): value is Source {
  return value === 'project' || value === 'shattered' || value === 'espd' || value === 'remixed';
}
