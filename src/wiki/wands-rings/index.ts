import { defineCategory } from '../core/category';
import { collectRings } from './collect-rings';
import { collectWands } from './collect-wands';
import { draft } from './draft';
import { render } from './render';
import { buffSources } from './sources';
import { sites } from './sites';

export const wandsRings = defineCategory({
  name: 'wands-rings',
  pages: ['wands', 'rings'],
  implemented: true,
  draft,
  sites,
  collect: () => ({ wands: collectWands(), rings: collectRings() }),
  shared: ({ wands }) => ({ buffSources: buffSources(wands) }),
  render: (page, data, ctx) => render(page, data, ctx),
});
