import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Dočasná zkušební hra · Bez ukládání',
    pause: 'Pozastavit',
    resume: 'Pokračovat',
  },
} satisfies Translation<typeof en, 'cs'>;
