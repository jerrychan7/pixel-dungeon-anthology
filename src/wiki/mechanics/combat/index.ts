import { defineCategory } from '../../core/category';
import { toHtml } from '../../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const combat = defineCategory({
  name: 'mechanics/combat',
  pages: ['mechanics/combat'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
