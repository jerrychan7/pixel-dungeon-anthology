import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { TacticsPage } from './render';
import { sites } from './sites';

export const tactics = defineCategory({
  name: 'tactics',
  pages: ['tactics/start', 'tactics/regions', 'tactics/bosses', 'tactics/classes'],
  implemented: true,
  spoilers: { 'tactics/bosses': 'spoilerBosses', 'tactics/regions': 'spoilerRegions' },
  draft,
  sites,
  collect,
  render: (page, data) => TacticsPage({ page, data }),
});
