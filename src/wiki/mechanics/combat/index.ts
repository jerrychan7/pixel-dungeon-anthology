import { defineCategory } from '../../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { CombatPage } from './render';
import { sites } from './sites';

export const combat = defineCategory({
  name: 'mechanics/combat',
  pages: ['mechanics/combat'],
  implemented: true,
  draft,
  sites,
  collect,
  render: (_page, data) => CombatPage({ data }),
});
