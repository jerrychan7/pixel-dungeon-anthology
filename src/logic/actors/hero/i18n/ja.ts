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
    cantMove: '動けない！',
    weakened: '体が弱まってきた!',
    blinded: '盲目になっている！',
    furious: '激怒した！',
    furiousStatus: '激怒',
    charmed: '魅了された！',
    crippled: '大怪我をした！',
    bleeding: '流血している！',
    spinning: 'すべてはあなたの周りを回っている！',
    somethingElse: 'ここには何かがある',
    lockedChest: '箱には鍵がかかっているが、合う鍵を持っていない。',
    lockedDoor: '開けられそうな鍵は持っていない。',
    noticed: '何かに気がついた。',
  },
  WndResurrect: {
    yes: 'もちろんだ、私は戦う！',
    no: 'もう無理だ、諦める',
  },
  HeroClass: {
    warrior: '戦士',
    warriorPerk1: 'ウォリアーはスタート時に11ポイントの力がある。',
    warriorPerk2:
      'ウォリアーは、後で「鍛え直す」ことで、別の近接武器をアップグレードできるユニークなショートソードを持ってスタートする。',
    warriorPerk3: 'ウォリアーは遠隔武器の扱いが苦手だ。',
    warriorPerk4: 'どんな食べ物でも、食べればいくらかの体力を回復することができる。',
    warriorPerk5: '力のポーションは最初から特定されている。',
    mage: '魔術師',
    magePerk1:
      'メイジは、後で「魔法解除」して別の杖をアップグレードすることができるユニークな魔弾の杖を持ってスタートする。',
    magePerk2: 'メイジは杖のリチャージが早い。',
    magePerk3: '食品を食べると、インベントリ内のすべての杖のチャージが1回復する。',
    magePerk4: 'メイジは杖を近接武器として使うことができる。',
    magePerk5: '識別のスクロールは最初から特定されている。',
    rogue: '盗賊',
    roguePerk1: 'ローグはスタート時に影のリング+1を持っている。',
    roguePerk4: 'ローグは隠された扉や罠を発見することに長けている。',
    roguePerk5: 'ローグは食料がなくても長く過ごせる。',
    roguePerk6: '魔法の地図のスクロールは最初から特定されている。',
    huntress: '女猟師',
    huntressPerk1: 'ハントレスはスタート時に15ポイントの体力がある。',
    huntressPerk2: 'ハントレスはスタート時にアップグレード可能な特殊なブーメランを持つ。',
    huntressPerk3:
      'ハントレスは遠隔武器の扱いに長けており、遠隔武器を使用する際には過剰な力に応じたダメージボーナスを得る。',
    huntressPerk4: 'ハントレスは雫からより多くの体力を得られる。',
    huntressPerk5:
      'ハントレスは、たとえモンスターが障害物の陰に隠れていても、それを感知することができる。',
  },
  HeroSubClass: {
    gladiator: '剣闘士',
    berserker: '狂戦士',
    warlock: '黒魔術師',
    battlemage: '魔術戦士',
    assassin: '暗殺者',
    freerunner: '忍者',
    sniper: '狙撃手',
    warden: '自然の保護者',
  },
  Backpack: {
    name: '背嚢',
  },
} satisfies Translation<typeof en, 'ja'>;
