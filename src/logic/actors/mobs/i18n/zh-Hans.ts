// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: '你依稀听到有什么东西在远处消亡了。',
    description: '真正的说明即将到来！',
    yell: '{name}：“{line}”',
    exp: '{exp}经验',
  },
  Sleeping: {
    status: '这个{name}正在睡觉',
  },
  Wandering: {
    status: '这个{name}正在游荡',
  },
  Hunting: {
    status: '这个{name}正在追杀',
  },
  Fleeing: {
    status: '这个{name}正在逃跑',
  },
  Passive: {
    status: '这个{name}是平和的',
  },
  Acidic: {
    name: '酸液巨蝎',
  },
  Albino: {
    name: '白化老鼠',
  },
  Bandit: {
    name: '疯狂强盗',
  },
  Bat: {
    name: '吸血蝙蝠',
    defenseVerb: '闪避',
    desc: '这些敏捷且坚韧的洞穴穹顶生物能够通过每一次成功的攻击来恢复自己的生命，从而打败比它们大得多的对手。',
  },
  Brute: {
    name: '豺狼暴徒',
    desc: '暴徒是豺狼人中体型最庞大，力量最强壮且生命力最顽强的精英。严重受伤时，他们会陷入疯狂之中，对敌人造成更高的伤害。',
    enraged: '{name}被激怒了！',
    enragedStatus: '激怒',
  },
  Crab: {
    name: '下水道螃蟹',
    defenseVerb: '招架',
    desc: '这些巨型的螃蟹位居下水道食物链的顶端。它们行动极其迅速，并且厚重的甲壳能承受沉重的打击。',
  },
  CursePersonification: {
    name: '诅咒化身',
    desc: '这只生物很像那个悲伤幽灵，但它周身翻涌着黑暗。它的脸上带着绝望的神情。',
  },
  DM300: {
    name: 'DM-300',
    desc: '数个世纪前矮人们制造了这个机器。但此后，矮人们开始使用魔像、元素生物甚至是恶魔来替换机器，最终导致其文明的衰败。DM-300及类似的机器通常用于建设和挖掘，某些情况下，也可以用于城防。',
    otherName: 'DM-350',
    repairs: 'DM-300修复了它自己！',
    missionFailed: '任务失败。系统关闭。',
    unauthorised: '检测到未经授权的人员。',
  },
  Elemental: {
    name: '火焰元素',
    desc: '这些游荡的火焰元素是在召唤某种更强大存在时产生的副产品。其特性太过紊乱，以至于最强大的恶魔学者都没有办法驱使。',
  },
  Eye: {
    name: '邪眼',
    desc: '这种恶魔还有一个名字叫做“憎恶之球”，因为它在看到敌人时会毫无顾忌地使用它的死亡凝视，而根本不顾及队友的存在。',
    deathgaze: '{name}的死亡凝视杀死了你……',
  },
  FetidRat: {
    name: '腐臭老鼠',
    defenseVerb: '闪避',
    desc: '这只啮齿小鼠比通常的更大。它身边围绕着一圈恶臭云雾。',
  },
  Gnoll: {
    name: '豺狼巡查',
    desc: '豺狼人是鬣狗状的类人生物。它们在下水道和地牢里游荡，不时向上行动试图向地表发起进攻。豺狼巡查是它们种群里最普通的一员，它们既没有暴徒强壮，也赶不上萨满聪明。',
  },
  Golem: {
    name: '魔像',
    defenseVerb: '格挡',
    desc: '矮人们尝试将他们关于机械的知识与新发现的元素力量结合起来。土地之灵作为公认的最容易掌控的元素之灵，被用来当作机械的“灵魂”。尽管如此，仪式中最细微的失误都可能导致失控。',
  },
  Goo: {
    name: '粘咕',
    desc: '人们对粘咕知之甚少。它很可能甚至不是一个生物，而是下水道里的物质聚在一起，有了一点自由意志。',
    spawnName: '粘咕的子嗣',
    pumping: '粘咕正在不断地抽动！',
    glurp: '咕……咕……',
    glurpGlurp: '咕噜咕噜！',
  },
  King: {
    name: '矮人国王',
    defenseVerb: '招架',
    desc: '这位最后的矮人国王以对生死机制的透彻理解而闻名。他说服王国的议会成员参加了一场本应让他们所有人获得永生的仪式。最终成功的仅他一人——以及一支死灵军队。',
    otherName: '亡灵矮人国王',
    cannotKill: '你无法杀死我，{hero}……我是……永恒的……',
    arise: '以我之名，复苏吧！奴隶们！',
    howDare: '你敢！',
  },
  Undead: {
    name: '矮人亡灵',
    defenseVerb: '格挡',
    desc: '由矮人国王的意志唤醒的矮人亡灵，曾经的王国议会成员。除了长着厚实的胡须以外，和正常的骷髅外观上并没有区别。',
  },
  Mimic: {
    name: '宝箱怪',
    desc: '宝箱怪是一种能随意改变外形的生物。在地牢里它们几乎一直以宝箱形态出现，因为它们明白怎么去吸引冒险者。',
  },
  Monk: {
    name: '矮人武僧',
    defenseVerb: '招架',
    desc: '这些僧侣皆是狂热的信徒，倾其所能从一切异族手中保护他们城市的秘密。他们既不披甲亦不执械，仅仅依靠他们的徒手格斗技巧退敌。',
    disarm: '{name}将你手中的{weapon}击飞了！',
  },
  Piranha: {
    name: '巨型食人鱼',
    desc: '这些肉食性鱼类不是地下水池中的天然生物。它们被专门培育用来保护被水淹没的储藏室。',
  },
  Rat: {
    name: '啮齿小鼠',
    desc: '啮齿小鼠是极具侵略性却比较弱小的下水道居民，只有在拥有大量数量时才会造成威胁。',
  },
  Scorpio: {
    name: '巨蝎',
    desc: '这些巨大的节肢类恶魔生物会尽可能避免一切近距离接触，并且会在远处射出能够致残的尖刺。',
  },
  Senior: {
    name: '武僧大师',
  },
  Shaman: {
    name: '豺狼萨满',
    desc: '那些最具有智慧的豺狼可以掌握萨满魔法，豺狼萨满由于缺少力量所以更喜欢使用战斗法术。任何敢于质疑它们在部落里地位的人都会被萨满用法术毫不留情地消灭。',
    lightning: '{name}的电弧击杀了你……',
  },
  Shielded: {
    name: '持盾豺狼',
    defenseVerb: '格挡',
  },
  Skeleton: {
    name: '骷髅',
    defenseVerb: '格挡',
    desc: '骷髅是从那些悲惨的冒险者及地牢原住民尸骨的聚合物产生的，来自下层地牢的邪恶力量将它们从死亡中唤起。在吸收了足够的伤害之后，它们就会在骨头的爆炸中消解。',
    explosion: '你死于迸溅的碎骨……',
  },
  Spinner: {
    name: '矿洞蜘蛛',
    desc: '绿色而多毛的洞穴蜘蛛们会试着去躲避直接的战斗，它们更喜欢在远处等待其猎物卷入蜘网，在毒素中慢慢死去。',
  },
  Statue: {
    name: '活化石像',
    desc: '你以为这只是地牢里另一座丑陋的雕像，但它发出红光的眼睛让你放弃了刚才的想法。尽管雕像本身是用石头做的，但它手上握着_{weapon}_，看起来像是真的。',
  },
  Succubus: {
    name: '魅魔',
    desc: '魅魔是外表诱人（稍有某种哥特风格）的女性恶魔。通过使用魔法，魅魔可以魅惑英雄，使英雄在魅惑消退前无法攻击它。',
  },
  Swarm: {
    name: '蝇群',
    defenseVerb: '闪避',
    desc: '致命的飞蝇群愤怒地发出嗡嗡声。每次非魔法攻击都会把它分割成两群更小但同样危险的飞蝇群。',
  },
  Tengu: {
    name: '天狗',
    desc: '天狗是远古时期的暗杀组成员。这些刺客以十分善于使用手里剑和陷阱著称。',
    otherName: '天狗的残影',
    freeAtLast: '终于……解脱了……',
    gotcha: '抓到你了，{hero}！',
  },
  Thief: {
    name: '疯狂小偷',
    desc: '地牢的深处总是各式罪犯的藏身之地。不是所有人都能在漫长的岁月中保持清醒的神智，在很久以前，这些疯狂的小偷和强盗就已经忘记了自己是谁，为什么要偷东西。',
    stole: '{name}从你那里偷走了{item}！',
    carries: '\n\n{name}正在携带着一个_{item}_，显然是偷来的。',
  },
  Warlock: {
    name: '矮人术士',
    desc: '当矮人的兴趣从工程建设转向奥秘学术时，术士们开始在城市中掌权。它们从元素魔法起步，但很快就开始研究恶魔学和死灵术。',
    shadowBolt: '{name}的暗影箭杀死了你……',
  },
  Wraith: {
    name: '怨灵',
    defenseVerb: '闪避',
    desc: '怨灵是来自于墓穴中渴望复仇的罪人之魂。作为飘渺的非实体很难被正常武器击中。',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'Yog-Dzewa的回响',
    desc: 'Yog-Dzewa是一位上古之神，来自混沌的强大存在。一个世纪前，古代矮人在与恶魔军队的战争中惨胜，却无法将古神杀死。于是他们把它封印在城市下的大堂里，认为过于虚弱的它永远都不会复苏。',
    hope: '希望的存在只是一种幻觉……',
  },
  RottingFist: {
    name: '腐烂之拳',
  },
  BurningFist: {
    name: '燃烧之拳',
  },
  Larva: {
    name: '古神幼虫',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
