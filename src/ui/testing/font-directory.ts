// 文字检查用的 ttf 放在哪里。单独一个文件：测试页面只要这个路径，不能把生成字体的脚本带进去。新写的。

import { join } from 'node:path';

export const FONT_DIRECTORY = join(
  import.meta.dirname,
  '../../../node_modules/.cache/ui-test-fonts',
);
