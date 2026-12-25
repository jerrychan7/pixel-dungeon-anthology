// 献祭室的标记和奖励以后两句话。draft.ts 已经到了单个文件的行数上限，所以分在这里。

import type { Draft } from '../core/draft-format';

export const altarDraft = {
  altarMark: {
    en: 'Two things place the mark: standing in the fire, and being hit by a marked hero with a melee attack (bare hands too) or a thrown weapon. Wands do not pass it on. See {mark}.',
    'zh-Hans':
      '标记有两种来路：站在火里；被带着标记的英雄用近战（空手也算）或投掷打中。法杖打中不会传。见{mark}。',
    rules: {
      files: ['logic/actors/blobs/SacrificialFire.ts', 'logic/actors/hero/Hero.ts'],
      digest: '17514bee85ca',
    },
  },
  altarAfter: {
    en: 'After the reward the fire goes out and marks nothing new. Marks still running keep working: every marked monster that dies and still gives you experience earns one more {item}. Once you have loaded a save or left the floor and come back, such a scroll lands in the wall at the top left corner of the map and cannot be reached.',
    'zh-Hans':
      '给出奖励后火熄灭，不再添加标记。还没过期的标记照样有效：每个带着标记死掉、还能给你经验的怪物，都会再给一张{item}。读过档或离开本层再回来以后，这样给的卷轴会落在地图左上角的墙里，拿不到。',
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
