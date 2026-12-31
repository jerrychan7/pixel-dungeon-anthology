import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Tijdelijk testspel · Niet opgeslagen',
    pause: 'Pauzeren',
    resume: 'Hervatten',
  },
} satisfies Translation<typeof en, 'nl'>;
