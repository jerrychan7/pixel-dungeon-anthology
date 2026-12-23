// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Vous ne pouvez pas lire un parchemin en étant aveugle',
    unknownName: 'parchemin "{rune}"',
    unknownInfo:
      "Le parchemin est couvert d'écritures indéchiffrables, et porte le titre de rune {rune}. Qui sait ce que ça fera une fois lu à voix haute ?",
  },
  InventoryScroll: {
    warning:
      "Voulez vous vraiment annuler l'effet de ce parchemin ? Il sera consumé de toutes façons.",
    yes: 'Oui, je suis sûr',
    no: "Non, j'ai changé d'avis",
    title: 'Choisissez un objet',
  },
  ScrollOfChallenge: {
    name: 'Parchemin de défi',
    roar: "Le parchemin pousse un rugissement de défi sur tout l'étage !",
    info: 'Quand il est lu à voix haute, ce parchemin va pousser un rugissement de défi qui réveillera tous les monstres et les attirer vers le lecteur.',
  },
  ScrollOfIdentify: {
    name: "parchemin d'identification",
    title: 'Choisissez un objet à identifier',
    itIs: "C'est {item}",
    info: "Révèle en permanence tous les secrets d'un objet.",
  },
  ScrollOfLullaby: {
    name: 'parchemin de berceuse',
    melody: 'Le parchemin fredonne une mélodie apaisante.',
    one: "Le parchemin fredonne une mélodie apaisante et le {name} s'endort !",
    many: "Le parchemin fredonne une douce mélodie et les monstres s'endorment !",
    info: "Une mélodie apaisante endormira toutes les créatures de votre champ de vision, vous donnant l'opportunité de fuir ou de faire une attaque surprise.",
  },
  ScrollOfMagicMapping: {
    layout: 'Vous connaissez maintenant la disposition du niveau.',
    name: 'parchemin de cartographie magique',
    info: "Une fois lu, ce parchemin imprimera dans votre mémoire une image d'une clarté limpide révélant le plan du niveau ainsi que ses plus sombres secrets. L'emplacement des objets et des créatures demeurera inconnu.",
  },
  ScrollOfMirrorImage: {
    name: "parchemin d'image-miroir",
    info: "L'incantation sur ce parchemin créera des jumeaux illusoires du lecteurs, qui pourchasseront ses ennemis.",
  },
  ScrollOfPsionicBlast: {
    name: 'Parchemin de rafale psionique',
    info: "Le parchemin contient une énergie destructrice, qui peut être canalisée psioniquement pour infliger des dommages énormes aux créatures dans le champ de vision. Le flash qui accompagne la rafale aveuglera temporairement tout le monde dans la zone d'effet, le lecteur compris.",
  },
  ScrollOfRecharging: {
    name: 'parchemin de rechargement',
    nothing: "une décharge d'énergie parcourt vos affaires, mais rien ne se passe",
    info: 'Le pouvoir magique contenu dans ce parchemin va , une fois relâché, recharger complètement tous les sceptres du lecteur.',
    charged: {
      one: "une décharge d'énergie parcourt vos affaires, rechargeant votre sceptre",
      other: "une décharge d'énergie parcourt vos affaires, rechargeant vos sceptres",
    },
  },
  ScrollOfRemoveCurse: {
    cleansed:
      "Vos affaires brillent d'une lumière purificatrice, et une énergie maléfique se disperse.",
    notCleansed: "Vos affaires brillent d'une lumière purificatrice, mais rien ne se passe.",
    name: 'parchemin de purification',
    info: "L'incantation de ce parchemin va extirper instantanément toutes les malédictions qui pourraient empêcher le lecteur d'enlever certains objets maudits.",
  },
  ScrollOfTeleportation: {
    teleported: "Vous avez été téléporté en un clin d'œil à un autre endroit de l'étage.",
    noTeleport: 'La forte aura magique de cet endroit empêche la téléportation !',
    name: 'parchemin de téléportation',
    info: "Le sort de ce parchemin téléportera instantanément le lecteur à un endroit aléatoire de l'étage. Il peut être utilisé pour s'échapper d'une situation périlleuse, mais le lecteur malchanceux pourrait se retrouver dans un endroit encore plus dangereux.",
  },
  ScrollOfTerror: {
    name: 'parchemin de terreur',
    flash: 'Le parchemin émet un brillant éclair de lumière rouge.',
    one: 'Le parchemin émet un brillant éclair de lumière rouge et le/la {name} fuit !',
    many: 'Le parchemin émet un brillant éclair de lumière rouge et les monstres fuient !',
    info: "Un flash de lumière rouge va submerger de terreur toutes les créatures du champ de vision, qui fuiront. Attaquer un de ces fuyards dissipera l'effet.",
  },
  ScrollOfUpgrade: {
    looksBetter: "votre {item} a l'air mieux maintenant",
    name: "parchemin d'amélioration",
    title: 'Choisissez un objet à améliorer',
    info: "Le parchemin améliorera un objet, augmentant sa qualité. Un sceptre sera plus puissant et aura plus de charges; une arme infligera plus de dommages et atteindra plus souvent sa cible; une armure résistera à plus de coups; l'effet dune bague s'intensifiera sur son porteur. Les armes et les armures vont requérir aussi moins de force, et les éventuelles malédictions de l'objet seront retirées.",
  },
  ScrollOfWipeOut: {
    blinded: 'Vous ne pouvez pas lire un parchemin en étant aveugle',
  },
} satisfies Translation<typeof en, 'fr'>;
