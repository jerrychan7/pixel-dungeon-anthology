import { defineCategory } from '../core/category';
import { draft } from './draft';
import { collect, render } from './home';
import { sites } from './sites';

export const layout = defineCategory({
  name: 'layout',
  pages: [''],
  implemented: true,
  draft,
  sites,
  collect,
  render: (_page, data, ctx) => render(data, ctx),
});
