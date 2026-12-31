import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Tymczasowa gra testowa · Bez zapisu',
    pause: 'Wstrzymaj',
    resume: 'Wznów',
  },
} satisfies Translation<typeof en, 'pl'>;
