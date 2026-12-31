import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Prova temporanea · Nessun salvataggio',
    pause: 'Pausa',
    resume: 'Riprendi',
  },
} satisfies Translation<typeof en, 'it'>;
