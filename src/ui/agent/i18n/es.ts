import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Prueba temporal · Sin guardado',
    pause: 'Pausar',
    resume: 'Continuar',
  },
} satisfies Translation<typeof en, 'es'>;
