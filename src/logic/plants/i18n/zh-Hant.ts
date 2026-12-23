// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: '將這個{plant}種子扔到你想種植的地方。\n\n{desc}',
    seedOf: '{plant}種子',
  },
  Dreamweed: {
    name: '致幻草',
    desc: '一旦接觸到致幻草，它將隱秘地釋放出一片閃光的混亂氣體雲。',
  },
  Earthroot: {
    name: '地縛根',
    desc: '當碰到地縛種後，它的根系會在你周邊形成某種無法移動的天然護甲。',
  },
  EarthrootArmor: {
    name: '植被護甲',
  },
  Fadeleaf: {
    name: '消逝草',
    desc: '任何觸碰到消逝草的生物都會被傳送到當前層的一個隨機地點。',
  },
  Firebloom: {
    name: '綻焰花',
    desc: '綻焰花被任何物品觸碰到時，都會化為一團火焰。',
  },
  Icecap: {
    name: '霜冰冠',
    desc: '冰冠花在被接觸到時會噴射出一團能夠冰凍周圍任何東西的花粉。',
  },
  Rotberry: {
    name: '腐莓叢',
    desc: '這種漿果攜帶者死亡的甜蜜。',
    roar: '種子發出的悲鳴聲回蕩在地牢中！',
  },
  Sorrowmoss: {
    name: '斷腸苔',
    desc: '斷腸苔並不是一種苔蘚，而是一種有極強毒性，花瓣利如刀片的花。',
  },
  Sungrass: {
    name: '陽春草',
    desc: '陽春草因其汁液緩慢但顯著的療傷效果而家喻戶曉。',
  },
  SungrassHealth: {
    name: '草藥療養',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
