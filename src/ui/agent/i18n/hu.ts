import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Ideiglenes próbajáték · Mentés nélkül',
    pause: 'Szünet',
    resume: 'Folytatás',
  },
} satisfies Translation<typeof en, 'hu'>;
