import { defineCategory } from '../../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { HungerPage } from './render';
import { sites } from './sites';

export const hunger = defineCategory({
  name: 'mechanics/hunger',
  pages: ['mechanics/hunger'],
  implemented: true,
  draft,
  sites,
  collect,
  render: (_page, data) => HungerPage({ data }),
});
