// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '你的{item}緊緊的束縛著你，讓你疼痛無比！',
    identify: '你現在已經熟悉了{item}的性質，以致能夠自行鑑定它。這件裝備是{result}。',
    broken: '損壞的{item} :{str}',
    incompatible: '不同種類的魔法互相衝突，消除了護甲上的刻印！',
    enchanted: '它已被附魔。',
    absorb: '\n\n這件{name}對受到的每次攻擊最多抵擋{absorb}點傷害。',
    encumberedWorn: '\n\n因為你的力量不足，所以你的移動速度和防禦能力都下降了。',
    encumberedUnworn: '\n\n因為你的力量不足，穿上這件護甲會降低你的移動速度和防禦能力。',
    typical: '\n\n一般情況下，{name}對受到的每次攻擊最多抵擋{absorb}點傷害，需要{str}點力量。',
    tooHeavy: '也許這件護甲對你來說太重了。',
    wearing: '\n\n你正穿著這件{name}。',
    wearingCursed: '\n\n你正穿著這件{name}，並且因為它被詛咒了，你無力將其脫下。',
    lurking: '\n\n你能感受到 {name} 中潛伏著一股惡意的魔力。',
  },
  ClassArmor: {
    lowHealth: '你的生命值過低！',
    notEquipped: '你需要穿戴這套護甲才能使用它的力量！',
    info: '這東西看起來太棒了！',
  },
  ClothArmor: {
    name: '布甲',
    info: '這件輕便的護甲能提供最基本的防禦。',
  },
  HuntressArmor: {
    noEnemies: '可視範圍中未發現敵人',
    notHuntress: '只有獵人能使用這件護甲！',
    name: '獵人鬥篷',
    info: '身穿這件鬥篷的獵人可以弄出排列成扇形的靈能之刃。每一把靈能之刃都會飛向獵人視野內的一個敵人，造成的傷害取決於她當前裝備的近戰武器。',
  },
  LeatherArmor: {
    name: '皮甲',
    info: '用鞣製的怪物皮製成的護甲。沒有布甲輕，但防禦力較佳。',
  },
  MageArmor: {
    notMage: '只有法師能使用這件護甲！',
    name: '法師長袍',
    info: '穿上這件華麗的長袍，法師能施展熔融之土的法術：視野內的所有敵人都會著火，同時無法移動。',
  },
  MailArmor: {
    name: '鎖子甲',
    info: '由金屬鏈環環相扣製成的護甲，既結實又靈活。',
  },
  PlateArmor: {
    name: '板甲',
    info: '厚重的金屬板拼接成的護甲。重量駭人，但對力量足夠的冒險家來說，其防禦力無與倫比。',
  },
  RogueArmor: {
    fov: '你只能跳到你視野中的一個空位',
    notRogue: '只有盜賊能使用這件護甲！',
    name: '盜賊外套',
    prompt: '選擇你要躍到的位置',
    info: '穿上這件深色衣裝，盜賊能施展名為「煙霧爆彈」的把戲（不過並未使用真正的爆裂物）：讓看得見自己的敵人失明，並跳到一旁。',
  },
  ScaleArmor: {
    name: '鱗甲',
    info: '在厚實的皮背心中縫入金屬鱗片，形成了靈活而高防禦的護甲。',
  },
  WarriorArmor: {
    notWarrior: '只有戰士能使用這件護甲！',
    name: '戰士裝甲',
    prompt: '選擇你要躍到的位置',
    info: '這身護甲看似沉重，卻能讓戰士向指定地點施展英勇跳躍，落地重擊，震昏周圍所有敵人，使其無法行動。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
