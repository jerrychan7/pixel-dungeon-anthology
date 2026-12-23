// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: "Vous n'avez plus de place pour {item}",
    throwPrompt: 'Choisissez une direction pour jeter',
  },
  Amulet: {
    name: 'amulette de Yendor',
  },
  Ankh: {
    name: 'ankh',
  },
  ArmorKit: {
    selectArmor: 'Choisissez une armure à améliorer',
    upgraded: 'Vous utilisez votre kit pour améliorer votre {item}',
    name: 'kit pour armure',
  },
  Bomb: {
    name: 'bombe',
  },
  DewVial: {
    autoDrink: 'Vous videz le pot à rosée pour soigner vos blessures.',
    collected: 'Vous mettez la rosée dans le pot.',
    full: 'Votre pot à rosée est plein !',
    empty: 'Votre pot à rosée est vide !',
    name: 'Pot à rosée',
    info: 'Vous pouvez stocker la rosée en excès dans ce petit récipient pour la boire plus tard. Si le pot est plein, il sera automatiquement consommé lors des situations délicates.',
  },
  Dewdrop: {
    name: 'perle de rosée',
    info: 'Une goutte de rosée cristalline',
  },
  EquipableItem: {
    unequipCursed: 'Vous ne pouvez pas enlever la {item} maudite !',
  },
  Gold: {
    name: 'or',
    collect: "Collectez les pièces d'or pour les dépenser aux marchés plus tard.",
  },
  Heap: {
    mimic: "C'est une ophrys !",
  },
  Honeypot: {
    name: 'pot de miel',
  },
  KindOfWeapon: {
    equipCursed:
      'Vous grimacez alors que votre poing se resserre involontairement sur votre {item}',
  },
  LloydsBeacon: {
    preventing:
      "La puissante magie imprégnant cet endroit vous empêche d'utiliser la balise de Lloyd !",
    creatures:
      "L'aura psychique des créatures avoisinantes empêche la balise de Lloyd de fonctionner.",
    set: "La balise de Lloyd s'est correctement réglée sur votre emplacement actuel, vous pouvez désormais revenir ici à tout moment.",
    info: 'La balise de lloyd est un dispositif magique complexe qui vous permet de revenir à un endroit que vous avez déjà visité.',
    setAt: '\n\nCette balise a été réglée quelque part dans le niveau {depth} de Pixel Dungeon.',
    name: 'balise de Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Vous ne pouvez pas lire en étant aveuglé',
    mastery: 'Quelle voie choisirez-vous ?',
    decideLater: 'Je déciderai plus tard',
    name: 'Manuel de spécialisation',
    info: "Ce livre de cuir usé n'est pas très épais, mais vous avez l'impression que vous pourriez en apprendre beaucoup grâce à lui. Dites vous juste que sa lecture pourrait prendre un certain temps.",
    chosen: 'Vous avez choisi la voie du {way} !',
  },
  Torch: {
    name: 'torche',
    info: "C'est un objet indispensable dans le Hall des Démons, qui est connu pour son manque d'éclairage.",
  },
  Weightstone: {
    selectWeapon: 'Choisissez une arme à équilibrer',
    fast: 'Vous équilibrez votre {item} pour la rendre plus rapide',
    accurate: 'Vous équilibrez votre {item} pour la rendre plus précis',
    choice: 'Comment voulez vous équilibrer votre {item} ?',
    forSpeed: 'Pour la vitesse',
    forAccuracy: 'Pour la précision',
    cancel: 'En fait non',
    name: "Pierre d'équilibre",
    info: "En utilisant une pierre d'équilibre, vous pouvez équilibrer une arme de mélée pour augmenter sa vitesse ou sa précision.",
  },
  Trade: {
    buy: 'Acheter pour {price}g',
    sell: 'Vendre pour {price}g',
    sellOne: 'Vendre 1 pour {price}g',
    sellAll: 'Tout vendre pour {price}g',
    cancel: "J'ai changé d'avis",
    sold: "Vous avez vendu votre {item} pour {price} pièces d'or",
    bought: "Vous avez acheté {item} pour {price} pièces d'or",
    selectItem: 'Choisissez un objet à vendre',
  },
} satisfies Translation<typeof en, 'fr'>;
