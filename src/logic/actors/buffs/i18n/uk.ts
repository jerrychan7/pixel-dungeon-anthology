// uk 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'шаленство',
  },
  Barkskin: {
    name: 'дубова шкіра',
  },
  Bleeding: {
    name: 'кровотеча',
    death: "Ти стікаєш кров'ю до смерті...",
  },
  Blindness: {
    name: 'засліплення',
  },
  Burning: {
    burnsUp: '{item} згорає!',
    death: 'Ти гориш живцем...',
    name: 'горіння',
  },
  Charm: {
    name: 'причарування',
  },
  Combo: {
    hit: 'Комбо: {count}!',
    name: 'комбо',
  },
  Cripple: {
    name: 'каліцтво',
  },
  Disguise: {
    warrior: 'маскування під воїна',
    mage: 'маскування під мага',
    rogue: 'маскування під розбійника',
    huntress: 'маскування під мисливицю',
  },
  Frost: {
    name: 'замороження',
  },
  Fury: {
    name: 'лють',
  },
  GasesImmunity: {
    name: 'імунітет до газів',
  },
  Hunger: {
    hungry: 'Тобі хочеться їсти.',
    starving: 'Ти вмираєш від голоду!',
    death: 'Ти вмираєш з голоду...',
    hungryName: 'голод',
    starvingName: 'виснаження',
  },
  Invisibility: {
    name: 'невидимість',
  },
  Levitation: {
    name: 'левітація',
  },
  Light: {
    name: 'освітлення',
  },
  MindVision: {
    name: 'ментальний зір',
  },
  Ooze: {
    killed: '{name} вбиває тебе...',
    name: 'їдкий слиз',
  },
  Paralysis: {
    name: 'параліч',
  },
  Poison: {
    name: 'отруєння',
    death: 'Ти вмираєш від отрути...',
  },
  Rage: {
    name: 'сліпа лють',
  },
  Roots: {
    name: 'укорінення',
  },
  Shadows: {
    name: 'злиття з тінню',
  },
  Slow: {
    name: 'сповільнення',
  },
  SnipersMark: {
    name: 'на прицілі',
  },
  Terror: {
    name: 'жах',
  },
  Vertigo: {
    name: 'запаморочення',
  },
  Weakness: {
    name: 'слабкість',
  },
} satisfies Translation<typeof en, 'uk'>;
