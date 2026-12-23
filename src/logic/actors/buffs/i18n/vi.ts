// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'điên cuồng',
  },
  Barkskin: {
    name: 'da vỏ cây',
  },
  Bleeding: {
    name: 'chảy máu',
    death: 'Bạn đã chảy máu đến chết...',
  },
  Blindness: {
    name: 'mù',
  },
  Burning: {
    burnsUp: '{item} đã bốc cháy!',
    death: 'Bạn đã bị cháy cho đến chết...',
    name: 'cháy',
  },
  Charm: {
    name: 'mê hoặc',
  },
  Combo: {
    hit: 'Chuỗi {count} đòn tấn công!',
    name: 'chuỗi tấn công',
  },
  Cripple: {
    name: 'què',
  },
  Frost: {
    name: 'đóng băng',
  },
  Fury: {
    name: 'cuồng nộ',
  },
  GasesImmunity: {
    name: 'Miễn nhiễm khí độc',
  },
  Hunger: {
    hungry: 'Bạn đang đói bụng.',
    starving: 'Bạn đang chết đói!',
    death: 'Bạn đã chết đói...',
    hungryName: 'đói',
    starvingName: 'chết đói',
  },
  Invisibility: {
    name: 'tàng hình',
  },
  Levitation: {
    name: 'lơ lửng',
  },
  Light: {
    name: 'được chiếu sáng',
  },
  MindVision: {
    name: 'tâm nhãn',
  },
  Ooze: {
    killed: '{name} đã giết bạn...',
    name: 'chất nhầy ăn mòn',
  },
  Paralysis: {
    name: 'tê liệt',
  },
  Poison: {
    name: 'trúng độc',
    death: 'Bạn đã chết vì bị ngộ độc...',
  },
  Rage: {
    name: 'Mù vì cuồng nộ',
  },
  Roots: {
    name: 'bám rễ',
  },
  Shadows: {
    name: 'hoà vào bóng tối',
  },
  Slow: {
    name: 'bị làm chậm',
  },
  SnipersMark: {
    name: 'Đã bị ngắm',
  },
  Terror: {
    name: 'khiếp sợ',
  },
  Vertigo: {
    name: 'chóng mặt',
  },
  Weakness: {
    name: 'suy yếu',
  },
} satisfies Translation<typeof en, 'vi'>;
