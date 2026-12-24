import { defineCategory } from '../../core/category';
import { toHtml } from '../../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const levelling = defineCategory({
  name: 'mechanics/levelling',
  pages: ['mechanics/levelling'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
