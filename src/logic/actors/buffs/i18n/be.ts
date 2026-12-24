// Беларуская。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 be.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'буянства',
  },
  Barkskin: {
    name: 'дубовая скура',
  },
  Bleeding: {
    name: 'крывацёк',
    death: 'Вы памерлі ад страты крыві...',
  },
  Blindness: {
    name: 'аслеплены',
  },
  Burning: {
    burnsUp: '{item} згарае!',
    death: 'Вы згарэлі жыўцом...',
    name: 'гарыць',
  },
  Charm: {
    name: 'заварожаны',
  },
  Combo: {
    hit: 'Комба з {count} удараў!',
    name: 'комба',
  },
  Cripple: {
    name: 'пакалечаны',
  },
  Disguise: {
    warrior: 'пераапрануты ваяром',
    mage: 'пераапрануты магам',
    rogue: 'пераапрануты разбойнікам',
    huntress: 'пераапрануты паляўнічай',
  },
  Frost: {
    name: 'замарожаны',
  },
  Fury: {
    name: 'шаленства',
  },
  GasesImmunity: {
    name: 'імунітэт да газаў',
  },
  Hunger: {
    hungry: 'Вы злёгку галодныя.',
    starving: 'Вы вельмі галодныя!',
    death: 'Вы загінулі ад голаду...',
    hungryName: 'галодны',
    starvingName: 'знясілены',
  },
  Invisibility: {
    name: 'нябачны',
  },
  Levitation: {
    name: 'лунае',
  },
  Light: {
    name: 'асветлены',
  },
  MindVision: {
    name: 'ментальны зрок',
  },
  Ooze: {
    killed: '{name} забівае вас...',
    name: "з'едлівая слізь",
  },
  Paralysis: {
    name: 'паралізаваны',
  },
  Poison: {
    name: 'атручаны',
    death: 'Вы загінулі ад атруты...',
  },
  Rage: {
    name: 'аслеплены лютасцю',
  },
  Roots: {
    name: 'укаранёны',
  },
  Shadows: {
    name: 'у цені',
  },
  Slow: {
    name: 'запаволены',
  },
  SnipersMark: {
    name: 'пазнака снайпера',
  },
  Terror: {
    name: 'жах',
  },
  Vertigo: {
    name: 'галавакружэнне',
  },
  Weakness: {
    name: 'аслаблены',
  },
} satisfies Translation<typeof en, 'be'>;
