import { defineCategory } from '../core/category';
import { collectLevels } from './collect';
import { draft } from './draft';
import { renderLevels } from './render';
import { sites } from './sites';
import { storedStatistics } from './statistics';

export const levels = defineCategory({
  name: 'levels',
  pages: ['floors', 'rooms'],
  implemented: true,
  draft,
  sites,
  collect: collectLevels,
  shared: ({ buffSources }) => {
    const { floors, runs } = storedStatistics();
    return { found: floors, foundRuns: runs, buffSources };
  },
  render: (page, data, ctx) => renderLevels(page, data, ctx),
});
