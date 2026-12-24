import { defineCategory } from '../core/category';
import { toHtml } from '../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const equipment = defineCategory({
  name: 'equipment',
  pages: ['weapons', 'armor'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
