import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Временная пробная игра · Без сохранения',
    pause: 'Пауза',
    resume: 'Продолжить',
  },
} satisfies Translation<typeof en, 'ru'>;
