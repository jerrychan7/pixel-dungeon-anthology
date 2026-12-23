// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: '{plant}を育てたい場所に、この種を投げよう。\n\n{desc}',
    seedOf: '{plant}の種',
  },
  Dreamweed: {
    name: 'ドリームウィード',
    desc: 'ドリームウィードに触れると、混乱させるガスのきらめく雲を分泌する。',
  },
  Earthroot: {
    name: '大地根',
    desc: '生き物が大地根に触れると、その根はその周囲に自然の鎧のようなものを作り出す。',
  },
  EarthrootArmor: {
    name: '草木の鎧',
  },
  Fadeleaf: {
    name: '雲散霧四葉',
    desc: '雲散霧四葉に触れた生物は、現階層のどこかに転移するだろう。',
  },
  Firebloom: {
    name: '火炎華',
    desc: '火炎華に触れると、炎に包まれるだろう。',
  },
  Icecap: {
    name: '氷結茸',
    desc: '氷結茸は触れると花粉を吐き出し、周囲のものを凍らせる。',
  },
  Rotberry: {
    name: 'ロットベリー',
    desc: 'この低木の実は、甘い甘い死の味がする。',
    roar: '種はダンジョン全体に響き渡る轟音を発した！',
  },
  Sorrowmoss: {
    name: '悲嘆苔',
    desc: '悲嘆苔は猛毒で覆われた、剃刀の刃のように鋭い花びらを持つ花（苔ではない）である。',
  },
  Sungrass: {
    name: '太陽草',
    desc: '太陽草は、その樹液にヒーリング効果があることで有名だ。',
  },
  SungrassHealth: {
    name: '草木の治癒',
  },
} satisfies Translation<typeof en, 'ja'>;
