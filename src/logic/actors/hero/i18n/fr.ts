// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'vous',
    levelUp: 'Niveau supérieur !',
    catchFire: 'Vous prenez feu !',
    paralysed: 'Vous êtes paralysé !',
    poisoned: 'Vous êtes empoisonné !',
    cantMove: 'Vous êtes immobilisé !',
    weakened: 'Vous vous sentez affaibli !',
    blinded: 'Vous êtes aveuglé !',
    furious: 'Vous devenez furieux !',
    furiousStatus: 'furieux',
    charmed: 'Vous êtes charmé !',
    crippled: 'Vous êtes estropié !',
    bleeding: 'Vous saignez !',
    spinning: 'Tout tourne autour de vous !',
    somethingElse: 'Il y a autre chose ici',
    lockedChest: "Ce coffre est verrouillé et vous n'en avez pas la clé",
    lockedDoor: "Vous n'avez pas la bonne clé.",
    noticed: 'Vous remarquez quelque chose.',
  },
  WndResurrect: {
    yes: 'Oui, je me battrai !',
    no: "Non, j'abandonne",
  },
  HeroClass: {
    warrior: 'guerrier',
    warriorPerk1: 'Les guerriers commencent avec 11 points de Force.',
    warriorPerk2:
      'Les guerriers commencent avec une épée courte exclusive. Celle-ci pourra être "reforgée" pour améliorer une autre arme de mélée.',
    warriorPerk3: 'Les guerriers sont moins efficaces avec les armes à distance.',
    warriorPerk4: 'Chaque ration redonne un peu de santé lors de sa consommation.',
    warriorPerk5: 'Les potions de force sont identifiées dès le début.',
    magePerk1:
      'Les Mages commencent avec une baguette de projectile magique exclusive. Cette baguette peut ensuite être "désenchantée" pour améliorer une autre baguette.',
    magePerk2: 'Les Mages rechargent leurs baguettes plus vite',
    magePerk3:
      "Lorsque consommés, les aliments restaurent 1 charge de chaque baguette dans l'inventaire.",
    magePerk4: 'Les Mages peuvent utiliser les baguettes comme arme de corps-à-corps.',
    magePerk5: "Les Parchemins d'Identification sont identifiés dès le début.",
    rogue: 'voleur',
    roguePerk1: 'Les voleurs commencent avec un anneau des ténèbres +1.',
    roguePerk4: 'Les voleurs détectent plus facilement les pièges et les portes cachées.',
    roguePerk5: 'Les voleurs survivent plus longtemps sans manger.',
    roguePerk6: 'Les parchemins de vision magique sont identifiés dès le début.',
    huntress: 'chasseresse',
    huntressPerk1: "Les chasseresses ne commencent qu'avec 15 points de Vie.",
    huntressPerk2: 'Les chasseresses commencent avec un boomerang exclusif améliorable.',
    huntressPerk3:
      "Les chasseresses sont expertes dans l'utilisation d'armes à distance et leur excès de force inflige des dommages supplémentaires lorsqu\\’elles y ont recours.",
    huntressPerk4: 'Les chasseresses gagnent plus de points de vie en buvant la rosée.',
    huntressPerk5:
      "Les chasseresses détectent les monstres à proximité même s'ils sont cachés par des obstacles.",
  },
  HeroSubClass: {
    gladiator: 'gladiateur',
    gladiatorDesc:
      'Une attaque réussie avec une arme de mélée permet au _Gladiateur_ de commencer un combo, durant lequel chaque nouvelle attaque réussie inflige plus de dégâts.',
    berserker: 'berserker',
    berserkerDesc:
      "Quand il est sévèrement blessé, le _Berzerker_ entre dans un état de furie sauvage et augmente significativement les dégâts qu'il inflige.",
    warlock: 'sorcier',
    warlockDesc:
      'Après avoir tué un ennemi, le _Sorcier_ consomme son âme. Cela soigne ses blessures et apaise sa faim.',
    battlemage: 'mage de guerre',
    battlemageDesc:
      'Quand il se bat avec un sceptre à la main, le _Mage de bataille_ inflige des dégâts supplémentaires en fonction du nombre de charges du sceptre. Chaque attaque réussie restaure 1 charge à ce sceptre.',
    assassinDesc:
      "Quand il fait une attaque surprise, l'_Assassin_ inflige des dégâts supplémentaires à sa cible.",
    freerunner: 'traceur',
    freerunnerDesc:
      'Le _Coureur_ se déplace presque deux fois plus vite que la plupart des monstres. Quand il court, le coureur est beaucoup plus dur à toucher. Mais pour cela, il ne doit pas être encombré et ne pas être affamé.',
    sniper: "tireuse d'élite",
    sniperDesc:
      "Les _Snipers_ sont capables de détecter les points faibles dans l'armure d'un ennemi, infligeant des dégats ignorant cette protection lors de l'utilisation d'armes à distance. ",
    warden: 'gardienne',
    wardenDesc:
      "Les _Gardiennes_ ont une forte connexion avec les forces de la nature, ce qui leur donne la possibilité de collecter plus de rosée et des graines sur les plantes. Fouler des herbes hautes leur octroie par ailleurs un bonus d'armure temporaire.",
  },
  Backpack: {
    name: 'sac à dos',
  },
} satisfies Translation<typeof en, 'fr'>;
