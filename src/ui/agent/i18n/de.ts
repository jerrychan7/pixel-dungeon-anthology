import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Temporäres Testspiel · Wird nicht gespeichert',
  },
} satisfies Translation<typeof en, 'de'>;
