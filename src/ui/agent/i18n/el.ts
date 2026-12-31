import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Προσωρινή δοκιμή · Χωρίς αποθήκευση',
    pause: 'Παύση',
    resume: 'Συνέχεια',
  },
} satisfies Translation<typeof en, 'el'>;
