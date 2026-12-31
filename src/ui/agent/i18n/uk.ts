import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Тимчасова тестова гра · Без збереження',
    pause: 'Пауза',
    resume: 'Продовжити',
  },
} satisfies Translation<typeof en, 'uk'>;
