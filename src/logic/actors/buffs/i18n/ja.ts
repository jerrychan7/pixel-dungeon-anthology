// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: '熱狂',
  },
  Barkskin: {
    name: '樹皮の肌',
  },
  Bleeding: {
    name: '流血',
    death: '流血して死んでしまった…',
  },
  Blindness: {
    name: '盲目',
  },
  Burning: {
    burnsUp: '{item}が燃え尽きた！',
    death: '燃え尽きて死んでしまった…',
    name: '燃焼',
  },
  Charm: {
    name: '魅了',
  },
  Combo: {
    hit: '{count} コンボ！',
    name: 'コンボ',
  },
  Cripple: {
    name: '大怪我',
  },
  Disguise: {
    warrior: '戦士に変装',
    mage: '魔術師に変装',
    rogue: '盗賊に変装',
    huntress: '女猟師に変装',
  },
  Frost: {
    name: '凍結',
  },
  Fury: {
    name: '激怒',
  },
  GasesImmunity: {
    name: 'ガス無効',
  },
  Hunger: {
    hungry: '空腹だ。',
    starving: '飢えている！',
    death: '餓えて死んでしまった…',
    hungryName: '空腹',
    starvingName: '飢餓',
  },
  Invisibility: {
    name: '不可視',
  },
  Levitation: {
    name: '浮遊',
  },
  Light: {
    name: '発光',
  },
  MindVision: {
    name: '天眼',
  },
  Ooze: {
    killed: '{name}に殺された…',
    name: '苛性粘液',
  },
  Paralysis: {
    name: '麻痺',
  },
  Poison: {
    name: '毒',
    death: '毒で死んだ…',
  },
  Rage: {
    name: '怒りで盲目',
  },
  Roots: {
    name: '束縛',
  },
  Shadows: {
    name: '影の同化',
  },
  Slow: {
    name: 'スロー',
  },
  SnipersMark: {
    name: '狙撃手の標的',
  },
  Terror: {
    name: '恐怖',
  },
  Vertigo: {
    name: '目眩',
  },
  Weakness: {
    name: '弱体化',
  },
} satisfies Translation<typeof en, 'ja'>;
