import { defineCategory } from '../core/category';
import { toHtml } from '../core/html';
import { draft } from './draft';
import { sites } from './sites';

export const bossesCharacters = defineCategory({
  name: 'bosses-characters',
  pages: ['bosses', 'characters'],
  implemented: false,
  draft,
  sites,
  collect: () => null,
  render: () => toHtml(''),
});
