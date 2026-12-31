import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: '臨時測試局 · 不存檔',
    pause: '暫停',
    resume: '繼續',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
