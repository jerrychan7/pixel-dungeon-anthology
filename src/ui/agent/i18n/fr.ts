import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Test temporaire · Sans sauvegarde',
  },
} satisfies Translation<typeof en, 'fr'>;
