// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: '狂亂',
  },
  Barkskin: {
    name: '樹膚',
  },
  Bleeding: {
    name: '流血',
    death: '你因失血過多而死……',
  },
  Blindness: {
    name: '失明',
  },
  Burning: {
    burnsUp: '{item}被燒毀了！',
    death: '你被燒死了……',
    name: '燃燒',
  },
  Charm: {
    name: '魅惑',
  },
  Combo: {
    hit: '{count}連擊！',
    name: '連擊數',
  },
  Cripple: {
    name: '殘廢',
  },
  Disguise: {
    warrior: '偽裝成戰士',
    mage: '偽裝成法師',
    rogue: '偽裝成盜賊',
    huntress: '偽裝成獵人',
  },
  Frost: {
    name: '凍結',
  },
  Fury: {
    name: '暴怒',
  },
  GasesImmunity: {
    name: '氣體免疫',
  },
  Hunger: {
    hungry: '你有點餓了。',
    starving: '你已經飢腸轆轆！',
    death: '你餓死了……',
    hungryName: '飢餓',
    starvingName: '極度飢餓',
  },
  Invisibility: {
    name: '隱形',
  },
  Levitation: {
    name: '飄浮',
  },
  Light: {
    name: '發光',
  },
  MindVision: {
    name: '靈視',
  },
  Ooze: {
    killed: '{name}殺害了你……',
    name: '腐蝕淤泥',
  },
  Paralysis: {
    name: '麻痺',
  },
  Poison: {
    name: '中毒',
    death: '你被毒死了……',
  },
  Rage: {
    name: '狂怒致盲',
  },
  Roots: {
    name: '束縛',
  },
  Shadows: {
    name: '暗影融合',
  },
  Slow: {
    name: '遲緩',
  },
  SnipersMark: {
    name: '狙擊標記',
  },
  Terror: {
    name: '恐懼',
  },
  Vertigo: {
    name: '暈眩',
  },
  Weakness: {
    name: '虛弱',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
