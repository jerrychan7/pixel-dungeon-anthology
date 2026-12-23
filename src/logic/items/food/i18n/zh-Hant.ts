// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: '烤肉',
    info: '看起來像塊好肉排。',
  },
  Food: {
    eaten: '吃起來不錯!',
    name: '口糧',
    info: '裡面沒什麼特別的東西:就些肉乾和一些餅乾之類的。',
  },
  FrozenCarpaccio: {
    name: '冷凍生肉片',
    invisible: '你看到自己的手隱形了!',
    harden: '你感到皮膚變硬了!',
    refresh: '神清氣爽!',
    better: '你感覺好多了!',
    info: '這是一片冰凍生肉。只能切片取食，這調理方法也使其意外地好吃。',
  },
  MysteryMeat: {
    name: '神祕的肉',
    eaten: '這東西吃起來很……奇怪。',
    hot: '哇喔!燙死!',
    legs: '你的腿沒有知覺了!',
    notWell: '你感覺……不太舒服……',
    stuffed: '你脹氣了。',
    info: '非供即食，應充分調理。',
  },
  OverpricedRation: {
    name: '小包口糧',
    eaten: '吃起來還行。',
    info: '這看起來就是一份普通的口糧，雖然小了一些',
  },
  Pasty: {
    name: '肉餡餅',
    info: '這是個正宗康瓦爾肉餡餅，裡面填滿了傳統的牛肉和馬鈴薯餡料。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
