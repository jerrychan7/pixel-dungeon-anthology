import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { render } from './render';
import { sites } from './sites';

export const effects = defineCategory({
  name: 'effects',
  pages: ['effects'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ buffSources }) => ({ buffSources }),
  render: (_page, data, ctx) => render(data, ctx),
});
