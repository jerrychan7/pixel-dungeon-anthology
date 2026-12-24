import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { render } from './render';
import { sites } from './sites';

export const miscItems = defineCategory({
  name: 'misc-items',
  pages: ['food', 'other-items'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ buffSources }) => ({ buffSources }),
  render: (page, data, ctx) => render(page, data, ctx, Object.keys(draft)),
});
