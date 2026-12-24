import { defineCategory } from '../core/category';
import { toHtml } from '../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const layout = defineCategory({
  name: 'layout',
  pages: [''],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
