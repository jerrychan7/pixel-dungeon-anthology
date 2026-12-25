import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { Heroes } from './render';
import { sites } from './sites';

export const heroes = defineCategory({
  name: 'heroes',
  pages: ['heroes'],
  implemented: true,
  draft,
  sites,
  collect,
  render: (_page, data) => Heroes({ data }),
});
