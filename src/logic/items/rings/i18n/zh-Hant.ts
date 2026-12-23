// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: '你現在對於你的{item}已經足夠熟悉到可以鑑定它。它是{result}',
    unequipTitle: '取下一枚戒指',
    unequipMessage: '你一次只能戴兩枚戒指。請取下一枚已裝備的戒指。',
    known: '這是個{item}。',
    tightens: '您的{item}緊緊箍著您的手指，使您疼痛無比！',
    broken: '損壞的{item}',
    unknownName: '{gem}戒指',
    unknownInfo: '這金屬環裝飾著一塊巨大的{gem}寶石，在黑暗中熠熠生輝。誰知道佩戴時有什麼作用？',
    onFinger: '{desc}\n\n{name}正戴在你的手指上。',
    onFingerCursed: '{desc}\n\n{name}正戴在你的手指上，同時因為它被詛咒了，你無力將其摘下。',
    lurking: '{desc}\n\n你可以感受到有一股邪惡的魔力潛伏在{name}裡',
    gems: {
      diamond: '鑽石',
      opal: '蛋白石',
      garnet: '石榴石',
      ruby: '紅寶石',
      amethyst: '紫水晶',
      topaz: '黃晶玉',
      onyx: '黑曜石',
      tourmaline: '電氣石',
      emerald: '綠寶石',
      sapphire: '藍寶石',
      quartz: '石英',
      agate: '瑪瑙',
    },
  },
  RingOfAccuracy: {
    name: '精準之戒',
    info: '這枚戒指會增加您擊中敵人的機會。',
  },
  RingOfDetection: {
    name: '探查之戒',
    info: '戴上這枚戒指，佩戴者就可更容易發現隱藏陷阱和密室之門無需花費額外時間進行搜索。當探查之戒降級會使您的感覺變鈍，即使主動搜索秘密也很難發現它們。',
  },
  RingOfElements: {
    name: '元素之戒',
    info: '這枚戒指能夠提供對不同元素的抗性，例如火、電、毒氣等。同時它也能減少負面狀態的持續時間。',
  },
  RingOfEvasion: {
    name: '閃避之戒',
    info: '這枚戒指增加了閃避敵人攻擊的機會。',
  },
  RingOfHaggler: {
    name: '哈格勒之戒',
    info: '事實上這枚戒指不提供任何魔法效果，但它是盜賊工會成員的證明。通常店主們十分樂意為臨時的保護提供折扣。升級這枚戒指並不會帶來額外加成。',
  },
  RingOfHaste: {
    name: '疾速之戒',
    info: '這枚戒指能夠加快佩戴者的時間流速，使他們的任何行動都更快一些。',
  },
  RingOfHerbalism: {
    name: '藥草之戒',
    info: '這枚戒指增加了您從踐踏過的高草叢中收集露水和種子的機會。',
  },
  RingOfMending: {
    name: '愈合之戒',
    info: '這枚戒指增強了人體的再生特性，使人們能夠以更快的速度恢復失去的生命。退化的戒指會減少甚至停止一個人的自然再生。',
  },
  RingOfPower: {
    name: '威能之戒',
    info: '處在這枚戒指的能量力場下，你的法杖將會變得更有威力。與之相反，負向等級的威能之戒將會使你的法杖威力更弱。',
  },
  RingOfSatiety: {
    name: '飽足之戒',
    info: '佩戴這枚戒指能使你更耐餓。負向等級的飽足之戒會造成相反的效果。',
  },
  RingOfShadows: {
    name: '暗影之戒',
    info: '如果您戴上這枚戒指，敵人將更難注意到您。退化的暗影之戒會警告那些沒有意識到您存在的敵人。',
  },
  RingOfThorns: {
    name: '荊棘之戒',
    info: '雖然這枚戒指並沒有真正的荊棘，但當敵人攻擊你時，他們所造成傷害的一小部分會反饋回他們身上。升級這枚戒指不會給予任何額外加成。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
