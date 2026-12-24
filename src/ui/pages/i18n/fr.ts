// fr 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'À propos',
    text: "Code et graphismes : Watabou\nMusique : Cube_Code\n\nCe jeu s'inspire de Brogue, de Brian Walker. Essayez-le sous Windows, Mac OS ou Linux, il est génial ! ;)\n\nPlus d'infos sur le site officiel :",
    portedFrom: 'Portage de {game}',
    edition:
      'Cette version est une réécriture complète de Pixel Dungeon en TypeScript, publiée sous GPLv3. Les images proviennent de Pixel Dungeon de Watabou (GPLv3), réunies en une seule image et converties en WebP.',
    translations:
      'Les traductions proviennent de Shattered Pixel Dungeon, Easier Sprouted PD et Remixed Dungeon, avec des modifications et des ajouts.',
  },
  AmuletScene: {
    amulet: 'amulette de Yendor',
    text: "Vous la tenez enfin dans vos mains, l'amulette de Yendor. En utilisant ses pouvoirs, vous pourriez gouverner le monde ou y apporter la paix et la prospérité. De toute façon, votre vie sera changée à jamais et ce jeu prendra fin ici. À moins que vous ne préfériez garder votre condition de mortel pour quelque temps encore.",
    exit: "On s'arrête là pour aujourd'hui",
    stay: "Je n'ai pas encore fini",
  },
  BadgesScene: {
    title: 'Vos badges',
    locked: 'Badge verrouillé',
  },
  ExitButton: {
    back: 'Retour',
  },
  InterlevelScene: {
    descending: 'Descente',
    ascending: 'Montée',
    loading: 'Chargement',
    resurrecting: 'Résurrection',
    returning: 'Retour',
    falling: 'Chute !',
    fileNotFound: 'Fichier introuvable, allez savoir pourquoi.',
    error: "Quelque chose n'a pas été...",
  },
  RankingsScene: {
    title: 'Meilleures parties',
    noGames: "Aucune partie n'a encore été jouée.",
    total: 'Parties jouées : ',
    noInfo: 'Aucune information supplémentaire',
    unreadable: 'Impossible de lire le classement.',
  },
  StartScene: {
    selectHero: 'Choisissez votre héros',
    challenges: 'Défis',
    unlock: "Pour débloquer cette classe, vainquez le 3e boss avec n'importe quelle autre classe",
    load: 'Charger la partie',
    newGame: 'Nouvelle Partie',
    erase: 'Effacer la partie actuelle',
    depthLevel: 'Étage : {depth}, niveau : {level}',
    really: 'Voulez-vous vraiment commencer une nouvelle partie ?',
    warning: 'Votre progression actuelle sera perdue.',
    yes: 'Oui, une nouvelle partie',
    no: 'Non, retour au menu principal',
    winTheGame: "Pour débloquer les « Défis », finissez le jeu avec n'importe quel personnage.",
    damagedSave:
      'La sauvegarde de cette classe est illisible. Une copie en sera conservée quand vous commencerez une nouvelle partie.',
  },
  SurfaceScene: {
    pet: 'Animal',
    gameOver: 'Partie Terminée',
  },
  TitleScene: {
    name: 'Pixel Dungeon',
    play: 'Jouer',
    rankings: 'Classement',
    badges: 'Badges',
    about: 'À propos',
    settings: 'Réglages',
    exit: 'Quitter le jeu',
    stay: 'Rester',
    leaveAnyway: 'Quitter quand même',
  },
} satisfies Translation<typeof en, 'fr'>;
