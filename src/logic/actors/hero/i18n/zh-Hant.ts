// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: '你',
    levelUp: '升級！',
    catchFire: '你著火了！',
    paralysed: '你被麻痺了！',
    poisoned: '你中毒了！',
    ooze: '腐蝕淤泥正在侵蝕你的身體。快洗掉它！',
    cantMove: '你不能動了！',
    weakened: '你感到力量正在流失！',
    blinded: '你失明了！',
    furious: '你已暴怒不已！',
    furiousStatus: '暴怒',
    charmed: '你被魅惑了！',
    crippled: '你殘廢了！',
    bleeding: '你正在流血！',
    spinning: '你周圍的一切都在旋轉！',
    leave: '像素地牢可不是說走就能走的。',
    somethingElse: '這裡還有其他東西',
    lockedChest: '寶箱上了鎖，而你沒有對應的鑰匙。',
    lockedDoor: '你沒有對應的鑰匙。',
    noticed: '你注意到了些什麼。',
    search: '搜索',
    newLevel: '歡迎來到{level}級！你現在更健康、更專注了，更容易命中敵人，也更容易閃避攻擊。',
    youNowHave: '你得到了{item}。',
  },
  WndResurrect: {
    message: '你死了，但有一次復活、征服這座地牢的機會，你願意接受嗎？',
    yes: '是的，我要繼續戰鬥！',
    no: '不，我放棄。',
  },
  HeroClass: {
    warrior: '戰士',
    warriorPerk1: '戰士起始擁有11點力量。',
    warriorPerk2: '戰士開局持有一把獨特的短劍。這把短劍之後可以「重鑄」，用來升級另一件近戰武器。',
    warriorPerk3: '戰士不擅長於遠程武器。',
    warriorPerk4: '戰士每次進食都會回復少許生命值。',
    warriorPerk5: '力量藥劑在遊戲開始時就已經鑑定好了。',
    mage: '法師',
    magePerk1: '法師開局持有一把獨特的魔彈法杖。這把法杖之後可以「解除附魔」，用來升級另一把法杖。',
    magePerk2: '法師能更快的為他的法杖充能。',
    magePerk3: '法師每次進食都會為他們包裹裡的所有的法杖恢復1點充能。',
    magePerk4: '法師能將法杖作為近戰武器使用。',
    magePerk5: '鑑定卷軸在遊戲開始時就已經鑑定了。',
    rogue: '盜賊',
    roguePerk1: '盜賊起始擁有一枚+1的暗影之戒。',
    roguePerk2: '盜賊在裝備戒指時能自動鑑定其類型。',
    roguePerk3: '盜賊擅長使用輕型護甲，穿著時閃避能力更高。',
    roguePerk4: '盜賊擅長偵測隱藏的門與陷阱。',
    roguePerk5: '盜賊更加耐餓。',
    roguePerk6: '探地卷軸在遊戲開始時就已經鑑定了。',
    huntress: '獵人',
    huntressPerk1: '獵人起始擁有15點生命值。',
    huntressPerk2: '獵人起始擁有一把獨特，可升級的迴力鏢。',
    huntressPerk3: '獵人精通遠程武器。使用它們時，她可以獲得基於額外力量值的傷害加成。',
    huntressPerk4: '獵人能從露珠獲得更多生命值。',
    huntressPerk5: '獵人可以隔著障礙物感應到附近隱匿的怪物。',
  },
  HeroSubClass: {
    gladiator: '角鬥士',
    gladiatorDesc:
      '一次成功的近戰武器攻擊可以讓_角鬥士_找回節奏，開始連擊。接下來每次近戰攻擊命中都會造成更多傷害。',
    berserker: '狂戰士',
    berserkerDesc:
      '包圍_狂戰士_的敵人越多，他的攻擊速度就越快。當_狂戰士_嚴重受傷時，會進入狂暴狀態。此狀態生效時，其傷害將顯著地提高。',
    warlock: '術士',
    warlockDesc: '_術士_殺死敵人後會吞噬其靈魂，治癒傷口並消除飢餓。',
    battlemage: '戰鬥法師',
    battlemageDesc:
      '手持法杖近戰時，_戰鬥法師_會依法杖目前的充能數造成額外傷害。每次命中都會為該法杖恢復1點充能。',
    assassin: '刺客',
    assassinDesc: '_刺客_的奇襲能對敵人造成額外傷害。',
    freerunner: '疾行者',
    freerunnerDesc:
      '當_疾行者_處於不負重和不飢餓的狀態下，能以絕大多數怪物兩倍的速度移動，奔跑期間，敵人攻擊更難命中。',
    sniper: '狙擊手',
    sniperDesc:
      '_狙擊手_見微知著，能夠找出敵人護甲的脆弱點，使用遠程武器攻擊時，能有效地無視敵人護甲打出傷害。',
    warden: '守望者',
    wardenDesc:
      '跟自然之力強大的聯繫讓_守望者_能從植物中收集露珠和種子，並且在踩踏高草時獲得短暫的樹膚護甲。',
  },
  Backpack: {
    name: '背包',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
