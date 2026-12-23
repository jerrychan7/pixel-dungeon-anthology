// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'この細い {wood} の杖は触れると温かい。使ったらどうなるかは誰にもわからない。',
    damage: 'この杖を近接武器として使用する場合、その平均ダメージは1ヒットにつき{damage}である。',
    weapon: 'あなたは近接武器としてこの杖を使用することができる。',
    fizzles: 'あなたの杖はプシューと鳴った; 今は充填しなければならない',
    selfTarget: '自分自身は狙えない！',
    prompt: '振る方向を選ぶ',
    unknownName: '{wood} の杖',
    woods: {
      holly: '柊',
      yew: 'イチイ',
      ebony: '黒檀',
      cherry: '桜',
      teak: 'チーク',
      rowan: 'ナナカマド',
      willow: '柳',
      mahogany: 'マホガニー',
      bamboo: '竹',
      purpleheart: '紫御殿',
      oak: '樫',
      birch: '樺',
    },
  },
  WandOfAmok: {
    name: '逆上の杖',
    nothing: '何も起こらなかった',
  },
  WandOfAvalanche: {
    name: '崩落の杖',
    info: 'この杖の力が壁（または他の固い障害物）に当たると、石の崩落を引き起こし、影響を受けた領域にいるすべての生き物にダメージを与え、気絶させる。',
  },
  WandOfBlink: {
    name: '転移の杖',
    info: 'この杖を使うと、選んだ方向にテレポートすることができる。生き物や障害物はテレポートを妨害する。',
  },
  WandOfDisintegration: {
    name: '分解の杖',
    info: 'この杖は破壊的なエネルギーの光線を放ち、邪魔な生き物すべてを貫く。当たる対象が多ければ多いほど、それぞれに与えるダメージも大きくなる。',
  },
  WandOfFirebolt: {
    name: '火矢の杖',
    info: 'この杖は魔法の炎を放つ。燃えやすい地形を発火させ、当たった生き物にダメージを与え、火傷を負わせる。',
  },
  WandOfFlock: {
    baa1: 'メェ～！',
    baa2: 'メェ～？',
    baa3: 'メェ～！',
    name: '群集の杖',
    sheep: '羊',
  },
  WandOfLightning: {
    name: '稲妻の杖',
    killed: 'あなたは自分の杖が放った電撃に巻き込まれて死んだ…',
  },
  WandOfMagicMissile: {
    selectWand: '強化する杖を選択',
    disenchanted: 'あなたは魔弾の杖の魔法を解き、そのエッセンスを使って{item} を強化した。',
    name: '魔力の矢の杖',
    killed: 'あなたは、あなたの魔弾の杖に殺された...',
  },
  WandOfPoison: {
    name: '毒の杖',
    nothing: '何も起こらなかった',
  },
  WandOfReach: {
    transported: 'あなたは {item} を荷物の中に魔法のように運びこんだ。',
  },
  WandOfRegrowth: {
    name: '再萌芽の杖',
    nothing: '何も起こらなかった',
    info: '"生命が絶えるとき、常に新しい生命が芽生え始める...。永遠のサイクルは常に続いている"',
  },
  WandOfSlowness: {
    name: '鈍化の杖',
    nothing: '何も起こらなかった',
    info: 'この杖の効果が終了するまで、対象とした生き物の移動と攻撃を通常の半分の速度にする。',
  },
  WandOfTeleportation: {
    name: '追放の杖',
    teleported: '{name} は {target} をどこかへテレポートさせた',
    nothing: '何も起こらなかった',
    info: 'この杖からの一吹きは、生き物の意思を無視して、現在の階層のランダムな場所へテレポートさせる。',
  },
} satisfies Translation<typeof en, 'ja'>;
