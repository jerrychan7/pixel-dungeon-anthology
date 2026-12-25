import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}” liệt kê những gì luật của trò chơi làm. “{advice}” là gợi ý riêng của Wiki này, rút ra từ các quy tắc đó; mỗi lời khuyên nêu lý do kèm liên kết đến nơi ghi điều đó.',
  rules: 'Quy tắc',
  advice: 'Lời khuyên',
  newcomer: 'Chưa quen màn hình? Hãy đọc {screen} và {controls} trước.',
  spoilerBosses: 'Trang này cho biết mỗi trùm hành động ra sao và cách đánh nó.',
  spoilerRegions: 'Trang này cho biết mối nguy, nhiệm vụ và trùm của từng khu vực.',
  boss: 'Trùm',
  immune: 'Miễn nhiễm',
  resists: 'Kháng',
  effect: {
    Paralysis: 'tê liệt',
    Terror: 'khiếp sợ',
    Sleep: 'hát ru',
    Poison: 'độc',
    Burning: 'lửa',
    ToxicGas: 'khí độc',
  },
} satisfies WikiTranslation<typeof en>;
