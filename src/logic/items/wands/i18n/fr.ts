// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: "Cette fine baguette {wood} est chaude au toucher. Qui sait ce qu'elle fera une fois utilisée ?",
    damage:
      'Quand cette baguette est utilisée comme arme de mêlée, ses dommages moyens sont de {damage} points par coup.',
    weapon: 'Vous pouvez utiliser cette baguette comme une arme de mêlée.',
    fizzles: 'Votre baguette crépite, elle ne doit plus avoir de charges',
    selfTarget: 'Vous ne pouvez pas vous cibler !',
    identify: 'Vous connaissez maintenant bien cet objet : {item}.',
    merged: 'Vous avez fusionné deux de vos baguettes en une seule : {item}.',
    selectToMerge: 'Choisissez une baguette à fusionner',
    prompt: 'Choisissez la direction où tirer',
    broken: "{item} (hors d'usage)",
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
    info: 'La lumière violette de cette baguette plonge la cible dans une folie furieuse : elle attaque au hasard les créatures proches.',
  },
  WandOfAvalanche: {
    name: "Baguette d'avalanche",
    killed: "Vous avez péri par votre propre baguette d'avalanche...",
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
    killed: 'Vous avez péri par votre propre baguette de feu...',
    info: "Cette baguette magique relâche des boules de feu magiques. Elles brûleront toutes les zones inflammables, et infligeront des dommages aux créatures qu'elles touchent, en les brûlant.",
  },
  WandOfFlock: {
    baa1: 'Bèèè !',
    baa2: 'Bèèè ?',
    baa3: 'Bèèè !',
    baa4: 'Bèèè...',
    name: 'Baguette de troupeau',
    info: 'Un petit coup de cette baguette invoque un troupeau de moutons magiques, créant un obstacle temporaire et infranchissable.',
    sheep: 'mouton',
    sheepInfo:
      "C'est un mouton magique. Qu'a-t-il de si magique ? Vous ne pouvez pas le tuer. Il restera là à ruminer, le regard vide, jusqu'à ce qu'il disparaisse par magie.",
  },
  WandOfLightning: {
    name: 'baguette de foudre',
    killed: 'Vous avez péri par votre propre baguette de foudre...',
    info: 'Cette baguette fait jaillir des arcs électriques mortels, qui infligent des dégâts à plusieurs créatures proches les unes des autres.',
  },
  WandOfMagicMissile: {
    selectWand: 'Choisissez une baguette à améliorer',
    disenchanted:
      'Vous avez désenchanté la baguette de projectile magique et utilisé son essence pour améliorer un objet : {item}.',
    name: 'baguette de projectile magique',
    killed: 'Vous avez péri par votre propre baguette de projectile magique...',
    info: "Cette baguette lance des projectiles d'énergie magique pure, infligeant des dégâts modérés à la créature visée.",
  },
  WandOfPoison: {
    name: 'Baguette de poison',
    nothing: "il ne s'est rien passé",
    info: "Le souffle infâme de ce bout de bois tordu inocule à sa cible un venin mortel. Une créature empoisonnée subit des dégâts périodiques jusqu'à la fin de l'effet. La durée de l'effet augmente avec le niveau de la baguette.",
  },
  WandOfReach: {
    transported: 'Transporté par magie dans votre sac : {item}',
    name: 'baguette de préhension',
    info: "Cette baguette utilitaire permet de saisir des objets à distance et d'échanger sa place avec des ennemis. Les ondes magiques qu'elle émet affectent toutes les cases sur leur passage : elles déclenchent les pièges, piétinent les hautes herbes, ouvrent les portes fermées et ferment les portes ouvertes.",
  },
  WandOfRegrowth: {
    name: 'baguette de repousse',
    nothing: "il ne s'est rien passé",
    info: '"Quand une vie cesse, une nouvelle vie commence toujours à grandir... Le cycle éternel demeure à jamais !"',
  },
  WandOfSlowness: {
    name: 'Baguette de lenteur',
    nothing: "il ne s'est rien passé",
    info: "Cette baguette diminuera de moitié la vitesse d'attaque et de déplacement de la créature atteinte jusqu'à ce que l'effet cesse.",
  },
  WandOfTeleportation: {
    name: 'Baguette de téléportation',
    teleported: '{target} se retrouve ailleurs ({name})',
    nothing: "il ne s'est rien passé",
    info: "Le tir de cette baguette téléportera une créature contre sa volonté à un endroit aléatoire de l'étage.",
  },
} satisfies Translation<typeof en, 'fr'>;
