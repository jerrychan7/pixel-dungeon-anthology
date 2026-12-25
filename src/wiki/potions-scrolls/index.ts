// 药水和卷轴两页。取数在 collect.ts，页面在 PotionsPage.tsx 和 ScrollsPage.tsx，两页共用的几块在 Sources.tsx。

import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { PotionsPage } from './PotionsPage';
import { ScrollsPage } from './ScrollsPage';
import { sites } from './sites';

export const potionsScrolls = defineCategory({
  name: 'potions-scrolls',
  pages: ['potions', 'scrolls'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ buffSources }) => ({ buffSources }),
  render: (page, data) => (page === 'potions' ? PotionsPage({ data }) : ScrollsPage({ data })),
});
