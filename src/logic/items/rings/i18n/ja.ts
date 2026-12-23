// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: 'あなたは今 {item} を識別するために十分に精通した。これは {result} だ。',
    unequipTitle: '指輪を1つ外す',
    unequipMessage: '指輪は同時に2つまでしか着けられない。装備中の指輪を1つ外してください。',
    known: 'これは{item}だ。',
    tightens: '{item} があなたの指を痛いくらい締め付けた',
    broken: '壊れた{item}',
    unknownName: '{gem}の指輪',
    unknownInfo:
      'この金属の環は暗闇で輝く大きな {gem} の宝石で飾られている。身につけるとどんな効果があるのかは、誰にもわからない。',
    onFinger: '{desc}\n\n{name}を指にはめている。',
    onFingerCursed: '{desc}\n\n{name}を指にはめているが、呪われているため外すことができない。',
    lurking: '{desc}\n\nあなたは {name} の中に潜む邪悪な魔力を感じることが出来る。',
    gems: {
      diamond: 'ダイアモンド',
      opal: 'オパール',
      garnet: 'ガーネット',
      ruby: 'ルビー',
      amethyst: 'アメジスト',
      topaz: 'トパーズ',
      onyx: 'オニキス',
      tourmaline: 'トルマリン',
      emerald: 'エメラルド',
      sapphire: 'サファイア',
      quartz: 'クォーツ',
      agate: 'アガット',
    },
  },
  RingOfAccuracy: {
    name: '正確の指輪',
    info: 'この指輪は、あなたの攻撃の命中率を増加させる。',
  },
  RingOfDetection: {
    name: '探知の指輪',
    info: 'この指輪を身につけると、隠された秘密、つまり罠や秘密の扉に、時間をかけて探すことなく気づくことができるようになる。劣化した探知の指輪は感覚を鈍らせ、積極的に探しても秘密に気づきにくくなる。',
  },
  RingOfElements: {
    name: '元素の指輪',
    info: 'この指輪は、炎、雷、ガスなど、さまざまな要素に対する耐性を与える。また、マイナス効果の持続時間を減少させる。',
  },
  RingOfEvasion: {
    name: '回避の指輪',
    info: 'この指輪は、敵の攻撃を回避する確率を上昇させる。',
  },
  RingOfHaggler: {
    name: '値切りの指輪',
    info: 'この指輪には魔法の効果はないが、小売店主や行商人に指輪の持ち主が盗賊ギルドのメンバーであることを示すことができる。彼らは店を守るために喜んで値引きをしてくれるだろう。この指輪をアップグレードしても、追加のボーナスは得られない。',
  },
  RingOfHaste: {
    name: '加速の指輪',
    info: 'この指輪は、装着者の時間の流れを加速させ、あらゆる行動を少し速く行えるようにする。',
  },
  RingOfHerbalism: {
    name: '草学の指輪',
    info: 'この指輪は、草を踏みつけた時の、雫や種子を得られる確率を増加させる。',
  },
  RingOfMending: {
    name: '再生の指輪',
    info: 'この指輪は身体の再生能力を高め、失われた体力を加速度的に回復させる。劣化した指輪は自然再生を減少させ、あるいは停止させる。',
  },
  RingOfPower: {
    name: '威力の指輪',
    info: 'この指輪から放射されるエネルギーフィールドの中で、あなたの杖はより強力になる。劣化した威力の指輪は、逆にあなたの杖を弱める。',
  },
  RingOfSatiety: {
    name: '満腹の指輪',
    info: 'この指輪を身に着けていれば、より長く食べずにいられる。劣化した満腹の指輪は効果が逆転する。',
  },
  RingOfShadows: {
    name: '影の指輪',
    info: 'この指輪を身に着けていると、敵に気づかれにくくなる。劣化した影の指輪は、あなたの存在に気づいていない敵に警告を発する。',
  },
  RingOfThorns: {
    name: 'いばらの指輪',
    info: 'この指輪には本物の棘はないが、攻撃してきた敵へダメージの何割かを返すことが出来る。この指輪をアップグレードしても、追加のボーナスは得られない。',
  },
} satisfies Translation<typeof en, 'ja'>;
