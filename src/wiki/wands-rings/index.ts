import { defineCategory } from '../core/category';
import { collectRings } from './collect-rings';
import { collectWands } from './collect-wands';
import { draft } from './draft';
import { Rings } from './Rings';
import { buffSources } from './sources';
import { sites } from './sites';
import { Wands } from './Wands';

export const wandsRings = defineCategory({
  name: 'wands-rings',
  pages: ['wands', 'rings'],
  implemented: true,
  draft,
  sites,
  collect: () => ({ wands: collectWands(), rings: collectRings() }),
  shared: ({ wands }) => ({ buffSources: buffSources(wands) }),
  render: (page, data) => (page === 'wands' ? Wands({ data }) : Rings({ data })),
});
