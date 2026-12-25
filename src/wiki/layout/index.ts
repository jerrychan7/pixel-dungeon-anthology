import { defineCategory } from '../core/category';
import { draft } from './draft';
import { collect, Home } from './Home';
import { sites } from './sites';

export const layout = defineCategory({
  name: 'layout',
  pages: [''],
  implemented: true,
  draft,
  sites,
  collect,
  shared: (pageIcons) => ({ pageIcons }),
  render: () => Home(),
});
