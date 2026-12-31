import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Temporäres Testspiel · Wird nicht gespeichert',
    pause: 'Pausieren',
    resume: 'Fortsetzen',
  },
} satisfies Translation<typeof en, 'de'>;
