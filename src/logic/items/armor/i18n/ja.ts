// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item} があなたを痛いくらい締め付けた',
    identify: 'あなたは今 {item} を識別するために十分精通している。これは {result} だ。',
    broken: '壊れた{item} :{str}',
    incompatible: '異なる魔法の相互作用によって刻印は鎧から消え去ってしまった！',
    enchanted: 'これはエンチャントされている。',
    absorb: '\n\nこの {name} は攻撃ごとに {absorb} のダメージを防ぐ。',
    encumberedWorn: '\n\nあなたの力が不足しているため、移動速度と防御スキルが低下する。',
    encumberedUnworn:
      '\n\nあなたの力が不足しているため、この鎧を着用すると移動速度と防御スキルが低下する。',
    typical:
      '\n\n一般的な{name}は、1回の攻撃につき{absorb}点までのダメージを防ぐ事ができ、{str}の力を必要とする。',
    tooHeavy: 'この鎧はあなたには重すぎるようだ。',
    wearing: '\n\n{name}を着ている。',
    wearingCursed: '\n\n{name}を着ているが、呪われているため脱ぐことができない。',
    lurking: '\n\nあなたは {name} に潜んでいる邪悪な魔力を感じることが出来る。',
  },
  ClassArmor: {
    lowHealth: '体力が足りない！',
    notEquipped: 'この鎧の特殊効果を利用したいなら、装備しないと！',
    info: 'アイテムがよく見える！',
  },
  ClothArmor: {
    name: '布の鎧',
    info: 'この軽い鎧は基礎的な防御機能しかない。',
  },
  HuntressArmor: {
    noEnemies: '視界に敵の姿は映っていない。',
    notHuntress: 'この鎧を使えるのは女猟師だけだ！',
    name: '女猟師のマント',
    info: 'このようなマントをまとった女猟師は、スペクトラルブレードの扇を作り出すことができる。これらの刃はそれぞれ、彼女の視界内にいる敵1体を対象とし、現在装備している近接武器に応じてダメージを与える。',
  },
  LeatherArmor: {
    name: '革の鎧',
    info: 'なめした怪物の革でできた鎧だ。布の鎧ほど軽くないが、より強い防御力を有している。',
  },
  MageArmor: {
    notMage: 'この鎧を使えるのは魔術師だけだ！',
    name: '魔術師のローブ',
    info: 'この豪華なローブをまとった魔術師は、溶けた大地の呪文を唱えられる。視界内のすべての敵が炎に包まれ、同時に身動きが取れなくなる。',
  },
  MailArmor: {
    name: '鎖帷子',
    info: '金属製の輪を連結して作られた、強靭でありながら柔軟性のある鎧だ。',
  },
  PlateArmor: {
    name: '板金鎧',
    info: '大量の大きな金属板がつなぎ合わさって作られている鎧だ。これを着用できる力がある冒険者に対し、驚異的な保護を与えるだろう。',
  },
  RogueArmor: {
    fov: '視界内の空いている場所にしか跳べない。',
    notRogue: '盗賊だけがこの鎧を使うことができます！',
    name: '盗賊の服',
    prompt: '跳ぶ場所を選んでください。',
    info: 'この黒い衣装をまとった盗賊は、「煙玉」という技を使える（本物の爆薬は使わない）。自分を見ている敵の目をくらまし、脇へ飛び退く。',
  },
  ScaleArmor: {
    name: '鱗甲の鎧',
    info: '革の服に金属の鱗が縫い付けられたこの鎧は動きやすく防御力もある。',
  },
  WarriorArmor: {
    notWarrior: 'この鎧を使えるのは戦士だけだ！',
    name: '戦士の鎧',
    prompt: '跳躍する方向を選んでください。',
    info: 'この鎧は重そうに見えるが、戦士が狙った場所に向かって勇壮なる跳躍を行い、叩きつけることで隣接するすべての敵を気絶させることができる。',
  },
} satisfies Translation<typeof en, 'ja'>;
