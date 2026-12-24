// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'Điên cuồng',
  },
  Barkskin: {
    name: 'Da vỏ cây',
  },
  Bleeding: {
    name: 'Chảy máu',
    death: 'Bạn đã chảy máu đến chết...',
  },
  Blindness: {
    name: 'Mù',
  },
  Burning: {
    burnsUp: '{item} đã bốc cháy!',
    death: 'Bạn đã bị cháy cho đến chết...',
    name: 'Cháy',
  },
  Charm: {
    name: 'Mê hoặc',
  },
  Combo: {
    hit: 'Chuỗi {count} đòn tấn công!',
    name: 'Chuỗi tấn công',
  },
  Cripple: {
    name: 'Què',
  },
  Disguise: {
    warrior: 'Cải trang thành chiến binh',
    mage: 'Cải trang thành pháp sư',
    rogue: 'Cải trang thành kẻ cướp',
    huntress: 'Cải trang thành nữ thợ săn',
  },
  Frost: {
    name: 'Đóng băng',
  },
  Fury: {
    name: 'Cuồng nộ',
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
    name: 'Tàng hình',
  },
  Levitation: {
    name: 'Lơ lửng',
  },
  Light: {
    name: 'Được chiếu sáng',
  },
  MindVision: {
    name: 'Tâm nhãn',
  },
  Ooze: {
    killed: '{name} đã giết bạn...',
    name: 'Chất nhầy ăn mòn',
  },
  Paralysis: {
    name: 'Tê liệt',
  },
  Poison: {
    name: 'Trúng độc',
    death: 'Bạn đã chết vì bị ngộ độc...',
  },
  Rage: {
    name: 'Mù vì cuồng nộ',
  },
  Roots: {
    name: 'Bám rễ',
  },
  Shadows: {
    name: 'Hòa vào bóng tối',
  },
  Slow: {
    name: 'Bị làm chậm',
  },
  SnipersMark: {
    name: 'Đã bị ngắm',
  },
  Terror: {
    name: 'Khiếp sợ',
  },
  Vertigo: {
    name: 'Chóng mặt',
  },
  Weakness: {
    name: 'Suy yếu',
  },
} satisfies Translation<typeof en, 'vi'>;
