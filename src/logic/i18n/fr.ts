// 法语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 fr.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Badge obtenu : {badge}.',
    newSuper: 'Nouvelle super médaille : {badge}',
    new: 'Nouvelle médaille : {badge}',
  },
  GameQueries: {
    itemGone: "L'objet n'est plus là",
  },
  Journal: {
    wellOfHealth: 'puits de santé',
    wellOfAwareness: 'puits de connaissance',
    wellOfTransmutation: 'Puits de transmutation',
    sacrificialFire: 'Chambre sacrificielle',
    alchemy: "Chaudron d'alchimie",
    garden: 'jardin',
    statue: 'statue animée',
    ghost: 'fantôme triste',
    wandmaker: 'vieux faiseur de baguettes',
    troll: 'forgeron troll',
    imp: 'diablotin ambitieux',
  },
  LevelChange: {
    welcome: "Bienvenue à l'étage {depth} de Pixel Dungeon !",
    welcomeBack: "Bon retour à l'étage {depth} de Pixel Dungeon !",
    nightMode: 'Soyez prudent, le donjon est encore plus dangereux la nuit !',
    chasm: "L'écho de vos pas résonne à travers le donjon.",
    water: "Vous entendez de l'eau ruisseler autour de vous.",
    grass: "Vous sentez une forte odeur de végétation dans l'air.",
    secrets:
      "L'atmosphère particulière vous laisse deviner que ce niveau recèle de nombreux secrets.",
  },
} satisfies Translation<typeof en, 'fr'>;
