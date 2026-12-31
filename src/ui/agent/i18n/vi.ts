import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Ván thử tạm thời · Không lưu',
    pause: 'Tạm dừng',
    resume: 'Tiếp tục',
  },
} satisfies Translation<typeof en, 'vi'>;
