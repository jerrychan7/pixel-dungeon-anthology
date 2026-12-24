// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: '你',
    levelUp: '升级！',
    catchFire: '你着火了！',
    paralysed: '你被麻痹了！',
    poisoned: '你中毒了！',
    ooze: '淤泥在腐蚀你的身体。洗掉它！',
    cantMove: '你不能移动了！',
    weakened: '你感到力量正在被抽走！',
    blinded: '你失明了！',
    furious: '你陷入了狂暴之中！',
    furiousStatus: '狂暴',
    charmed: '你被魅惑了！',
    crippled: '你残废了！',
    bleeding: '你正在流血！',
    spinning: '你感到周围天旋地转！',
    leave: '从没有人愿意这么轻易地离开像素地牢。',
    somethingElse: '这里还有其他东西',
    lockedChest: '箱子锁着而你没有对应的钥匙',
    lockedDoor: '你没有对应的钥匙。',
    noticed: '你注意到了些什么。',
    search: '搜索',
    newLevel: '恭喜升到{level}级！你现在变得更加健康且专注。命中敌人和躲避敌人攻击都变得更加简单。',
    youNowHave: '你得到了{item}。',
  },
  WndResurrect: {
    message: '你死了，但你还有一次机会赢下这座地牢。要抓住这次机会吗？',
    yes: '是的，我要继续战斗！',
    no: '不，我放弃。',
  },
  HeroClass: {
    warrior: '战士',
    warriorPerk1: '战士拥有11点初始力量。',
    warriorPerk2:
      '战士在游戏开始时拥有一把独特的短剑。这把剑可以在以后被“重铸”来升级另一件近战武器。',
    warriorPerk3: '战士不擅长使用投掷武器。',
    warriorPerk4: '战士每次进食都会回复少许生命值。',
    warriorPerk5: '力量药剂在游戏开始就已鉴定。',
    mage: '法师',
    magePerk1: '法师开始时拥有一把独特的魔弹法杖。这把法杖可以在以后被“分解”来升级另一把法杖。',
    magePerk2: '法师的法杖充能速度更快。',
    magePerk3: '食用任何食物时都会使所有背包里的法杖回复1点充能。',
    magePerk4: '法师能将法杖做为近战武器使用。',
    magePerk5: '鉴定卷轴在游戏开始就已鉴定。',
    rogue: '盗贼',
    roguePerk1: '盗贼起始拥有一枚+1的暗影戒指。',
    roguePerk2: '盗贼在装备戒指时能自动鉴定其类型。',
    roguePerk3: '盗贼更适合装备轻甲，在装备轻甲时能增加闪避能力。',
    roguePerk4: '盗贼更擅于发现隐藏门和陷阱。',
    roguePerk5: '盗贼更加耐饿。',
    roguePerk6: '探地卷轴在游戏开始就已鉴定。',
    huntress: '女猎手',
    huntressPerk1: '女猎手起始拥有15点生命值。',
    huntressPerk2: '女猎手开始时拥有一把独特的可升级的回旋镖。',
    huntressPerk3: '女猎手精通远程武器。使用它们时，她可以获得基于额外力量值的伤害加成。',
    huntressPerk4: '女猎手能从露珠回复更多的生命值。',
    huntressPerk5: '女猎手可以察觉到附近躲在障碍物后的敌人。',
  },
  HeroSubClass: {
    gladiator: '角斗士',
    gladiatorDesc: '成功的近战攻击可以令_角斗士_开始连击，连击次数越多造成的伤害越高。',
    berserker: '狂战士',
    berserkerDesc:
      '包围_狂战士_的敌人越多，他的攻击速度就越快。当严重受伤时，_狂战士_会进入狂暴的状态，显著增加伤害输出。',
    warlock: '术士',
    warlockDesc: '_术士_在杀死敌人后会吸取敌人的灵魂，回复血量和饥饿值。',
    battlemage: '战斗法师',
    battlemageDesc:
      '当使用法杖作为近战武器时，_战斗法师_可以造成根据法杖充能数的额外伤害。每次成功的攻击都能使法杖回复1点充能。',
    assassin: '刺客',
    assassinDesc: '进行偷袭时，_刺客_能对敌人造成额外伤害。',
    freerunner: '疾行者',
    freerunnerDesc:
      '当_疾行者_处于不负重和不饥肠辘辘的状态下，能以绝大多数怪物两倍的速度移动，奔跑期间，敌人攻击更难命中。',
    sniper: '狙击手',
    sniperDesc: '_狙击手_能够发现敌人的装甲的薄弱点，使用投掷武器的时候有效地无视敌人护甲。',
    warden: '守望者',
    wardenDesc:
      '跟自然之力强大的联系让_守望者_能从植物中收集露珠和种子，并且在踩踏高草时获得短暂的树肤保护。',
  },
  Backpack: {
    name: '背包',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
