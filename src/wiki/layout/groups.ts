// 各页分成哪几组。首页和页面列表照这个次序排。

import type { PageId } from '../core/pages';
import type { draft } from './draft';

export const GROUPS: readonly (readonly [title: keyof typeof draft, pages: readonly PageId[]])[] = [
  ['groupInterface', ['interface/screen', 'interface/controls', 'interface/windows']],
  [
    'groupItems',
    ['weapons', 'armor', 'potions', 'scrolls', 'wands', 'rings', 'food', 'other-items'],
  ],
  ['groupCreatures', ['heroes', 'monsters', 'bosses', 'characters', 'effects', 'enchantments']],
  ['groupDungeon', ['floors', 'rooms']],
  ['groupRecords', ['badges', 'challenges']],
  [
    'groupRules',
    ['mechanics/combat', 'mechanics/hunger', 'mechanics/levelling', 'mechanics/identification'],
  ],
  ['groupTactics', ['tactics/start', 'tactics/regions', 'tactics/bosses', 'tactics/classes']],
];
