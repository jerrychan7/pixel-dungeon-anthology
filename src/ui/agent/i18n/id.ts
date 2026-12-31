import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Game uji coba sementara · Tidak disimpan',
    pause: 'Jeda',
    resume: 'Lanjutkan',
  },
} satisfies Translation<typeof en, 'id'>;
