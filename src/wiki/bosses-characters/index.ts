import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { render } from './render';
import { sites } from './sites';

export const bossesCharacters = defineCategory({
  name: 'bosses-characters',
  pages: ['bosses', 'characters'],
  implemented: true,
  spoilers: { bosses: 'spoiler' },
  draft,
  sites,
  collect,
  shared: ({ drops, buffSources }) => ({ drops, buffSources }),
  render,
});
