// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: '狂乱',
  },
  Barkskin: {
    name: '树肤',
  },
  Bleeding: {
    name: '流血',
    death: '你因失血过多而死……',
  },
  Blindness: {
    name: '失明',
  },
  Burning: {
    burnsUp: '{item}被烧毁了！',
    death: '你被燃烧至死……',
    name: '燃烧',
  },
  Charm: {
    name: '魅惑',
  },
  Combo: {
    hit: '{count}连击！',
    name: '连击',
  },
  Cripple: {
    name: '残废',
  },
  Disguise: {
    warrior: '伪装成战士',
    mage: '伪装成法师',
    rogue: '伪装成盗贼',
    huntress: '伪装成女猎手',
  },
  Frost: {
    name: '冻结',
  },
  Fury: {
    name: '狂暴',
  },
  GasesImmunity: {
    name: '气体免疫',
  },
  Hunger: {
    hungry: '你有点饿了。',
    starving: '你已经饥肠辘辘！',
    death: '你活活饿死了……',
    hungryName: '饥饿',
    starvingName: '极度饥饿',
  },
  Invisibility: {
    name: '隐形',
  },
  Levitation: {
    name: '飘浮',
  },
  Light: {
    name: '发光',
  },
  MindVision: {
    name: '灵视',
  },
  Ooze: {
    killed: '{name}杀害了你……',
    name: '腐蚀淤泥',
  },
  Paralysis: {
    name: '麻痹',
  },
  Poison: {
    name: '中毒',
    death: '你被毒死了……',
  },
  Rage: {
    name: '狂怒致盲',
  },
  Roots: {
    name: '缠绕',
  },
  Shadows: {
    name: '暗影融合',
  },
  Slow: {
    name: '迟缓',
  },
  SnipersMark: {
    name: '狙击标记',
  },
  Terror: {
    name: '恐惧',
  },
  Vertigo: {
    name: '眩晕',
  },
  Weakness: {
    name: '虚弱',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
