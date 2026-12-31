import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: '一時的なテストプレイ（保存なし）',
    pause: '一時停止',
    resume: '再開',
  },
} satisfies Translation<typeof en, 'ja'>;
