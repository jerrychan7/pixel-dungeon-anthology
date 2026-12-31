import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Permainan ujian sementara · Tidak disimpan',
    pause: 'Jeda',
    resume: 'Sambung',
  },
} satisfies Translation<typeof en, 'ms'>;
