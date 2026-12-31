import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Geçici deneme oyunu · Kaydedilmez',
    pause: 'Duraklat',
    resume: 'Devam et',
  },
} satisfies Translation<typeof en, 'tr'>;
