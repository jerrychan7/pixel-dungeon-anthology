// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify:
      '당신은 이제 {item}에 충분히 익숙해졌기 때문에 그 정체를 감정하게 되었습니다. 이것은 {result} 입니다.',
    incompatible: '서로 다른 마법의 상호 작용으로 인하여 이 무기에 깃든 마법이 사라졌습니다!',
    broken: '망가진 {item} :{str}',
  },
} satisfies Translation<typeof en, 'ko'>;
