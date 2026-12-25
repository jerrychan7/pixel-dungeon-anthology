import { defineCategory } from '../core/category';
import { collectLevels } from './collect';
import { draft } from './draft';
import { Floors } from './Floors';
import { Rooms } from './Rooms';
import { sites } from './sites';
import { storedStatistics } from './statistics';

export const levels = defineCategory({
  name: 'levels',
  pages: ['floors', 'rooms'],
  implemented: true,
  draft,
  sites,
  collect: collectLevels,
  shared: ({ buffSources, assigned }) => {
    const { floors, runs } = storedStatistics();
    // rule 是按规则算出的、这一层分配到它的概率，没有确定规则的不给。
    const found = floors.map((one) => {
      const rule = assigned[`floors.${one.depth}`]?.[one.item];
      return rule === undefined || rule === 0 ? one : { ...one, rule };
    });
    return { found, foundRuns: runs, buffSources };
  },
  render: (page, data) => (page === 'floors' ? Floors({ data }) : Rooms({ data })),
});
