// 法语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 fr.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Que faites vous ici ?!',
    tip1: "Ne surestimez pas votre force. N'utilisez que des armes et une armure que vous pouvez manipuler.",
    tip2: "Toutes les portes du donjon ne sont pas visibles au premier coup d'oeil. Si vous êtes coincé, cherchez les portes cachées.",
    tip5: 'Prenez garde à Goo !',
    tip6: 'Aventurier ! Trouve tout pour ta quête chez Pixel-Market !',
    tip7: 'Identifiez les potions et les parchemins aussitôt que possible. Ne remettez pas cela au moment où vous en avez réellement besoin.',
    tip8: "Avoir un petit creux n'est pas mortel, la famine n'achève que les mal-portants.",
    tip10: "Ne laissez pas le Tengu s'échapper !",
    tip11: "Pour vivre longtemps, c'est chez Pixel-Market qu'il vous faut dépenser votre argent.",
    tip12:
      'Lorsque vous êtes attaqué par beaucoup de monstres en même temps, essayez de vous replier derrière une porte.',
    tip14:
      "Il n'y a aucun intérêt d'avoir plus d’une Ankh à la fois, car vous perdrez les autres lorsque vous ressusciterez.",
    tip15:
      'ATTENTION DANGER ! Une énorme machine peut causer des blessures, des amputations ou la mort !',
    tip16: 'Pixel-Market - De tout pour la vie.',
    tip17:
      'Lorsque vous améliorez une arme enchantée, il est possible que cet enchantement disparaisse.',
    tip20: 'Aucune arme autorisée en la présence de Sa Majesté !',
    tip21: 'En ce moment chez Pixel-Market, des promotions réservées aux chasseurs de démons.',
  },
  Chasm: {
    title: 'Gouffre',
    yes: 'Oui, je sais ce que je fais',
    no: "Non, j'ai changé d'avis",
    jump: 'Voulez vous vraiment plonger dans le gouffre ? Vous pourriez y passer.',
    onDeath: 'Vous êtes mort de votre chute...',
  },
  AlchemyPot: { selectSeed: 'Choisissez une graine à lancer' },
} satisfies Translation<typeof en, 'fr'>;
