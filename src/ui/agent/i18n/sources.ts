// 每个英文词条的来历。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Agent.trial': { own: '标明临时测试局不会存档' },
} satisfies JavaSources<typeof en>;
