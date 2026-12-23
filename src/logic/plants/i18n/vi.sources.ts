// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Plant.info': ['remixed', 'Plant_Info'],
  'Plant.seedOf': ['shattered', 'plants.plant$seed.seed_of'],
  'Dreamweed.name': ['remixed', 'Dreamweed_Name'],
  'Dreamweed.desc': {
    from: ['remixed', 'Dreamweed_Desc'],
    edits: [
      [
        'Khi chạm vào Dreamweed, nó tiết ra một đám mây khí phát sáng gây nhầm lẫn.',
        'Khi bị chạm vào, Cỏ Mơ tiết ra một đám mây khí lấp lánh gây choáng váng.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Earthroot.name': {
    from: ['shattered', 'plants.earthroot.name'],
    edits: [['rễ đất', 'Rễ đất']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Earthroot.desc': {
    from: ['remixed', 'Earthroot_Desc'],
    edits: [
      [
        'Khi một sinh vật chạm vào Earthroot, rễ của nó tạo ra một loại giáp tự nhiên xung quanh nó.',
        'Khi một sinh vật chạm vào Rễ đất, rễ của nó tạo ra một loại giáp tự nhiên bao quanh sinh vật đó.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'EarthrootArmor.name': ['shattered', 'plants.earthroot$armor.name'],
  'Fadeleaf.name': {
    from: ['shattered', 'plants.fadeleaf.name'],
    edits: [['lá biến mất', 'Lá biến mất']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Fadeleaf.desc': {
    from: ['shattered', 'plants.fadeleaf.desc'],
    edits: [
      [
        'Chạm vào một cây lá biến mất sẽ dịch chuyển bất kì sinh vật nào tới một nơi ngẫu nhiên trên tầng hiện tại.',
        'Chạm vào một cây lá biến mất sẽ dịch chuyển bất kỳ sinh vật nào tới một nơi ngẫu nhiên trên tầng hiện tại.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Firebloom.name': {
    from: ['shattered', 'plants.firebloom.name'],
    edits: [['hoa lửa', 'Hoa lửa']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Firebloom.desc': ['shattered', 'plants.firebloom.desc'],
  'Icecap.name': {
    from: ['shattered', 'plants.icecap.name'],
    edits: [['chỏm băng', 'Chỏm băng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Icecap.desc': {
    from: ['remixed', 'Icecap_Desc'],
    edits: [
      [
        'Khi chạm vào Lédvik, nó tiết ra phấn hoa, đóng băng mọi thứ xung quanh.',
        'Khi bị chạm vào, Chỏm băng phun ra phấn hoa làm đóng băng mọi thứ xung quanh.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Rotberry.name': {
    from: ['shattered', 'plants.rotberry.name'],
    edits: [['quả mọng thối', 'Rotberry']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Rotberry.desc': ['remixed', 'WandMaker_RotberryDesc'],
  'Rotberry.roar': ['remixed', 'WandMaker_RotberryInfo'],
  'Sorrowmoss.name': {
    from: ['shattered', 'plants.sorrowmoss.name'],
    edits: [['rêu đau buồn', 'Rêu đau buồn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sorrowmoss.desc': ['shattered', 'plants.sorrowmoss.desc'],
  'Sungrass.name': {
    from: ['shattered', 'plants.sungrass.name'],
    edits: [['cỏ mặt trời', 'Cỏ mặt trời']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sungrass.desc': ['remixed', 'Sungrass_Desc'],
  'SungrassHealth.name': ['shattered', 'plants.sungrass$health.name'],
} satisfies TranslationSources<typeof en>;
