import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'جولة تجريبية مؤقتة · بلا حفظ',
    pause: 'إيقاف مؤقت',
    resume: 'متابعة',
  },
} satisfies Translation<typeof en, 'ar'>;
