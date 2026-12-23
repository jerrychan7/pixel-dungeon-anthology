// fr 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AboutScene: {
    title: 'À propos',
  },
  AmuletScene: {
    amulet: 'amulette de Yendor',
    text: "Vous la tenez enfin dans vos mains, l'amulette de Yendor. En utilisant ses pouvoirs, vous pourriez gouverner le monde ou y apporter la paix et la prospérité. De toutes façons, votre vie sera changée à jamais et ce jeu prendra fin ici. A moins que vous ne préfériez rester un simple mortel pour quelque temps encore.",
    exit: "On s'arrête là pour aujourd'hui",
    stay: "Je n'ai pas encore fini",
  },
  BadgesScene: {
    title: 'Vos badges',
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
    falling: 'Chute !',
    fileNotFound: 'Fichier introuvable. Parce que voilà...',
    error: "Quelque chose n'a pas été...",
  },
  RankingsScene: {
    title: 'Meilleures parties',
    noGames: "Aucune partie n'a encore été jouée.",
    total: 'Parties jouées :',
    noInfo: 'Aucune information supplémentaire',
  },
  StartScene: {
    challenges: 'Défis',
    load: 'Charger la partie',
    newGame: 'Nouvelle Partie',
    erase: 'Effacer la partie actuelle',
    really: 'Voulez vous vraiment commencer une nouvelle partie ?',
    warning: 'Votre progression actuelle sera perdue.',
    yes: 'Oui, une nouvelle partie',
    no: 'Non, retour au menu principal',
    winTheGame: 'Pour débloquer les "Challenges", finissez le jeu avec n\'importe quel personnage.',
  },
  SurfaceScene: {
    gameOver: 'Partie Terminée',
  },
  TitleScene: {
    play: 'Jouer',
    rankings: 'Classement',
    badges: 'Badges',
    about: 'À propos',
    settings: 'Réglages',
  },
} satisfies Translation<typeof en, 'fr'>;
