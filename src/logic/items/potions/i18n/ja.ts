// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: '有害なポーション！',
    beneficialTitle: '有益なポーション',
    yes: 'このまま続ける',
    no: '気が変わった',
    sureDrink: '本当に飲みたいのか？大抵の場合、こんなポーションは敵に向かって投げつけるものだ。',
    sureThrow: '本当に投げたいのか？大抵の場合、これは飲んだほうが役に立つ。',
    shatter: 'フラスコが砕け、{color}の液体が無害に飛び散る。',
    unknownName: '{color} のポーション',
    unknownInfo:
      'このフラスコには渦巻く{color}の液体が入っている。飲んだり投げたりしてどうなるかは誰にもわからない。',
    colors: {
      turquoise: '空色',
      crimson: '紅色',
      azure: '紺碧色',
      jade: '翡翠色',
      golden: '金色',
      magenta: '赤紫色',
      charcoal: '炭色',
      ivory: '象牙色',
      amber: '琥珀色',
      bistre: '褐色',
      indigo: '藍色',
      silver: '銀色',
    },
  },
  PotionOfExperience: {
    name: '経験値のポーション',
    desc: '無数の戦いのエッセンスを絞り出したこの液体を飲むと、経験値が一気に上がっていくだろう。',
  },
  PotionOfFrost: {
    name: '凍結のポーション',
    desc: '外気に触れると、この化学物質は蒸発して凍結雲となり、接触した生物はその場に凍りつき、行動も移動もできなくなる。',
  },
  PotionOfHealing: {
    name: '治癒のポーション',
    desc: '即座に完全な健康状態に戻し、毒を治す万能薬。',
    apply: 'あなたの傷は完全に癒やされた。',
  },
  PotionOfInvisibility: {
    name: '不可視のポーション',
    desc: 'このポーションを飲むと、一時的に透明になる。透明になっている間、敵はあなたを見ることができなくなる。敵を攻撃したり、敵の目の前で杖や巻物を使用すると、この効果は解除される。',
    apply: '手が見えなくなってきた！',
  },
  PotionOfLevitation: {
    name: '浮遊のポーション',
    desc: 'この不思議な液体を飲むと宙に浮き、罠の上を軽々と漂うことができる。ただし、炎やガスは空中に充満するため、避けることはできない。',
    apply: '空中に浮いている！',
  },
  PotionOfLiquidFlame: {
    name: '炎のポーション',
    desc: 'このポーションには不安定な物質が含まれており、空気に接したらたちまち気化して激しい衝撃と共に炎に変化するだろう。',
  },
  PotionOfMight: {
    name: '強靭のポーション',
    apply: '新たな力が全身を駆け巡る。',
    desc: 'この強力な液体は筋肉を巡り、力を1ポイント、体力を5ポイント 永久的に増加させる。',
    status: '力 +1、体力+5',
  },
  PotionOfMindVision: {
    name: '天眼のポーション',
    desc: 'このポーションを飲むと、あなたの心は遠くにいる生物の神経信号と同調し始め、壁に遮られていてもその存在を知覚できるだろう。また、近くの壁や扉を通して見通すことができるようになる。',
    others: '何故か他の生物の存在を感じ取れるようになってきた！',
    alone: 'どういうわけか現在この階層では一人きりだ、と感じられた。',
  },
  PotionOfParalyticGas: {
    name: '麻痺ガスのポーション',
    desc: 'このフラスコ内の液体は、外気に触れると麻痺性の黄色い霧へと気化する。この霧を吸い込んだ者は即座に麻痺し、霧が消えた後もしばらくの間動けなくなる。このアイテムは遠くの敵に投げつけてガスの効果範囲内に捕らえることも可能だ。',
  },
  PotionOfPurity: {
    name: '浄化のポーション',
    desc: 'この試薬は、効果範囲内のすべての有害なガスを素早く中和する。これを飲むと、そのようなガスに対する一時的な免疫が得られる。',
    freshness: '空気が珍しく清々しい。',
    noSmell: '匂いを感じなくなった！',
  },
  PotionOfStrength: {
    name: '筋力のポーション',
    desc: 'この強力な液体を飲むと筋肉を駆け巡り、あなたの筋力が1ポイント上昇するだろう。',
    apply: '新たな力が全身を駆け巡る。',
    status: '力 +1',
  },
  PotionOfToxicGas: {
    name: '毒ガスのポーション',
    desc: 'この加圧容器を開けたり割ったりすると、中身が噴出して致死性の緑の毒ガスに変化するだろう。どう考えてもこのポーションは手で開けるより遠くの敵に投げつけたほうがいい。',
  },
} satisfies Translation<typeof en, 'ja'>;
