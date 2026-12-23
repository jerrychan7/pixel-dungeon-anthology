// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Cette {name} est une arme de mélée une de rang {tier}. ',
      upgraded: 'Cette {name} est une arme de mélée améliorée de rang {tier}. ',
      degraded: 'Cette {name} est une arme de mélée dégradée de rang {tier}. ',
    },
    damage: 'Ses dommages moyens sont de {damage} points par coup. ',
    typicalDamage:
      'Ses dommages moyens sont typiquement de {damage} points par coup et elle requiert {str} points de force. ',
    tooHeavy: 'Cette arme est sûrement trop lourde pour vous. ',
    balance: {
      fast: "C'est une arme plutôt rapide. ",
      slow: "C'est une arme plutôt lente. ",
      accurate: "C'est une arme plutôt précise. ",
      inaccurate: "C'est une arme plutôt imprécise. ",
      fastAccurate: "C'est une arme plutôt rapide et précise. ",
      fastInaccurate: "C'est une arme plutôt rapide mais imprécise. ",
      slowAccurate: "C'est une arme plutôt lente mais précise. ",
      slowInaccurate: "C'est une arme plutôt lente et imprécise. ",
    },
    balancedSpeed: 'Elle a été équilibrée pour la rendre plus rapide. ',
    balancedAccuracy: 'Elle a été équilibrée pour la rendre plus précise. ',
    enchanted: 'Elle est enchantée.',
    encumbered:
      '\n\nA cause de votre force insuffisante, la précision et la vitesse de vos attaques avec cette {name} sont diminuées.',
    strong:
      '\n\nGrâce à votre excès de force, les dommages de vos attaques avec cette {name} sont augmentés.',
    held: "\n\nVous gardez la {name} prête à l'emploi.",
    heldCursed:
      "\n\nVous gardez la {name} prête à l'emploi , et à cause de sa malédiction, vous ne pouvez vous en défaire.",
    lurking: '\n\nVous pouvez ressentir une magie maléfique qui se terre dans la {name}.',
  },
  BattleAxe: {
    name: 'hache de guerre',
    info: "Le fer énorme de cette hache de bataille porte un choc meurtrier à l'adversaire à chaque foi qu'il s'abat.",
  },
  Dagger: {
    name: 'dague',
    info: 'Une dague de fer simple avec une poignée de bois bien ancrée.',
  },
  Glaive: {
    name: 'glaive',
    info: "Une forte lance munie à son extrémité d'une longue lame triangulaire.",
  },
  Knuckles: {
    name: 'poing américain',
    info: "Un morceau de fer forgé s'adaptant au poing.",
  },
  Longsword: {
    name: 'épée longue',
    info: 'Cette lame imposante inflige de lourds dommages en utilisant son poids à son avantage.',
  },
  Mace: {
    name: 'masse',
    info: 'La tête de fer de cette arme inflige des dommages considérables.',
  },
  Quarterstaff: {
    name: 'bâton',
    info: 'Un bâton de bois dur, ses bouts sont chaussés de fer.',
  },
  ShortSword: {
    selectWeapon: 'Choisissez une arme à améliorer',
    reforged: 'vous reforgez votre épée courte pour améliorer votre {item}',
    notBoomerang: 'vous ne pouvez pas améliorer votre boomerang comme ça',
    name: 'épée courte',
    info: "C'est plutôt court, en effet, quelques centimètres de plus qu'une dague.",
  },
  Spear: {
    name: 'lance',
    info: 'Une mince tige de bois avec une pointe de fer aiguisée.',
  },
  Sword: {
    name: 'épée',
  },
  WarHammer: {
    name: 'marteau de guerre',
    info: "Peu de créatures peuvent résister aux coups de cette enorme masse d'acier et de plomb, mais seuls les aventuriers les plus forts peuvent l'utiliser efficacement.",
  },
} satisfies Translation<typeof en, 'fr'>;
