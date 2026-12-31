// 每个英文词条的来历。新写的。

import type { JavaSources } from '@shared/i18n';
import type { en } from './en';

export const sources = {
  'Agent.trial': { own: '标明临时测试局不会存档' },
  'Agent.pause': { own: '原版没有 AI 操作：暂停 AI 操作的按钮' },
  'Agent.resume': { own: '原版没有 AI 操作：让 AI 继续操作的按钮' },
} satisfies JavaSources<typeof en>;
