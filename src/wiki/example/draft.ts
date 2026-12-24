import type { Draft } from '../core/draft-format';

export const draft = {
  lightning: {
    en: 'Lightning jumps from the target to characters next to it.',
    'zh-Hans': '闪电会从目标跳到旁边的角色身上。',
    rules: { files: ['logic/items/wands/WandOfLightning.ts'], digest: '05b25a8ab591' },
  },
  statue: {
    en: 'A statue gets stronger the deeper it is found.',
    'zh-Hans': '雕像出现的层数越深越强。',
    rules: { files: ['logic/actors/mobs/Statue.ts'], digest: 'f483d688f1ba' },
  },
  luck: {
    en: 'A lucky weapon rolls its damage again and keeps the best roll.',
    'zh-Hans': '幸运附魔让武器多掷几次伤害，取最好的一次。',
    rules: { files: ['logic/items/weapon/enchantments/Luck.ts'], digest: '987e23ac3866' },
  },
  extra: { en: 'Extra damage', 'zh-Hans': '额外伤害' },
} satisfies Draft;
