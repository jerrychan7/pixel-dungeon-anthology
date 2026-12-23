// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: "Cette fine baguette {wood} est chaude au toucher. Qui sait ce qu'elle fera une fois utilisée ?",
    damage:
      'Quand cette baguette est utilisée comme arme de mêlée, ses dommages moyens sont de {damage} points par coup.',
    weapon: 'Vous pouvez utiliser cette baguette comme une arme de mêlée.',
    fizzles: 'Votre baguette pétille, elle ne doit plus avoir assez de charges',
    selfTarget: 'Vous ne pouvez pas vous cibler !',
    prompt: 'Choisissez la direction où tirer',
    unknownName: 'Baguette {wood}',
    woods: {
      holly: 'de houx',
      yew: "d'if",
      ebony: "d'ébène",
      cherry: 'de cerisier',
      teak: 'de teck',
      rowan: 'de sorbier',
      willow: 'de saule',
      mahogany: "d'acajou",
      bamboo: 'de bambou',
      purpleheart: 'de pernambouc',
      oak: 'de chêne',
      birch: 'de bouleau',
    },
  },
  WandOfAmok: {
    name: "Baguette d'amok",
    nothing: "il ne s'est rien passé",
  },
  WandOfAvalanche: {
    name: "Baguette d'avalanche",
    info: "Quand une décharge de cette baguette atteint un mur (ou un quelconque obstacle solide) elle déclenche un éboulement, blessant et étourdissant toutes les créatures dans la zone d'effet.",
  },
  WandOfBlink: {
    name: 'Baguette de clignement',
    info: 'Cette baguette vous permettra de vous téléporter vers la direction choisie. Les créatures et les obstacles inanimés bloqueront la téléportation.',
  },
  WandOfDisintegration: {
    name: 'baguette de désintégration',
    info: "Cette baguette émet un rayon d'énergie destructrice, qui traverse toutes les créatures sur son chemin. Plus il touche de cibles, plus il leur inflige de dommages.",
  },
  WandOfFirebolt: {
    name: 'Baguette de feu',
    info: "Cette baguette magique relâche des boules de feu magiques. Elles brûleront toutes les zones inflammables, et blesseront et brûleront les créatures qu'elles touchent.",
  },
  WandOfFlock: {
    baa1: 'Bèèè !',
    baa2: 'Bèèè ?',
    baa3: 'Bèèè !',
    name: 'Baguette de troupeau',
    sheep: 'mouton',
  },
  WandOfLightning: {
    name: 'baguette de foudre',
    killed: 'Vous vous êtes tué vous-même avec votre propre baguette de foudre....',
  },
  WandOfMagicMissile: {
    selectWand: 'Choisissez une baguette à améliorer',
    disenchanted:
      'Vous avez désenchanté la baguette de missile magique et utilisé son essence magique pour améliorer votre {item}',
    name: 'baguette de projectile magique',
    killed: 'Votre baguette de missile magique vous en veut apparemment...',
  },
  WandOfPoison: {
    name: 'Baguette de poison',
    nothing: "il ne s'est rien passé",
  },
  WandOfReach: {
    transported: 'Vous avez transporté magiquement {item} dans votre sac',
  },
  WandOfRegrowth: {
    name: 'baguette de repousse',
    nothing: "il ne s'est rien passé",
    info: '"Lorsqu\'une vie cesse, une nouvelle vie commence à grandir... Le cycle éternel pour toujours demeurera !"',
  },
  WandOfSlowness: {
    name: 'Baguette de lenteur',
    nothing: "il ne s'est rien passé",
    info: "Cette baguette diminuera de moitié la vitesse d'attaque et de déplacement de la créature atteinte jusqu'à ce que l'effet cesse.",
  },
  WandOfTeleportation: {
    name: 'Baguette de téléportation',
    teleported: '{name} a téléporté {target} quelque part',
    nothing: "il ne s'est rien passé",
    info: "Le tir de cette baguette téléportera une créature contre sa volonté à un endroit aléatoire de l'étage.",
  },
} satisfies Translation<typeof en, 'fr'>;
