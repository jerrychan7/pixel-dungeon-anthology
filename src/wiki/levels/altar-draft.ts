// 献祭室的标记和奖励以后两句话。draft.ts 已经到了单个文件的行数上限，所以分在这里。

import type { Draft } from '../core/draft-format';

export const altarDraft = {
  altarMark: {
    en: 'You get the mark by standing in the fire, and a marked hero passes it to whatever they hit with a melee attack (bare hands too) or a thrown weapon, but not by zapping a wand. See {mark}.',
    'zh-Hans':
      '站在火里会带上标记。带着标记的英雄用近战（空手也算）或投掷打中谁，也会把标记传给谁。施放法杖不会传。见{mark}。',
    rules: {
      files: ['logic/actors/blobs/SacrificialFire.ts', 'logic/actors/hero/Hero.ts'],
      digest: '17514bee85ca',
    },
  },
  altarAfter: {
    en: 'After the reward the fire goes out and marks nothing new. Marks still running keep working: every marked monster that dies and still gives you experience earns one more {item}. If you load a save or leave the floor after the reward, a later scroll no longer lands here, and usually cannot be reached.',
    'zh-Hans':
      '给出奖励后火熄灭，不再添加标记。还没过期的标记照样有效：每个带着标记死掉、还能给你经验的怪物，都会再给一张{item}。给出奖励后如果读过档或离开过本层，再给的卷轴就不会落在这里，通常拿不到。',
    rules: {
      files: [
        'logic/actors/blobs/SacrificialFire.ts',
        'logic/actors/blobs/Blob.ts',
        'logic/levels/Level.ts',
      ],
      digest: 'eabf69fb61e7',
    },
  },
} satisfies Draft;
