// 武器附魔和护甲刻印。取数在 collect.ts，页面在 render.ts。

import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { render } from './render';
import { sites } from './sites';

export const enchantments = defineCategory({
  name: 'enchantments',
  pages: ['enchantments'],
  implemented: true,
  draft,
  sites,
  collect,
  shared: ({ buffSources }) => ({ buffSources }),
  render: (_page, data, ctx) => render(data, ctx),
});
