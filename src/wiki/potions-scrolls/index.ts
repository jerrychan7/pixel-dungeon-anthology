// 药水和卷轴两页。取数在 collect.ts，页面在 render.ts。

import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { render } from './render';
import { sites } from './sites';

export const potionsScrolls = defineCategory({
  name: 'potions-scrolls',
  pages: ['potions', 'scrolls'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ buffSources }) => ({ buffSources }),
  render: (page, data, ctx) => render(page, data, ctx),
});
