// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: '有害藥劑!',
    beneficialTitle: '有益藥劑',
    yes: '是的，我知道我在做什麼',
    no: '不，我改主意了',
    sureDrink: '你確定要飲用這瓶藥劑嗎? 大多數情況下你該把它扔向敵人的。',
    sureThrow: '你確定要投擲它嗎? 大多數情況下把它喝下去會更有用。',
    shatter: '瓶子碎裂開來，{color}色液體無害地濺出了。',
    unknownName: '{color}藥水',
    unknownInfo: '這個瓶子裏裝著不斷旋轉的{color}液體。誰知道飲用或投擲它時會怎麼樣呢？',
    colors: {
      turquoise: '青綠',
      crimson: '猩紅',
      azure: '湛青',
      jade: '翡翠',
      golden: '金黃',
      magenta: '品紅',
      charcoal: '煤黑',
      ivory: '乳白',
      amber: '琥珀',
      bistre: '深褐',
      indigo: '靛藍',
      silver: '白銀',
    },
  },
  PotionOfExperience: {
    name: '經驗藥劑',
    desc: '多場戰鬥積累而來的經驗被濃縮為液態，這種藥劑能夠瞬間提升你的等級。',
  },
  PotionOfFrost: {
    name: '冰霜藥劑',
    desc: '一旦暴露在空氣中，這種化學品會揮發成為一片冰冷的氣霧，使任何接觸它的生物凍結在原地無法行動。',
  },
  PotionOfHealing: {
    name: '治療藥劑',
    desc: '一瓶能讓你瞬間回滿生命值並清除毒素的萬能藥劑。',
    apply: '你的傷口完全愈合了。',
  },
  PotionOfInvisibility: {
    name: '隱形藥劑',
    desc: '飲用這種藥水會使你暫時隱形。隱身時，敵人將無法看見你。攻擊敵人，或在敵人面前使用法杖和卷軸，會讓隱形效果立即消失。',
    apply: '你看到自己的手隱形了!',
  },
  PotionOfLevitation: {
    name: '浮空藥劑',
    desc: '飲用這種奇怪的藥水能讓你漂浮到空中，從而輕易地越過陷阱和裂隙。然而當火焰和氣體充斥在空氣當中時，在空中漂浮並不能避免它們的危險。',
    apply: '你漂浮到了空中!',
  },
  PotionOfLiquidFlame: {
    name: '液火藥劑',
    desc: '這種藥瓶裡裝著一種不穩定的化合物，一旦暴露在空氣中就會猛烈的燃燒起來。',
  },
  PotionOfMight: {
    name: '根骨藥水',
    apply: '新生的力量從你身體中噴湧而出。',
    desc: '這種強力的液體會沖刷你的根骨，永久性增加1點力量值和5點生命上限。',
    status: '+1力量，+5生命上限',
  },
  PotionOfMindVision: {
    name: '靈視藥劑',
    desc: '喝下這東西，你的心智將與大範圍內的生物精神同調，讓你能感受到圍牆背後的生體所在。該藥劑還能夠讓你的可視範圍無視身邊門牆的阻擋。',
    others: '你可以感受到其他生物的存在!',
    alone: '你能判定現在本層內就只有你一個人。',
  },
  PotionOfParalyticGas: {
    name: '麻痹藥劑',
    desc: '暴露於空氣時，這種藥瓶裡的液體會氣化成一片令人失去知覺的黃色雲霧。任何吸入氣霧的生物將會被麻痹，直到雲霧消散後一段時間才能行動。可以把該藥瓶扔到遠處的敵人群中，讓氣體覆蓋影響它們。',
  },
  PotionOfPurity: {
    name: '凈化藥水',
    desc: '這種藥水會迅速中和掉作用區域內的一切有害氣體。飲用它將使你暫時免疫這些氣體。',
    freshness: '你聞到了空氣中不尋常的清新氣息。',
    noSmell: '你什麼也聞不到了！',
  },
  PotionOfStrength: {
    name: '力量藥劑',
    desc: '這種強力的液體會洗刷你的肌肉，永久性增加1點力量值。',
    apply: '新生的力量從你身體中噴湧而出。',
    status: '+1力量',
  },
  PotionOfToxicGas: {
    name: '毒氣藥劑',
    desc: '打開或摔碎這種密封的藥瓶將導致內容物爆發成一團綠色的劇毒煙霧。你應該選擇從遠處將這瓶藥劑扔向敵人，而不是手動開封。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
