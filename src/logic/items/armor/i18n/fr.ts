// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item} vous enserre douloureusement',
    identify:
      "Vous connaissez maintenant assez bien cette armure ({item}) pour l'identifier : {result}.",
    broken: "{item} (hors d'usage) :{str}",
    incompatible:
      "L'interaction entre différents types de magie a effacé le glyphe de cette armure !",
    enchanted: 'Elle est enchantée.',
    absorb: "\n\nAbsorption de dégâts de {name} : jusqu'à {absorb} points par attaque. ",
    encumberedWorn:
      '\n\nVotre force est inadéquate, vous êtes ralenti et votre défense est diminuée. ',
    encumberedUnworn:
      '\n\nVotre force est inadéquate, porter cette armure vous ralentira et diminuera votre défense. ',
    typical:
      "\n\nValeurs typiques ({name}) : absorbe jusqu'à {absorb} points de dégâts par attaque et requiert {str} points de force. ",
    tooHeavy: 'Cette armure est probablement trop lourde pour vous. ',
    wearing: '\n\nVous portez actuellement : {name}.',
    wearingCursed:
      '\n\nVous portez actuellement : {name}. Cette armure est maudite, vous ne pouvez pas la retirer.',
    lurking: '\n\nVous sentez une magie malveillante tapie dans cette armure : {name}.',
  },
  ClassArmor: {
    lowHealth: 'Votre santé est trop basse !',
    notEquipped: 'Vous devez porter cette armure pour utiliser son pouvoir spécial !',
    info: "Ca a l'air génial !",
  },
  ClothArmor: {
    name: 'armure en lin',
    info: 'Cette armure légère offre une protection succincte.',
  },
  HuntressArmor: {
    noEnemies: "Pas d'ennemis en vue",
    notHuntress: 'Seules les chasseresses peuvent porter cette armure !',
    name: 'cape de la chasseresse',
    info: "Une chasseresse équipée d'une telle cape peut créer de multiples lames spectrales. Chacune de ces lames ciblera un seul ennemi dans le champ de vision de la chasseresse, infligeant des dommages dépendant de son arme de mêlée actuellement équipée.",
  },
  LeatherArmor: {
    name: 'armure de cuir',
    info: "Armure faite de peaux de monstre tannées. Pas aussi légère qu'une armure en lin, mais elle offre une meilleure protection.",
  },
  MageArmor: {
    notMage: 'Seuls les mages peuvent porter cette armure !',
    name: 'robe de mage',
    info: 'Vêtu de cette somptueuse robe, un mage peut lancer un sort de lave en fusion : tous les ennemis dans son champ de vision prennent feu et ne peuvent plus bouger.',
  },
  MailArmor: {
    name: 'armure de mailles',
    info: 'De fins anneaux de métal reliés entre eux pour en faire une armure solide mais flexible.',
  },
  PlateArmor: {
    name: 'armure de plates',
    info: "D'énormes plaques de métal jointes formant une armure offrant une protection inégalée aux aventuriers assez forts pour supporter son poids éreintant.",
  },
  RogueArmor: {
    fov: 'Vous pouvez seulement sauter à un endroit libre dans votre champ de vision',
    notRogue: 'Seuls les voleurs peuvent porter cette armure !',
    name: 'costume de shinobi',
    prompt: "Choisissez l'endroit où vous voulez sauter",
    info: 'Vêtu de ce sombre costume, un voleur peut exécuter un tour appelé « bombe de fumée » (sans véritables explosifs) : il aveugle les ennemis qui pouvaient le voir et bondit de côté.',
  },
  ScaleArmor: {
    name: "armure d'écailles",
    info: 'Les écailles de métal fixées sur cette veste de cuir en font une armure souple offrant une protection efficace.',
  },
  WarriorArmor: {
    notWarrior: 'Seuls les guerriers peuvent porter cette armure !',
    name: 'armure du guerrier',
    prompt: 'Choisissez la direction du bond',
    info: "Bien qu'elle semble lourde, cette armure permet à un guerrier d'effectuer un bond héroïque vers un endroit visé et de s'y abattre en étourdissant tous les ennemis voisins.",
  },
} satisfies Translation<typeof en, 'fr'>;
