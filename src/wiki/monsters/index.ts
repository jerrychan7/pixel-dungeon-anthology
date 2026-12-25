import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { Monsters } from './Monsters';
import { sites } from './sites';

export const monsters = defineCategory({
  name: 'monsters',
  pages: ['monsters'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ drops, buffSources }) => ({ drops, buffSources }),
  render: (_page, data) => Monsters({ data }),
});
