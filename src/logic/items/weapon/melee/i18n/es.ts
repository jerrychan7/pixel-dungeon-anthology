// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    damage: 'Su daño promedio es de {damage} puntos por golpe ',
    typicalDamage:
      'Su daño promedio típico es {damage} puntos por golpe y usualmente requiere {str} puntos de fuerza. ',
    tooHeavy: 'Probablemente este arma pese demasiado para ti. ',
    balancedSpeed: 'Fue equilibrada para hacerla más rápida. ',
    balancedAccuracy: 'Fue equilibrada para hacerla más certera. ',
    enchanted: 'Está encantada.',
    strong: '\n\nGracias a tu gran fuerza, tu daño de ataque con {name} ha aumentado.',
  },
  BattleAxe: {
    name: 'hacha de combate',
    info: 'El peso de la enorme cabeza de metal de este hacha de batalla añade fuerza considerable en cada golpe.',
  },
  Dagger: {
    name: 'daga',
    info: 'Una simple daga de hierro con un mango de madera desgastado.',
  },
  Glaive: {
    name: 'guja',
    info: 'Esta arma consiste en un palo con la hoja de una espada en su extremo.',
  },
  Knuckles: {
    name: 'nudillera',
    info: 'Un pedazo de hierro moldeado para ajustarse alrededor de los nudillos.',
  },
  Longsword: {
    name: 'espada larga',
    info: 'Esta imponente espada inflige gran daño con cada golpe gracias a su peso.',
  },
  Mace: {
    name: 'maza',
    info: 'El extremo de metal de este arma inflige un daño considerable.',
  },
  Quarterstaff: {
    name: 'lanza larga',
    info: 'Un bastón de madera endurecida, los extremos están reforzadas con hierro.',
  },
  ShortSword: {
    selectWeapon: 'Selecciona un arma para mejorar',
    reforged: 'has reforjado la espada corta para mejorar tu {item}',
    notBoomerang: 'no puedes mejorar un boomerang de esta forma',
    name: 'espada corta',
    info: 'Es de hecho bastante corta, solo unos centímetros más larga que una daga.',
  },
  Spear: {
    name: 'pica',
    info: 'Una vara de madera delgada con una punta de hierro cortante.',
  },
  Sword: {
    name: 'espada',
  },
  WarHammer: {
    name: 'martillo de guerra',
    info: 'Pocas criaturas pueden resistir el golpe demoledor de esta masa de plomo y acero, pero solo los aventureros más fuertes pueden manejarla.',
  },
} satisfies Translation<typeof en, 'es'>;
