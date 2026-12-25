// 全部分类。新分类在各自的目录里写，这里只登记一次，之后不用改。

import { badges } from '../badges';
import { bossesCharacters } from '../bosses-characters';
import { effects } from '../effects';
import { enchantments } from '../enchantments';
import { equipment } from '../equipment';
import { example } from '../example';
import { heroes } from '../heroes';
import { interfaceGuide } from '../interface';
import { layout } from '../layout';
import { levels } from '../levels';
import { combat } from '../mechanics/combat';
import { hunger } from '../mechanics/hunger';
import { identification } from '../mechanics/identification';
import { levelling } from '../mechanics/levelling';
import { miscItems } from '../misc-items';
import { monsters } from '../monsters';
import { potionsScrolls } from '../potions-scrolls';
import { wandsRings } from '../wands-rings';
import type { Category } from './category';
import { tactics } from '../tactics';

export const CATEGORIES: readonly Category[] = [
  layout,
  interfaceGuide,
  heroes,
  equipment,
  potionsScrolls,
  wandsRings,
  miscItems,
  monsters,
  bossesCharacters,
  effects,
  badges,
  enchantments,
  levels,
  combat,
  hunger,
  levelling,
  identification,
  tactics,
  example,
];
