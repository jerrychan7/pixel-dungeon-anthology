import { defineCategory } from '../core/category';
import { toHtml } from '../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const wandsRings = defineCategory({
  name: 'wands-rings',
  pages: ['wands', 'rings'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
