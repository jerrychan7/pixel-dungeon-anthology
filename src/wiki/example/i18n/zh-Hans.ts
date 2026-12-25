import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  lightning: '闪电会从目标跳到旁边的角色身上。',
  statue: '雕像出现的层数越深越强。',
  luck: '幸运附魔让武器多掷几次伤害，取最好的一次。',
  extra: '额外伤害',
} satisfies WikiTranslation<typeof en>;
