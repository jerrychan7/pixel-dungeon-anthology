// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: '死体の灰',
    info: '死体の灰の玉は、外見上は普通のダストの玉と変わらない。しかし、一刻も早く手放した方がいいことは何となくわかる。',
  },
  DarkGold: {
    name: '幽金鉱石',
    info: 'この金属が「幽金」と呼ばれるのは色ではなく（通常の金と変わらない）、太陽の光で溶けてしまい、地上では使い物にならないからである。',
  },
  DriedRose: {
    name: '乾燥した薔薇',
    info: 'このバラはずいぶん前に枯れてしまったが、どういうわけか花びらはすべて整っている。',
  },
  DwarfToken: {
    name: 'ドワーフのお守り',
    info: '大勢のドワーフとその大きな創造物の中には、用途不明の小さい金属片を持っているものもいる。装飾品や識別札の一種なのだろうか？本当にドワーフは奇妙な集団だ。',
  },
  PhantomFish: {
    name: '幻の魚',
    invisible: '手が見えなくなってきた！',
    info: '空中でもほとんど見えない、半透明の小さな魚だ。水の中では完全に見えなくなる。',
  },
  Pickaxe: {
    noVein: 'あなたの近くに採掘できる幽金鉱脈はない',
    name: 'つるはし',
    info: '岩を砕くための大きくて頑丈な道具。武器としても使えないことはないだろう。',
  },
  RatSkull: {
    name: '巨大なネズミの頭蓋骨',
    info: '狩猟のトロフィーにはいいかもしれないが、壁に飾るには臭すぎる。',
  },
} satisfies Translation<typeof en, 'ja'>;
