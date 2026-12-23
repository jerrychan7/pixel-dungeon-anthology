// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Lancez cette graine là où vous voulez faire pousser cette plante : {plant}.\n\n{desc}',
    seedOf: 'Graine : {plant}',
  },
  Dreamweed: {
    name: 'Herberêve',
    desc: "Toucher de l'herberêve lui fera sécréter un nuage de gaz scintillant et qui causera la confusion à celui qui le respirera.",
  },
  Earthroot: {
    name: 'terracine',
    desc: "Quand une créature touche une Terracine, ses racines créent une sorte d'armure autour d'elle.",
  },
  EarthrootArmor: {
    name: 'armure végétale',
  },
  Fadeleaf: {
    name: 'roséclipse',
    desc: 'Toute créature touchant une roséclipse est immédiatement téléportée de manière aléatoire vers un autre endroit dans le niveau actuel.',
  },
  Firebloom: {
    name: 'pyroflore',
    desc: "Dès qu'une chose touche une pyroflore, elle s'enflamme.",
  },
  Icecap: {
    name: 'pistigel',
    desc: 'Au toucher, la pistigel relâche des spores qui gèlent tout ce qui se trouve dans les environs.',
  },
  Rotberry: {
    name: 'rancebaie',
    desc: 'Les baies de cet arbrisseau ont le goût délicieux de la mort.',
    roar: 'La graine pousse un rugissement qui se répends en écho dans tout le donjon !',
  },
  Sorrowmoss: {
    name: 'moussepeine',
    desc: "La moussepeine est une fleur (non pas une mousse) dotée de pétales tranchants comme des rasoirs et enduits d'un venin mortel.",
  },
  Sungrass: {
    name: 'solherbe',
    desc: 'La solherbe est renommée pour les propriétés curatives de sa sève.',
  },
  SungrassHealth: {
    name: 'phytoguérison',
  },
} satisfies Translation<typeof en, 'fr'>;
