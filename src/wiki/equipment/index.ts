import { defineCategory } from '../core/category';
import { Armor } from './Armor';
import { collect } from './collect';
import { draft } from './draft';
import { sites } from './sites';
import { Weapons } from './Weapons';

export const equipment = defineCategory({
  name: 'equipment',
  pages: ['weapons', 'armor'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ buffSources }) => ({ buffSources }),
  render: (page, data) => (page === 'weapons' ? Weapons({ data }) : Armor({ data })),
});
