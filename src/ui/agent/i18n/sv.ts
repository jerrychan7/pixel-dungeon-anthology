import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Tillfälligt testspel · Sparas inte',
    pause: 'Pausa',
    resume: 'Fortsätt',
  },
} satisfies Translation<typeof en, 'sv'>;
