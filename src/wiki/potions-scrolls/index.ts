import { defineCategory } from '../core/category';
import { toHtml } from '../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const potionsScrolls = defineCategory({
  name: 'potions-scrolls',
  pages: ['potions', 'scrolls'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
