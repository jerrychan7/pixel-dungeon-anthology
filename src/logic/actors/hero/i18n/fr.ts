// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'héros',
    levelUp: 'Niveau supérieur !',
    catchFire: 'Vous prenez feu !',
    paralysed: 'La paralysie vous gagne !',
    poisoned: 'Le poison vous gagne !',
    ooze: 'La vase caustique ronge votre chair. Lavez-la !',
    cantMove: 'Vous ne pouvez plus bouger !',
    weakened: 'Vos forces vous quittent !',
    blinded: 'Vous ne voyez plus rien !',
    furious: 'La fureur vous envahit !',
    furiousStatus: 'furieux',
    charmed: 'Vous êtes sous le charme !',
    crippled: 'Vos jambes vous lâchent !',
    bleeding: 'Vous saignez !',
    spinning: 'Tout tourne autour de vous !',
    leave: 'On ne quitte pas si facilement Pixel Dungeon.',
    somethingElse: 'Il y a autre chose ici',
    lockedChest: "Ce coffre est verrouillé et vous n'en avez pas la clé",
    lockedDoor: "Vous n'avez pas la bonne clé",
    noticed: 'Vous remarquez quelque chose.',
    search: 'fouiller',
    newLevel:
      "Bienvenue au niveau {level} ! Vous avez maintenant plus de santé et de concentration. Il vous est plus facile de toucher les ennemis et d'esquiver leurs attaques.",
    youNowHave: 'Vous avez obtenu : {item}',
  },
  WndResurrect: {
    message:
      'Vous avez péri, mais on vous accorde une autre chance de vaincre ce donjon. La saisissez-vous ?',
    yes: 'Oui, je me battrai !',
    no: "Non, j'abandonne",
  },
  HeroClass: {
    warrior: 'guerrier',
    warriorPerk1: 'Les guerriers commencent avec 11 points de Force.',
    warriorPerk2:
      'Les guerriers commencent avec une épée courte exclusive. Celle-ci pourra être « reforgée » pour améliorer une autre arme de mêlée.',
    warriorPerk3: 'Les guerriers sont moins efficaces avec les armes à distance.',
    warriorPerk4: 'Chaque ration redonne un peu de santé lors de sa consommation.',
    warriorPerk5: 'La potion de force est identifiée dès le début.',
    mage: 'mage',
    magePerk1:
      'Les Mages commencent avec une baguette de projectile magique exclusive. Cette baguette peut ensuite être « désenchantée » pour améliorer une autre baguette.',
    magePerk2: 'Les Mages rechargent leurs baguettes plus vite.',
    magePerk3: "Chaque aliment consommé restaure 1 charge à toutes les baguettes de l'inventaire.",
    magePerk4: 'Les Mages peuvent utiliser les baguettes comme arme de corps à corps.',
    magePerk5: "Le parchemin d'identification est identifié dès le début.",
    rogue: 'voleur',
    roguePerk1: 'Les voleurs commencent avec un anneau des ombres +1.',
    roguePerk2: "Les voleurs identifient le type d'un anneau en l'équipant.",
    roguePerk3:
      'Les voleurs maîtrisent les armures légères et esquivent mieux quand ils en portent une.',
    roguePerk4: 'Les voleurs détectent plus facilement les pièges et les portes cachées.',
    roguePerk5: 'Les voleurs survivent plus longtemps sans manger.',
    roguePerk6: 'Le parchemin de cartographie magique est identifié dès le début.',
    huntress: 'chasseresse',
    huntressPerk1: "Les chasseresses ne commencent qu'avec 15 points de Vie.",
    huntressPerk2: 'Les chasseresses commencent avec un boomerang exclusif améliorable.',
    huntressPerk3:
      "Les chasseresses sont expertes dans l'utilisation d'armes à distance et leur excès de force inflige des dommages supplémentaires lorsqu’elles y ont recours.",
    huntressPerk4: 'Les chasseresses gagnent plus de points de vie grâce aux perles de rosée.',
    huntressPerk5:
      "Les chasseresses détectent les monstres à proximité même s'ils sont cachés par des obstacles.",
  },
  HeroSubClass: {
    gladiator: 'gladiateur',
    gladiatorDesc:
      'Une attaque réussie avec une arme de mêlée permet au _Gladiateur_ de commencer un combo, durant lequel chaque nouvelle attaque réussie inflige plus de dégâts.',
    berserker: 'berserker',
    berserkerDesc:
      "Plus le _Berserker_ est entouré d'ennemis, plus il attaque vite. Quand il est sévèrement blessé, le _Berserker_ entre dans un état de furie sauvage et augmente significativement les dégâts qu'il inflige.",
    warlock: 'sorcier',
    warlockDesc:
      'Après avoir tué un ennemi, le _Sorcier_ consomme son âme. Cela soigne ses blessures et apaise sa faim.',
    battlemage: 'mage de guerre',
    battlemageDesc:
      'Quand il se bat avec une baguette à la main, le _Mage de guerre_ inflige des dégâts supplémentaires selon le nombre de charges actuel. Chaque coup réussi restaure 1 charge à cette baguette.',
    assassin: 'assassin',
    assassinDesc:
      "Quand il fait une attaque surprise, l'_Assassin_ inflige des dégâts supplémentaires à sa cible.",
    freerunner: 'traceur',
    freerunnerDesc:
      'Le _Traceur_ se déplace presque deux fois plus vite que la plupart des monstres. Quand il court, le traceur est beaucoup plus dur à toucher. Mais pour cela, il ne doit pas être encombré et ne pas être affamé.',
    sniper: "tireuse d'élite",
    sniperDesc:
      "La _Tireuse d'élite_ sait détecter les points faibles de l'armure ennemie et les ignorer quand elle utilise une arme à distance.",
    warden: 'gardienne',
    wardenDesc:
      "Les _Gardiennes_ ont une forte connexion avec les forces de la nature, ce qui leur donne la possibilité de collecter des perles de rosée et les graines des plantes. Fouler les hautes herbes leur octroie par ailleurs un bonus d'armure temporaire.",
  },
  Backpack: {
    name: 'sac à dos',
  },
} satisfies Translation<typeof en, 'fr'>;
