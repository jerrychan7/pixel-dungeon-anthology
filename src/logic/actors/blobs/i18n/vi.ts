// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Một làn khí gây choáng váng đang cuộn xoáy ở đây.',
  },
  Fire: {
    tileDesc: 'Một ngọn lửa đang bùng cháy ở đây.',
  },
  Foliage: {
    tileDesc: 'Những tia sáng le lói trong bóng tối của khu vườn dưới hầm ngục.',
  },
  ParalyticGas: {
    tileDesc: 'Một làn khí ga gây tê liệt đang tỏa ra nơi đây.',
  },
  SacrificialFire: {
    worthy: '"Vật hiến tế của ngươi thật xứng đáng..." ',
    unworthy: '"Vật hiến tế của ngươi không xứng đáng..." ',
    reward: '"Vật hiến tế của ngươi thật xứng đáng, và ngươi cũng vậy!" ',
    tileDesc:
      'Lửa hiến tế đang cháy ở đây. Mọi sinh vật chạm vào ngọn lửa này đều bị đánh dấu làm vật tế cho các linh hồn của hầm ngục.',
  },
  Marked: {
    name: 'Đã bị đánh dấu hiến tế',
  },
  ToxicGas: {
    tileDesc: 'Một làn khí độc màu lục đang tỏa ra nơi đây.',
    died: 'Bạn đã chết vì khí độc..',
  },
  WaterOfAwareness: {
    procced:
      'Khi nhấp một ngụm, bạn cảm thấy kiến thức tràn vào tâm trí. Giờ bạn biết mọi điều về các vật phẩm đang trang bị. Bạn cũng cảm nhận được mọi vật phẩm trên tầng và biết hết bí mật của nó.',
    tileDesc:
      'Sức mạnh tri thức tỏa ra từ nước giếng này. Hãy nhấp một ngụm để khám phá mọi bí mật của các vật phẩm đang trang bị.',
  },
  WaterOfHealth: {
    procced:
      'Khi bạn nhấp một ngụm, bạn cảm thấy các vết thương của mình được chữa lành hoàn toàn.',
    tileDesc:
      'Sức mạnh sự sống tỏa ra từ nước giếng này. Hãy nhấp một ngụm để chữa lành vết thương và hết đói.',
  },
  WaterOfTransmutation: {
    procced: 'Khi nhấp một ngụm, bạn cảm thấy có gì đó đang thay đổi trong mình.',
    tileDesc:
      'Sức mạnh của sự biến đổi tỏa ra từ nước của giếng này. Hãy ném một vật phẩm vào giếng để biến nó thành thứ khác.',
  },
  Web: {
    tileDesc: 'Mọi thứ ở đây phủ đầy mạng nhện dày.',
  },
} satisfies Translation<typeof en, 'vi'>;
