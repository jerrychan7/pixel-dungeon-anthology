// 毒气陷阱的说明。draft.ts 快到单个文件的行数上限，所以分在这里。

import type { Draft } from '../core/draft-format';

export const trapDraft = {
  'trap.ToxicTrap': {
    en: 'Releases toxic gas that spreads and hurts everyone in it who is not immune, each turn. Damage grows with maximum health and depth. A closed door holds the gas back.',
    'zh-Hans':
      '放出毒气，扩散开来，每回合伤害气体里不免疫的所有角色。生命上限越高、层数越深，伤害越高。关着的门挡住气体。',
    rules: {
      files: [
        'logic/levels/traps/ToxicTrap.ts',
        'logic/actors/blobs/ToxicGas.ts',
        'logic/actors/blobs/Blob.ts',
        'logic/levels/Terrain.ts',
      ],
      digest: 'ab590c724d77',
    },
  },
} satisfies Draft;
