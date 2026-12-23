// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '這把{name}是一把 {tier} 階近戰武器。',
      upgraded: '這把{name}是一把升級過的 {tier} 階近戰武器。',
      degraded: '這把{name}是一把負等級的 {tier} 階近戰武器。',
      broken: '這把{name}是一把損壞的 {tier} 階近戰武器。',
    },
    damage: '它的平均傷害是{damage}點。',
    typicalDamage:
      '一般情況下這把武器每次攻擊能造成平均{damage}點的傷害，並需要 {str} 點力量才能正常使用。',
    tooHeavy: '也許這把武器對你來說太重了。',
    balance: {
      fast: '這是一把比較快速的武器。',
      slow: '這是一把比較緩慢的武器。',
      accurate: '這是一把比較精準的武器。',
      inaccurate: '這是一把不太精準的武器。',
      fastAccurate: '這是一把比較快速並且精準的武器。',
      fastInaccurate: '這是一把比較快速但是不太精準的武器。',
      slowAccurate: '這是一把比較緩慢但是精準的武器。',
      slowInaccurate: '這是一把比較緩慢並且不太精準的武器。',
    },
    balancedSpeed: '經打磨後，它更輕巧了。',
    balancedAccuracy: '經打磨後，它變得更精準了。',
    enchanted: '它已被附魔。',
    encumbered: '\n\n因為你的力量不足，你在使用這把{name}攻擊時，精準度和攻速因而下降。',
    strong: '\n\n因為你的力量已遠遠高過武器所需，你在使用這把{name}攻擊時傷害會增加。',
    held: '\n\n你正握著這把{name}。',
    heldCursed: '\n\n你正握著這把{name}，並且因為它被詛咒了，你無法將其放下。',
    lurking: '\n\n你能感受到{name}中潛伏著一股惡意的魔力。',
  },
  BattleAxe: {
    name: '戰斧',
    info: '這把戰斧有著巨大的鋼製斧頭，能為每次揮擊增添相當的重量。',
  },
  Dagger: {
    name: '匕首',
    info: '一把木柄嚴重磨損的普通鐵匕首。',
  },
  Glaive: {
    name: '長柄刀',
    info: '一把在末端嵌有劍刃的長柄武器。',
  },
  Knuckles: {
    name: '指虎',
    info: '一塊專門切合指節輪廓的鐵片。',
  },
  Longsword: {
    name: '長劍',
    info: '這把巨大的長刃將自身重量灌注於每一次揮砍，造成沉重傷害。',
  },
  Mace: {
    name: '硬頭錘',
    info: '這件武器的鐵製頭部能造成可觀的傷害。',
  },
  Quarterstaff: {
    name: '鐵頭棍',
    info: '以鐵包覆兩端的硬木棍。',
  },
  ShortSword: {
    selectWeapon: '選擇你要升級的武器',
    reforged: '你將你的短劍重鑄以升級你的{item}',
    notBoomerang: '你不能用這種方式升級迴力鏢',
    name: '短劍',
    info: '它確實十分短，只比匕首長幾英寸。',
  },
  Spear: {
    name: '長矛',
    info: '這是一根裝著鋒銳鐵刺的細長木杆。',
  },
  Sword: {
    name: '單手劍',
    info: '鋒利如剃刀的鋼刃閃著令人安心的光芒。',
  },
  WarHammer: {
    name: '戰錘',
    info: '很少有生物能承受這座鉛與鋼的巨塊的粉碎一擊，但只有最強壯的冒險家才能有效運用它。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
