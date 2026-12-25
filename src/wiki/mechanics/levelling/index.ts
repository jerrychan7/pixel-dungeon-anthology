import { defineCategory } from '../../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { LevellingPage } from './render';
import { sites } from './sites';

export const levelling = defineCategory({
  name: 'mechanics/levelling',
  pages: ['mechanics/levelling'],
  implemented: true,
  draft,
  sites,
  collect,
  render: (_page, data) => LevellingPage({ data }),
});
