import { defineCategory } from '../../core/category';
import { toHtml } from '../../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const hunger = defineCategory({
  name: 'mechanics/hunger',
  pages: ['mechanics/hunger'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
