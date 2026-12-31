import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'משחק ניסיון זמני · ללא שמירה',
    pause: 'השהיה',
    resume: 'המשך',
  },
} satisfies Translation<typeof en, 'he'>;
