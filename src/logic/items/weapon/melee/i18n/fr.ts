// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Arme de mêlée de rang {tier} : {name}. ',
      upgraded: 'Arme de mêlée améliorée de rang {tier} : {name}. ',
      degraded: 'Arme de mêlée dégradée de rang {tier} : {name}. ',
      broken: 'Arme de mêlée cassée de rang {tier} : {name}. ',
    },
    damage: 'Ses dommages moyens sont de {damage} points par coup. ',
    typicalDamage:
      'Ses dommages moyens sont typiquement de {damage} points par coup et elle requiert {str} points de force. ',
    tooHeavy: 'Cette arme est sûrement trop lourde pour vous. ',
    balance: {
      fast: 'Cette arme est plutôt rapide. ',
      slow: 'Cette arme est plutôt lente. ',
      accurate: 'Cette arme est plutôt précise. ',
      inaccurate: 'Cette arme est plutôt imprécise. ',
      fastAccurate: 'Cette arme est plutôt rapide et précise. ',
      fastInaccurate: 'Cette arme est plutôt rapide mais imprécise. ',
      slowAccurate: 'Cette arme est plutôt lente mais précise. ',
      slowInaccurate: 'Cette arme est plutôt lente et imprécise. ',
    },
    balancedSpeed: 'Elle a été équilibrée pour la rendre plus rapide. ',
    balancedAccuracy: 'Elle a été équilibrée pour la rendre plus précise. ',
    enchanted: 'Elle est enchantée.',
    encumbered:
      '\n\nVotre force insuffisante réduit la précision et la vitesse de vos attaques avec cette arme : {name}.',
    strong:
      '\n\nVotre excès de force augmente les dégâts de vos attaques avec cette arme : {name}.',
    held: '\n\nVous tenez cette arme prête : {name}.',
    heldCursed:
      '\n\nVous tenez cette arme prête : {name}. Elle est maudite, vous ne pouvez pas la lâcher.',
    lurking: '\n\nVous sentez une magie malveillante tapie dans cette arme : {name}.',
  },
  BattleAxe: {
    name: 'hache de guerre',
    info: "Le fer énorme de cette hache de guerre porte un choc meurtrier à l'adversaire à chaque fois qu'il s'abat.",
  },
  Dagger: {
    name: 'dague',
    info: 'Une dague de fer simple avec une poignée de bois bien ancrée.',
  },
  Glaive: {
    name: 'pertuisane',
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
    reforged: 'Vous reforgez votre épée courte pour améliorer une arme : {item}.',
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
    info: "La lame d'acier, tranchante comme un rasoir, brille de façon rassurante.",
  },
  WarHammer: {
    name: 'marteau de guerre',
    info: "Peu de créatures peuvent résister aux coups de cette enorme masse d'acier et de plomb, mais seuls les aventuriers les plus forts peuvent l'utiliser efficacement.",
  },
} satisfies Translation<typeof en, 'fr'>;
