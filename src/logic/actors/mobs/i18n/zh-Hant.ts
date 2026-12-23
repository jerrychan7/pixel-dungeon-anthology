// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: '你聽到有什麼東西在遠處死去了',
    description: '真正的說明即將到來！',
  },
  Sleeping: {
    status: '這個{name}正在睡覺',
  },
  Wandering: {
    status: '這個{name}正在遊蕩',
  },
  Hunting: {
    status: '這個{name}正在追獵',
  },
  Fleeing: {
    status: '這個{name}正在逃跑',
  },
  Passive: {
    status: '這個{name}是和平的',
  },
  Acidic: {
    name: '酸液魔蠍',
  },
  Albino: {
    name: '白化老鼠',
  },
  Bandit: {
    name: '瘋狂強盜',
  },
  Bat: {
    name: '吸血蝙蝠',
    defenseVerb: '回避',
    desc: '這些敏捷且堅韌的洞穴穹頂居民能夠通過每次成功的攻擊來恢復自己的生命，從而打敗比它們強大的對手。',
  },
  Brute: {
    name: '豺狼暴徒',
    desc: '暴徒是豺狼人中體型最為巨大，最為強壯，最為堅韌的。當受到嚴重的傷害時，他們會變得狂暴，對他們的敵人造成大量傷害。',
    enraged: '{name}被激怒了！',
    enragedStatus: '激怒',
  },
  Crab: {
    name: '巨型螃蟹',
    defenseVerb: '招架',
    desc: '這些巨型的螃蟹位居下水道食物鏈的頂端。它們行動極其迅速，並且厚重的甲殼能承受沈重的打擊。',
  },
  DM300: {
    name: 'DM-300',
    desc: '數個世紀前矮人們制造了這個機器。但此後，矮人們開始使用魔像、元素生物甚至是惡魔來替換機器，最終導致其文明的衰敗。DM-300及類似的機器通常用於建設和挖掘，在某些情況下，也會用於城防。',
    repairs: 'DM-300修復了自己！',
    missionFailed: '任務失敗，系統關閉。',
  },
  Elemental: {
    name: '烈火元素',
    desc: '這些遊蕩的火元素是在召喚某種更強大存在時的副產品。由於其特性太過混亂，以至於最強大的惡魔學者都無法驅使。',
  },
  Eye: {
    name: '邪惡之眼',
    desc: '這種惡魔的另一個別名為"憎惡之球"，因為它一旦看到敵人就會毫無顧忌地使用它們的死亡凝視，即使這會傷害到它的友軍。',
    deathgaze: '{name}的死亡凝視殺死了你……',
  },
  FetidRat: {
    name: '腐臭老鼠',
    defenseVerb: '回避',
    desc: '這只有袋的老鼠比通常的更大。他身邊圍繞著一圈惡臭雲霧。',
  },
  Gnoll: {
    name: '豺狼偵查兵',
    desc: '豺狼是鬣狗狀的類人生物。它們在下水道和地下城裡遊蕩，不時向上行動試圖向地表發起進攻。豺狼偵查兵是它們種群裡最普通的一員，它們力量不敵暴徒，智力也不及薩滿。',
  },
  Golem: {
    name: '魔像',
    defenseVerb: '格擋',
    desc: '矮人們嘗試將他們關於機械的知識與新發現的元素力量相結合。土之靈作為公認的最容易掌控的元素之靈，被用來當作機械的"靈魂"。即使這樣，儀式中任何細微的失誤都會造成嚴重的爆炸。',
  },
  Goo: {
    name: '黏咕',
    pumping: '黏咕正在不斷地抽動!',
    glurp: '咕……咕……',
  },
  King: {
    name: '矮人國王',
    defenseVerb: '招架',
    cannotKill: '你不可能殺掉我，{hero}…我是…不朽的…',
    arise: '復蘇吧，奴隸們！',
    howDare: '你好大的膽子！',
  },
  Undead: {
    name: '矮人亡靈',
    defenseVerb: '格擋',
    desc: '由矮人國王的意誌喚醒的矮人亡靈，曾經的皇室成員，以長著厚實胡須的骷髏的姿態出現。',
  },
  Mimic: {
    name: '寶箱怪',
  },
  Monk: {
    name: '矮人武僧',
    defenseVerb: '招架',
    desc: '這些武僧都是些狂信徒，他們會傾其所能從一切異族手中保護他們城市的秘密。他們不使用任何盔甲亦或武器，單純依靠徒手格鬥技巧來戰鬥。',
    disarm: '{name}將你手中的{weapon}擊飛了！',
  },
  Piranha: {
    name: '巨型食人魚',
    desc: '這些肉食性魚類不是地下水池中的天然生物。它們被專門培育用來保護被水淹沒的儲藏室。',
  },
  Rat: {
    name: '老鼠',
    desc: '嚙齒小鼠是極具侵略性卻比較弱小的下水道居民，只有在擁有大量數量時才會造成威脅。',
  },
  Scorpio: {
    name: '魔蠍',
    desc: '這些巨大的節肢類惡魔生物會盡可能的避免近距離戰鬥，並且在遠處射出能致殘的鋸齒尖刺。',
  },
  Senior: {
    name: '武僧大師',
  },
  Shaman: {
    name: '豺狼薩滿',
    desc: '只有那些最聰明的豺狼人才能掌握薩滿魔法。豺狼薩滿更喜歡用戰鬥魔法來彌補力量上的不足。任何敢於質疑它們在部落裏地位的人都會被薩滿用法術毫不留情地消滅。',
    lightning: '{name}的閃電殺死了你……',
  },
  Shielded: {
    name: '持盾暴徒',
    defenseVerb: '格擋',
  },
  Skeleton: {
    name: '骷髏',
    defenseVerb: '格擋',
    desc: '骷髏是從那些悲慘的冒險者及地牢原住民屍骨的聚合物產生的，來自下層地牢的邪惡力量將它們從死亡中喚起。在吸收了足夠的傷害之後，它們就會在骨頭的爆炸中消解。',
    explosion: '你被濺射的骨頭刺穿了……',
  },
  Spinner: {
    name: '礦洞蜘蛛',
    desc: '這些有著許多綠色絨毛的洞穴蜘蛛會試著去躲避直接的戰鬥，它們更喜歡在遠處等待其獵物卷入蜘網，在毒素中慢慢死去。',
  },
  Statue: {
    name: '活化石像',
    desc: '你以為這只是地牢裏的另一座醜陋的雕像，但它發出紅光的眼睛讓你放棄了剛才的想法。 盡管雕像本身是用石頭做的，但它手上握著_{weapon}_，看起來像是真的。',
  },
  Succubus: {
    name: '魅魔',
    desc: '魅魔是外表誘人(帶有些哥特風格)的女性惡魔。魅魔可以通過使用魔法魅惑英雄，使英雄在魅惑消退前無法攻擊它。',
  },
  Swarm: {
    name: '飛蠅群',
    defenseVerb: '回避',
    desc: '致命的飛蠅群憤怒地發出嗡嗡聲。每次非魔法攻擊都會把它分割成兩群更小但同樣危險的飛蠅群。',
  },
  Tengu: {
    name: '天狗',
    freeAtLast: '最終還是解脫了……',
    gotcha: '抓到你了，{hero}!',
  },
  Thief: {
    name: '瘋狂小偷',
    stole: '{name}把{item}從你身上偷走了！',
    carries: '\n\n{name}攜帶著_{item}_，明顯是偷來的。',
  },
  Warlock: {
    name: '矮人術士',
    shadowBolt: '{name}的暗影箭殺死了你……',
  },
  Wraith: {
    name: '怨靈',
    defenseVerb: '回避',
    desc: '怨靈是來自於墓穴中渴望復仇的罪人之魂。作為飄渺的非實體很難被正常武器擊中。',
  },
  Yog: {
    name: 'Yog-Dzewa',
    desc: '猶格-德澤瓦是一位上古之神，來源於混沌中的強大存在。一個世紀前，古代矮人們雖然勉強贏得了與惡魔軍團的戰爭，卻無法將古神殺死。作為替代方案，矮人們將它封印在城市下的大堂中，並相信虛弱的它無法再度復蘇。',
    hope: '希望的存在只是幻覺……',
  },
  RottingFist: {
    name: '腐爛之拳',
  },
  BurningFist: {
    name: '燃燒之拳',
  },
  Larva: {
    name: '古神幼蟲',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
