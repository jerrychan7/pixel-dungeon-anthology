// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Đã xác nhận huy hiệu: {badge}',
    newSuper: 'Huy hiệu siêu mới: {badge}',
    new: 'Huy hiệu mới: {badge}',
  },
  GameQueries: {
    itemGone: 'Món đồ đã biến mất',
  },
  Journal: {
    wellOfHealth: 'Giếng sinh lực',
    wellOfAwareness: 'Giếng nhận thức',
    wellOfTransmutation: 'Giếng Chuyển Hóa',
    sacrificialFire: 'Phòng hiến tế',
    alchemy: 'Nồi giả kim',
    garden: 'Vườn',
    statue: 'Tượng sống',
    ghost: 'Hồn ma buồn',
    wandmaker: 'Người làm đũa phép già',
    troll: 'Thợ rèn troll',
    imp: 'Tiểu quỷ tham vọng',
  },
  LevelChange: {
    welcome: 'Chào mừng đến tầng {depth} của Pixel Dungeon!',
    welcomeBack: 'Chào mừng trở lại tầng {depth} của Pixel Dungeon!',
    nightMode: 'Hãy cẩn thận, hầm ngục còn nguy hiểm hơn vào ban đêm!',
    chasm: 'Tiếng bước chân của bạn vang vọng khắp hầm ngục.',
    water: 'Bạn nghe thấy tiếng nước vỗ quanh bạn.',
    grass: 'Mùi của thực vật dày đặc trong không khí.',
    secrets: 'Bầu không khí cho thấy tầng này ẩn chứa nhiều bí mật.',
  },
} satisfies Translation<typeof en, 'vi'>;
