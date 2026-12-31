import type { Translation } from '@shared/i18n';
import type { en } from './en';

export default {
  Agent: {
    trial: '임시 테스트 게임 · 저장 안 함',
    pause: '일시정지',
    resume: '계속',
  },
} satisfies Translation<typeof en, 'ko'>;
