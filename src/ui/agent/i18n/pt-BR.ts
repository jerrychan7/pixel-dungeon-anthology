import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: 'Teste temporário · Sem salvamento',
    pause: 'Pausar',
    resume: 'Continuar',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
