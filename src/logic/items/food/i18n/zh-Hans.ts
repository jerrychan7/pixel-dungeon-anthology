// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: '烤肉',
    info: '看起来像块好肉排。',
  },
  Food: {
    eaten: '吃起来不错！',
    name: '口粮',
    info: '里面都是些寻常玩意：一片肉干，几块饼干——诸如此类。',
  },
  FrozenCarpaccio: {
    name: '冷冻生肉片',
    invisible: '你看到自己的手隐形了！',
    harden: '你感到皮肤变硬了！',
    refresh: '神清气爽！',
    better: '你感觉好多了！',
    info: '这是份冷冻生肉。唯一的食用方法就是将之切成薄片。这使它令人惊讶地好吃。',
  },
  MysteryMeat: {
    name: '神秘的肉',
    eaten: '这玩意儿吃起来很...奇怪。',
    hot: '嗷！好烫！',
    legs: '你的腿没有知觉了！',
    notWell: '你感觉...不太好。',
    stuffed: '你吃撑了。',
    info: '想吃可以，后果自腹！',
  },
  OverpricedRation: {
    name: '高价口粮',
    eaten: '吃起来还行。',
    info: '它看起来和普通口粮一样，就是小了点。',
  },
  Pasty: {
    name: '馅饼',
    info: '这是一个真正的康瓦尔郡菜肉烘饼，使用传统配料打造——牛肉和土豆。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
