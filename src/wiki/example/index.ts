// 照着写一个分类用的示例：取数在 collect.ts，页面在 Example.tsx。只在本地预览里生成
// （pnpm run wiki example），不发布。

import { defineCategory } from '../core/category';
import { collect } from './collect';
import { draft } from './draft';
import { Example } from './Example';
import { sites } from './sites';

export const example = defineCategory({
  name: 'example',
  pages: ['example'],
  implemented: true,
  previewOnly: true,
  draft,
  sites,
  collect,
  shared: ({ drops }) => ({ drops }),
  render: (_page, data) => Example({ data }),
});
