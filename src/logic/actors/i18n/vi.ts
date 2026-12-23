// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Char: {
    name: 'quái vật',
    youMissed: '{enemy} {verb} đòn tấn công của bạn',
    smbMissed: '{enemy} {verb} đòn tấn công của {attacker}',
    outOfParalysis: 'Cơn đau khiến {name} thoát khỏi tê liệt',
    hit: '{attacker} đánh trúng {defender}',
    kill: '{name} đã giết bạn...',
    defeat: '{attacker} đã hạ {defender}',
    dodged: 'né',
    poisoned: 'trúng độc',
    amok: 'điên cuồng',
    slowed: 'bị làm chậm',
    mind: 'tâm trí',
    vision: 'tầm nhìn',
    paralysed: 'tê liệt',
    frightened: 'hoảng sợ',
    rooted: 'bám rễ',
    crippled: 'què',
    bleeding: 'chảy máu',
    dizzy: 'choáng váng',
    invisible: 'tàng hình',
  },
} satisfies Translation<typeof en, 'vi'>;
