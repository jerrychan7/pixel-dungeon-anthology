import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: '一時的なテストプレイ（保存なし）',
  },
} satisfies Translation<typeof en, 'ja'>;
