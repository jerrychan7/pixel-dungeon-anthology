import { defineCategory } from '../../core/category';
import { toHtml } from '../../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const identification = defineCategory({
  name: 'mechanics/identification',
  pages: ['mechanics/identification'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
