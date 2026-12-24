// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'murdemo',
  },
  Barkskin: {
    name: 'ŝelhaŭto',
  },
  Bleeding: {
    name: 'sangadanta',
    death: 'Vi sensangiĝis ĝis la morto…',
  },
  Blindness: {
    name: 'blindumita',
  },
  Burning: {
    burnsUp: '{item} forbrulis!',
    death: 'Vi flamadis ĝis la morto…',
    name: 'brulanta',
  },
  Charm: {
    name: 'ĉarmata',
  },
  Combo: {
    hit: '{count}-opa fraparo!',
    name: 'fraparo',
  },
  Cripple: {
    name: 'kripligita',
  },
  Disguise: {
    warrior: 'maskita kiel batalisto',
    mage: 'maskita kiel magiisto',
    rogue: 'maskita kiel fripono',
    huntress: 'maskita kiel ĉasistino',
  },
  Frost: {
    name: 'frostigita',
  },
  Fury: {
    name: 'furiozo',
  },
  GasesImmunity: {
    name: 'imuna al gasoj',
  },
  Hunger: {
    hungry: 'Vi malsatas.',
    starving: 'Vi malsategas!',
    death: 'Vi malsategiĝis ĝis la morto…',
    hungryName: 'malsata',
    starvingName: 'malsatega',
  },
  Invisibility: {
    name: 'nevidebla',
  },
  Levitation: {
    name: 'aerportiĝado',
  },
  Light: {
    name: 'prilumata',
  },
  MindVision: {
    name: 'mensvido',
  },
  Ooze: {
    killed: 'Vi mortis {name}…',
    name: 'mordata per acido',
  },
  Paralysis: {
    name: 'paralizita',
  },
  Poison: {
    name: 'venenita',
    death: 'Vi mortis pro veneno…',
  },
  Rage: {
    name: 'blindigita de kolerego',
  },
  Roots: {
    name: 'enradikigita',
  },
  Shadows: {
    name: 'kunombrigita',
  },
  Slow: {
    name: 'malrapidigata',
  },
  SnipersMark: {
    name: 'celita',
  },
  Terror: {
    name: 'teruro',
  },
  Vertigo: {
    name: 'kapturno',
  },
  Weakness: {
    name: 'senfortigita',
  },
} satisfies Translation<typeof en, 'eo'>;
