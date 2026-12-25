// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ActionLabel: {
    drink: 'BOIRE',
    drop: 'POSER',
    throw: 'LANCER',
    endTheGame: 'FIN DU JEU',
    apply: 'APPLIQUER',
    equip: 'ÉQUIPER',
    unequip: 'DÉSÉQUIPER',
    shatter: 'BRISER',
    set: 'FIXER',
    return: 'RETOURNER',
    read: 'LIRE',
    light: 'ALLUMER',
    spectralBlades: 'LAMES SPECTRALES',
    moltenEarth: 'LAVE EN FUSION',
    smokeBomb: 'BOMBE DE FUMÉE',
    heroicLeap: 'BOND HÉROÏQUE',
    open: 'OUVRIR',
    eat: 'MANGER',
    mine: 'MINER',
    zap: 'UTILISER',
    merge: 'FUSIONNER',
    disenchant: 'DÉSENCHANTER',
    reforge: 'REFORGER',
    plant: 'PLANTER',
  },
  About: {
    sourceCode: 'Code source de cette version',
    licenses: 'Licences',
  },
  Language: {
    loadFailed: 'Impossible de charger {name}. Affichage en anglais.',
    retry: 'Réessayer',
    retrying: 'Nouvel essai…',
    connectionFailed: 'Impossible de charger {name}. Vérifiez votre connexion.',
    refresh: 'Le jeu a été mis à jour. Veuillez actualiser la page.',
    close: 'Fermer',
  },
  App: {
    newVersion: 'Une nouvelle version est prête.',
    update: 'Mettre à jour',
    pageTitle: 'Pixel Dungeon Anthology : édition web',
    readingSaves: 'Lecture des sauvegardes...',
    loadingImages: 'Chargement des images',
    imageProgress: 'Progression du chargement des images',
    retry: 'Réessayer',
    slow: "C'est long. Vous pouvez continuer d'attendre ou actualiser la page.",
    saveFailed:
      "La partie n'a pas pu être sauvegardée. Si vous fermez la page maintenant, vous perdrez votre progression.",
    saveFull:
      'Échec de la sauvegarde : le stockage du navigateur est plein. Libérez de l’espace. N’effacez pas les données de ce site, sinon vos sauvegardes seront perdues.',
    close: 'Fermer',
    pageFailed: "La page n'a pas pu être chargée. Vérifiez votre connexion et réessayez.",
    newerSave:
      "Cette sauvegarde a été écrite par une version plus récente du jeu. Actualisez la page pour obtenir la dernière version. Votre sauvegarde n'a pas été modifiée. Si ce message s'affiche encore après l'actualisation, réessayez plus tard.",
    refresh: 'Actualiser',
  },
  Failure: {
    openSavesDetail: "Le navigateur n'a pas pu ouvrir la base de données des sauvegardes.",
    saveSlowDetail: 'La sauvegarde prend trop de temps.',
    seeConsole: 'Les détails figurent dans la console du navigateur.',
    startFailed: "Le jeu n'a pas pu démarrer. Veuillez actualiser la page.",
    unsupported: 'Ce navigateur ne peut pas lancer le jeu.',
    unsupportedDetail:
      'Il manque au navigateur des fonctions nécessaires à la sauvegarde (navigator.locks et IndexedDB). Cela arrive quand le navigateur est trop ancien, ou quand le jeu est ouvert depuis une adresse http sur un réseau local : utilisez https ou localhost.',
    tooOldDetail:
      'Ce navigateur est trop ancien. Veuillez le mettre à jour ou en utiliser un autre.',
    readSaves: 'Impossible de lire les sauvegardes.',
    openElsewhere:
      'Le jeu est déjà ouvert dans un autre onglet. Fermez-le, puis appuyez sur « Réessayer ».',
    images:
      "Impossible de charger les images. Si un nouvel essai n'y change rien, veuillez actualiser la page.",
    imagesDetail: 'Images non chargées : {count} ({names}).',
    crashed: 'Un problème est survenu dans le jeu. Veuillez actualiser la page.',
    screen: "Un problème d'affichage est survenu. Veuillez actualiser la page.",
    screenStart: "Impossible de démarrer l'affichage.",
    webgl2:
      "Ce navigateur ne peut pas ouvrir WebGL2, le donjon ne peut donc pas être affiché. Utilisez un navigateur plus récent ou activez l'accélération matérielle dans ses réglages.",
    endRun: 'Un problème est survenu à la fin de la partie. Veuillez actualiser la page.',
    listSeparator: ', ',
  },
} satisfies Translation<typeof en, 'fr'>;
