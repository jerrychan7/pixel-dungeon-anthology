// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: '将这个种子扔到你想种植{plant}的地方。\n\n{desc}',
    seedOf: '{plant}之种',
  },
  Dreamweed: {
    name: '致幻草',
    desc: '一旦接触到致幻草，它将隐秘地释放出一片闪光的混乱气体云。',
  },
  Earthroot: {
    name: '地缚根',
    desc: '当碰到地缚根后，它的根系会在你周边形成某种无法移动的天然护甲。',
  },
  EarthrootArmor: {
    name: '植被护甲',
  },
  Fadeleaf: {
    name: '消逝草',
    desc: '任何触碰到消逝草的生物都会被传送到当前层的一个随机地点。',
  },
  Firebloom: {
    name: '烈焰花',
    desc: '烈焰花被任何物品触碰到时，都会化为一团火焰。',
  },
  Icecap: {
    name: '冰冠花',
    desc: '冰冠花在被接触到时会喷射出一团能够冰冻周围任何东西的花粉。',
  },
  Rotberry: {
    name: '腐莓',
    desc: '这种莓品尝起来就像甜蜜的死亡。',
    roar: '种子产生的尖锐的叫声在地牢里回荡！',
  },
  Sorrowmoss: {
    name: '断肠苔',
    desc: '断肠苔（实为花卉而非苔藓）是一种花瓣利如刀片，表面覆有致命毒液的植物。',
  },
  Sungrass: {
    name: '阳春草',
    desc: '阳春草因其汁液缓慢但显著的疗伤效果而家喻户晓。',
  },
  SungrassHealth: {
    name: '草药疗养',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
