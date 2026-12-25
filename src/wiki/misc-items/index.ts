import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { ItemsPage } from './render';
import { sites } from './sites';

export const miscItems = defineCategory({
  name: 'misc-items',
  pages: ['food', 'other-items'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ buffSources }) => ({ buffSources }),
  render: (page, data) => ItemsPage({ page, data, keys: Object.keys(draft) }),
});
