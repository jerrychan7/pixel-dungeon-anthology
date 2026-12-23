// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Plus de place dans votre sac pour : {item}',
    throwPrompt: 'Choisissez une direction pour jeter',
    broken: "À force d'usage, un objet s'est cassé : {item}.",
    goingToBreak: "À force d'usage, un objet va bientôt se casser : {item}.",
  },
  Amulet: {
    name: 'amulette de Yendor',
    info: "L'amulette de Yendor est le plus puissant artefact connu d'origine inconnue. On dit qu'elle peut exaucer n'importe quel souhait si la volonté de son propriétaire est assez forte pour l'en « persuader ».",
  },
  Ankh: {
    name: 'ankh',
    info: "Cet antique symbole d'immortalité accorde le pouvoir de revenir à la vie après la mort. Lors de la résurrection, tous les objets non équipés sont perdus.",
  },
  ArmorKit: {
    selectArmor: 'Choisissez une armure à améliorer',
    upgraded: 'Kit pour armure utilisé. Objet amélioré : {item}.',
    name: 'kit pour armure',
    info: "Avec ce kit de petits outils et matériaux, n'importe qui peut transformer n'importe quelle armure en « armure épique », qui conserve toutes les propriétés de l'originale et donne en plus à son porteur une capacité spéciale selon sa classe. Aucun talent de couture, de travail du cuir ou de forge n'est requis.",
  },
  Bomb: {
    name: 'bombe',
    killed: 'Vous vous êtes tué avec une bombe...',
    info: "Une bombe assez petite, remplie de poudre noire. Bien pratique, sa mèche s'allume automatiquement quand on la lance.",
  },
  DewVial: {
    autoDrink: 'Vous videz le pot à rosée pour soigner vos blessures.',
    collected: 'Vous mettez la perle de rosée dans le pot à rosée.',
    full: 'Votre pot à rosée est plein !',
    empty: 'Votre pot à rosée est vide !',
    name: 'Pot à rosée',
    info: 'Vous pouvez stocker la rosée en excès dans ce petit récipient pour la boire plus tard. Si le pot est plein, il sera automatiquement consommé lors des situations délicates.',
  },
  Dewdrop: {
    name: 'perle de rosée',
    info: 'Une perle de rosée cristalline',
  },
  EquipableItem: {
    unequipCursed: 'Impossible de retirer un objet maudit : {item} !',
  },
  Gold: {
    name: 'or',
    collect: "Ramassez des pièces d'or pour les dépenser plus tard dans une boutique.",
    pile: "Un tas de {amount} pièces d'or. {hint}",
    one: "Une pièce d'or. {hint}",
  },
  Heap: {
    mimic: "C'est une mimique !",
  },
  Honeypot: {
    name: 'pot de miel',
    info: "Il ne reste pas beaucoup de miel dans ce petit pot, mais une abeille dorée s'y trouve et ne veut pas en sortir.",
  },
  KindOfWeapon: {
    equipCursed: 'Vous grimacez alors que votre poing se resserre involontairement : {item}.',
  },
  LloydsBeacon: {
    preventing:
      "La puissante magie imprégnant cet endroit vous empêche d'utiliser la balise de Lloyd !",
    creatures:
      "L'aura psychique des créatures avoisinantes empêche la balise de Lloyd de fonctionner.",
    set: "La balise de Lloyd s'est correctement réglée sur votre emplacement actuel, vous pouvez désormais revenir ici à tout moment.",
    info: 'La balise de Lloyd est un dispositif magique complexe qui vous permet de revenir à un endroit que vous avez déjà visité.',
    setAt: "\n\nCette balise a été réglée quelque part à l'étage {depth} du donjon.",
    name: 'balise de Lloyd',
  },
  TomeOfMastery: {
    blinded: 'Vous ne pouvez pas lire en étant aveuglé',
    mastery: 'Quelle voie choisirez-vous ?',
    decideLater: 'Je déciderai plus tard',
    remastery: 'Voulez-vous changer de spécialisation pour celle-ci : {way} ?',
    ok: 'Oui, je veux changer',
    maybeLater: 'Plus tard peut-être',
    remasteryName: 'manuel de respécialisation',
    name: 'Manuel de spécialisation',
    info: "Ce livre de cuir usé n'est pas très épais, mais vous avez l'impression que vous pourriez en apprendre beaucoup grâce à lui. Dites-vous juste que sa lecture pourrait prendre un certain temps.",
    chosen: 'Vous avez choisi votre voie : {way} !',
  },
  Torch: {
    name: 'torche',
    info: "C'est un objet indispensable dans le Hall des Démons, qui est connu pour son manque d'éclairage.",
  },
  Weightstone: {
    selectWeapon: 'Choisissez une arme à équilibrer',
    fast: '{item} : équilibrage réussi, plus de vitesse',
    accurate: '{item} : équilibrage réussi, plus de précision',
    choice: "{item} : comment l'équilibrer ?",
    forSpeed: 'Pour la vitesse',
    forAccuracy: 'Pour la précision',
    cancel: 'En fait non',
    name: "Pierre d'équilibre",
    info: "En utilisant une pierre d'équilibre, vous pouvez équilibrer une arme de mêlée pour augmenter sa vitesse ou sa précision.",
  },
  Trade: {
    sale: 'À VENDRE : {item} - {price}g',
    buy: 'Acheter pour {price}g',
    sell: 'Vendre pour {price}g',
    sellOne: 'Vendre 1 pour {price}g',
    sellAll: 'Tout vendre pour {price}g',
    cancel: "J'ai changé d'avis",
    sold: "Vendu : {item} pour {price} pièces d'or",
    bought: "Acheté : {item} pour {price} pièces d'or",
    selectItem: 'Choisissez un objet à vendre',
  },
} satisfies Translation<typeof en, 'fr'>;
