import { defineCategory } from '../core/category';
import { toHtml } from '../core/html';
import { draft } from './draft';
import { sites } from './sites';
import { storedStatistics } from './statistics';

export const levels = defineCategory({
  name: 'levels',
  pages: ['floors', 'rooms'],
  implemented: false,
  draft,
  sites,
  collect: () => ({ statistics: storedStatistics() }),
  shared: ({ statistics }) => ({ found: statistics.floors, foundRuns: statistics.runs }),
  render: () => toHtml(''),
});
