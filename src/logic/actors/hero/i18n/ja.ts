// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'あなた',
    levelUp: 'レベルアップ！',
    catchFire: '発火した!',
    paralysed: '麻痺した！',
    poisoned: '毒を受けた！',
    ooze: '苛性粘液が体を蝕んでいる。早く洗い流せ！',
    cantMove: '動けない！',
    weakened: '体が弱まってきた!',
    blinded: '盲目になっている！',
    furious: '激怒した！',
    furiousStatus: '激怒',
    charmed: '魅了された！',
    crippled: '大怪我をした！',
    bleeding: '流血している！',
    spinning: 'すべてはあなたの周りを回っている！',
    leave: 'Pixel Dungeonからは、そう簡単には出られない。',
    somethingElse: 'ここには何かがある',
    lockedChest: '箱には鍵がかかっているが、合う鍵を持っていない。',
    lockedDoor: '開けられそうな鍵は持っていない。',
    noticed: '何かに気がついた。',
    search: '探す',
    newLevel:
      'レベル{level}へようこそ！より健康になり、集中力も増した。敵に攻撃を当てやすく、敵の攻撃を回避しやすくなった。',
    youNowHave: '{item}を手に入れた。',
  },
  WndResurrect: {
    message: 'あなたは死んだが、ダンジョン攻略の別の機会を与えられた。受け入れるか？',
    yes: 'もちろんだ、私は戦う！',
    no: 'もう無理だ、諦める',
  },
  HeroClass: {
    warrior: '戦士',
    warriorPerk1: '戦士はスタート時に11ポイントの力がある。',
    warriorPerk2:
      '戦士は、後で「鍛え直す」ことで、別の近接武器をアップグレードできるユニークなショートソードを持ってスタートする。',
    warriorPerk3: '戦士は遠隔武器の扱いが苦手だ。',
    warriorPerk4: 'どんな食べ物でも、食べればいくらかの体力を回復することができる。',
    warriorPerk5: '筋力のポーションは最初から識別されている。',
    mage: '魔術師',
    magePerk1:
      '魔術師は固有の魔力の矢の杖を持って開始する。この杖は後で「エンチャント解除」して、別の杖の強化に使える。',
    magePerk2: '魔術師は杖のリチャージが早い。',
    magePerk3: '食品を食べると、インベントリ内のすべての杖のチャージが1回復する。',
    magePerk4: '魔術師は杖を近接武器として使うことができる。',
    magePerk5: '識別の巻物は最初から識別されている。',
    rogue: '盗賊',
    roguePerk1: '盗賊は影の指輪+1を持って開始する。',
    roguePerk2: '盗賊は指輪を装備するとその種類を識別できる。',
    roguePerk3: '盗賊は軽い鎧の扱いに長けており、着用中はより上手く回避できる。',
    roguePerk4: '盗賊は隠された扉や罠を発見することに長けている。',
    roguePerk5: '盗賊は食料がなくても長く過ごせる。',
    roguePerk6: '魔法の地図の巻物は最初から識別されている。',
    huntress: '女猟師',
    huntressPerk1: '女猟師はスタート時に15ポイントの体力がある。',
    huntressPerk2: '女猟師はスタート時にアップグレード可能な特殊なブーメランを持つ。',
    huntressPerk3:
      '女猟師は遠隔武器の扱いに長けており、遠隔武器を使用する際には過剰な力に応じたダメージボーナスを得る。',
    huntressPerk4: '女猟師は雫からより多くの体力を得られる。',
    huntressPerk5:
      '女猟師は、たとえモンスターが障害物の陰に隠れていても、それを感知することができる。',
  },
  HeroSubClass: {
    gladiator: '剣闘士',
    gladiatorDesc:
      '近接武器での攻撃に成功すると、_剣闘士_はコンボを開始できる。以降、攻撃が続けて当たるたびにダメージが増える。',
    berserker: '狂戦士',
    berserkerDesc:
      '_狂戦士_を取り囲む敵が多いほど、攻撃が速くなる。重傷を負うと、_狂戦士_は荒れ狂う激怒の状態になり、与えるダメージが大幅に増える。',
    warlock: '黒魔術師',
    warlockDesc: '敵を倒すと、_黒魔術師_はその魂を喰らう。傷が癒え、空腹も満たされる。',
    battlemage: '魔術戦士',
    battlemageDesc:
      '杖を手にして戦うとき、_魔術戦士_は現在のチャージ数に応じた追加ダメージを与える。攻撃が当たるたびに、その杖のチャージが1回復する。',
    assassin: '暗殺者',
    assassinDesc: '奇襲を仕掛けると、_暗殺者_は標的に追加ダメージを与える。',
    freerunner: 'フリーランナー',
    freerunnerDesc:
      '_フリーランナー_はほとんどのモンスターの2倍近い速さで移動できる。走っている間は、攻撃がずっと当たりにくくなる。ただし、重荷を負っておらず、飢餓状態でもないことが条件だ。',
    sniper: '狙撃手',
    sniperDesc: '_狙撃手_は敵の鎧の弱点を見抜き、投擲武器を使う際に鎧を事実上無視できる。',
    warden: '自然の保護者',
    wardenDesc:
      '自然の力と強く結びついた_自然の保護者_は、植物から露の雫と種を集めることができる。また、高い草を踏みしだくと一時的に鎧の効果を得る。',
  },
  Backpack: {
    name: '背嚢',
  },
} satisfies Translation<typeof en, 'ja'>;
