import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: '临时测试局 · 不存档',
    pause: '暂停',
    resume: '继续',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
