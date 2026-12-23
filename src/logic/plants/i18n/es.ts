// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Tira esta semilla en el lugar donde quieres que crezca {plant}.\n\n{desc}',
    seedOf: 'semilla de {plant}',
  },
  Dreamweed: {
    name: 'Hierbasueño',
    desc: 'Al tocar una Hierbasueño, esta segrega una brillante nube de gas desconcertante.',
  },
  Earthroot: {
    name: 'Raizterránea',
    desc: 'Cuando una criatura toca una Raizterránea, sus raíces crean una especie de armadura natural a su alrededor.',
  },
  EarthrootArmor: {
    name: 'armadura vegetal',
  },
  Fadeleaf: {
    name: 'Esfumahoja',
    desc: 'Tocar una Esfumahoja teletransportará a cualquier criatura a un lugar aleatorio del piso actual.',
  },
  Firebloom: {
    name: 'Florígnea',
    desc: 'Cuando algo toca una Florígnea, esta estalla en llamas.',
  },
  Icecap: {
    name: 'Hongohielo',
    desc: 'Al tocar un Hongohielo, este suelta un polen, el cual congela todo a su alrededor.',
  },
  Rotberry: {
    name: 'Putrebaya',
    desc: 'Las bayas de este arbusto tienen un sabor dulce, dulce como la muerte.',
    roar: '¡La semilla emite un rugido que resuena a través de la mazmorra!',
  },
  Sorrowmoss: {
    name: 'Musgopena',
    desc: 'La Musgopena es una flor (no un musgo) con pétalos tan afilados como cuchillas, recubierta por un veneno letal.',
  },
  Sungrass: {
    name: 'Hierbasol',
    desc: 'La Hierbasol es conocida por las propiedades curativas de su savia.',
  },
  SungrassHealth: {
    name: 'curación vegetal',
  },
} satisfies Translation<typeof en, 'es'>;
