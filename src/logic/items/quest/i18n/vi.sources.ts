// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': ['shattered', 'items.quest.corpsedust.name'],
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      [
        'Quả bóng bụi xác chết không khác gì quả bóng bụi thường về bề ngoài. Tuy nhiên, bằng cách nào đó bạn biết rằng tốt nhất nên loại bỏ nó càng sớm càng tốt.',
        'Cục bụi xác chết bề ngoài không khác gì một cục bụi thường. Thế nhưng không hiểu sao bạn biết rằng nên vứt nó đi càng sớm càng tốt.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'DarkGold.name': ['shattered', 'items.quest.darkgold.name'],
  'DarkGold.info': ['shattered', 'items.quest.darkgold.desc'],
  'DriedRose.name': ['shattered', 'items.artifacts.driedrose.name'],
  'DriedRose.info': { own: '自译，未经母语者审校' },
  'DwarfToken.name': ['shattered', 'items.quest.dwarftoken.name'],
  'DwarfToken.info': {
    from: ['shattered', 'items.quest.dwarftoken.desc_old'],
    edits: [
      [
        'Nhiều người lùn và một số những tạo vật to lớn của họ mang theo những mảnh kim loại nhỏ bí ẩn này. Có lẽ chúng là đồ trang sức hoặc có lẽ là một dạng thẻ định danh. Người lùn thật là những kẻ kì lạ.',
        'Nhiều người lùn và một số những tạo vật to lớn của họ mang theo những mảnh kim loại nhỏ bí ẩn này. Có lẽ chúng là đồ trang sức hoặc có lẽ là một dạng thẻ định danh. Người lùn thật là những kẻ kỳ lạ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': ['shattered', 'items.food.frozencarpaccio.invis'],
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': ['remixed', 'Pickaxe_NoVein'],
  'Pickaxe.name': ['shattered', 'items.quest.pickaxe.name'],
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': ['remixed', 'RatSkull_Name'],
  'RatSkull.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
