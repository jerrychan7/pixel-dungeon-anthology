// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Vous entendez quelque chose mourir au loin',
    description: 'La vraie description arrive bientôt !',
  },
  Sleeping: {
    status: 'Ce {name} dort',
  },
  Wandering: {
    status: 'Ce {name} vagabonde',
  },
  Hunting: {
    status: 'Ce {name} chasse',
  },
  Fleeing: {
    status: 'Ce {name} prend la fuite',
  },
  Passive: {
    status: 'Ce {name} est passif',
  },
  Acidic: {
    name: 'scorpion acide',
  },
  Albino: {
    name: 'rat albinos',
  },
  Bandit: {
    name: 'bandit fou',
  },
  Bat: {
    name: 'chauve-souris vampire',
    defenseVerb: 'esquivé',
    desc: 'Ces résidents des grottes, rapides et teigneux, peuvent vaincre des ennemis bien plus gros en regagnant leur santé à chaque morsure réussie.',
  },
  Brute: {
    name: 'brute gnoll',
    desc: 'Les brutes sont les plus grands, les plus forts et les plus résistants de tous les gnolls. Quand ils sont sérieusement blessés, ils passent en mode berzerk, infligeant encore plus de dégâts à leurs ennemis.',
    enraged: '{name} devient enragé !',
    enragedStatus: 'enragé',
  },
  Crab: {
    name: "crabe d'égout",
    defenseVerb: 'paré',
    desc: 'Ces énormes crabes sont au sommet de la chaîne alimentaire dans les égouts. Ils sont très rapides et leur exosquelette épais peut résister à des coups puissants.',
  },
  DM300: {
    name: 'DM-300',
    desc: "Cette machine fut créée par les nains il y a bien des siècles. Puis les nains ont commencé à remplacer les machines par des golems, des élémentaires et même des démons. Cela a mené à la perte de leur civilisation. Le DM-300 et les autres machines étaient utilisés pour la construction, l'exploitation des mines, et dans certains cas, à la défense de la ville. ",
    repairs: 'Le DM-300 se répare !',
    missionFailed: 'Echec de la mission. Extinction du système.',
  },
  Elemental: {
    name: 'élémentaire de feu',
    desc: 'Les élémentaires de feu sont les résidus des invocations de plus grandes entités. Leur nature est trop chaotique pour être contrôlée, même par les démonologues les plus puissants.',
  },
  Eye: {
    name: 'œil maléfique',
    desc: 'L\'un des autres noms de ce démon est "orbe de la haine", car lorsqu\'il aperçoit un ennemi, il utilise son regard transperçant sans retenue, ignorant ses alliés et les blessants souvent.',
    deathgaze: "le regard perçant de l'{name} vous a tué...",
  },
  FetidRat: {
    name: 'rat fétide',
    defenseVerb: 'esquivé',
    desc: "Ce rat est plus gros que les autres. Il est entouré d'un nuage nauséabond.",
  },
  Gnoll: {
    name: 'éclaireur gnoll',
    desc: "Les Gnolls sont des humanoïdes à l'aspect de hyène. Ils habitent les égouts et les donjons, s'aventurant de temps en temps à la surface pour des pillages. Les éclaireurs gnolls sont les membres de base de la meute, pas aussi forts que les brutes et pas aussi intelligents que les shamans.",
  },
  Golem: {
    defenseVerb: 'bloqué',
    desc: 'Les nains ont essayé de combiner leurs connaissances en mécanique avec leur nouveaux pouvoirs engageant les pouvoirs des élémentaires. Ils utilisèrent les esprits de la terre comme "âmes" pour les corps mécaniques des golems, qu\'ils pensaient être les plus dociles de tous. Malgré cela, la plus petite erreur dans le rituel pouvait déclencher un débordement.',
  },
  Goo: {
    name: 'Goo',
    pumping: 'Le Goo commence à pomper son énergie !',
  },
  King: {
    name: 'Roi des Nains',
    defenseVerb: 'paré',
    cannotKill: 'Tu ne peux pas me tuer, {hero}... Je suis... immortel...',
    arise: 'Levez-vous, esclaves !',
    howDare: 'Comment osez-vous !',
  },
  Undead: {
    name: 'mort-vivant nain',
    defenseVerb: 'bloqué',
    desc: 'Ces nains morts-vivants, créés par le roi des nains, furent des membres de sa cour. Ils ressemblent à des squelettes portant une quantité impressionnante de poils sur le visage.',
  },
  Mimic: {
    name: 'mimique',
  },
  Monk: {
    name: 'moine nain',
    defenseVerb: 'paré',
    desc: "Ces moines sont des fanatiques, ils se sont dévoués à protéger les secrets de leur cité des intrus. Ils n'utilisent pas d'armure ou d'armes, se reposant uniquement sur le combat à mains nues.",
    disarm: '{name} vous a arraché le {weapon} des mains !',
  },
  Piranha: {
    name: 'piranha géant',
    desc: 'Ces poissons carnivores ne sont pas des habitants naturels des eaux des sous-sols. Ils ont été amenés spécifiquement pour protéger les trésors submergés.',
  },
  Rat: {
    name: 'rat marsupial',
    desc: 'Les rats géants sont des habitants des égouts agressifs, mais plutôt faibles. Ils peuvent se révéler dangereux en grand nombre.',
  },
  Scorpio: {
    name: 'scorpion',
    desc: 'Ces énormes arachnides démoniaques évitent le combat rapproché à tout prix, tirant des épines empoisonnées et crantées sur de longues distances.',
  },
  Senior: {
    name: 'moine supérieur',
  },
  Shaman: {
    name: 'chaman gnoll',
    desc: "Les gnolls les plus intelligents peuvent maîtriser de la magie shamanique. Les gnoll shamans préfèrent les sorts de combat pour compenser leur manque de force, n'hésitant pas à les utiliser sur ceux qui remettent leur statut en question dans la tribu.",
    lightning: "L'éclair du {name} vous a tué...",
  },
  Shielded: {
    name: 'brute en armure',
    defenseVerb: 'bloqué',
  },
  Skeleton: {
    name: 'squelette',
    defenseVerb: 'bloqué',
    desc: 'Les squelettes sont composés des os cadavériques des aventuriers malchanceux et des résidents du donjon, animés par la magie noire venant des profondeurs. En les blessant suffisamment, ils se désintègreront dans une explosion osseuse.',
    explosion: "Vous avez été tué par l'explosion des os...",
  },
  Spinner: {
    name: 'araignée des cavernes',
    desc: "Ces araignées verdâtres et poilues évitent le combat direct, préférant attendre à distance alors que leurs victimes, prises dans leur toile, succombent lentement d'une morsure empoisonnée.",
  },
  Statue: {
    name: 'statue animée',
  },
  Succubus: {
    name: 'succube',
    desc: "Les succubes sont des démons ayant l'aspec de jeunes femmes séductrices ( d'un point de vue gothique ). En utilisant leur magie, ils peuvent envoûter un héros, qui deviendra incapable d'attaquer quoi que ce soit avant la fin de l'envoûtement.",
  },
  Swarm: {
    name: 'essaim de mouches',
    defenseVerb: 'esquivé',
    desc: 'Le mortel essaim de mouches bourdonne avec colère. Toute attaque non magique le coupera en deux essaims plus petits mais tout aussi dangereux.',
  },
  Tengu: {
    name: 'Tengu',
    freeAtLast: 'Enfin libre...',
    gotcha: 'Je te tiens, {hero} !',
  },
  Thief: {
    name: 'voleur fou',
    stole: '{name} vous a volé votre {item} !',
  },
  Warlock: {
    name: 'nain sorcier',
    shadowBolt: 'La flèche des ténèbres du {name} vous a tué...',
  },
  Wraith: {
    name: 'spectre',
    defenseVerb: 'esquivé',
    desc: "Un spectre est l'esprit vengeur d'un pécheur, dont le tombeau ou la tombe a été dérangé. Étant une entité éthérée, elle est très difficile à toucher avec une arme normale.",
  },
  Yog: {
    name: 'Yog-Dzewa',
    desc: "Yog-Dzewa est une divinité ancestrale, une puissante entité venant des méandres du chaos. Un siècle plus tôt, les nains ont gagné la guerre de justesse contre son armée de démons, mais furent incapables de tuer leur dieu. A la place, ils l'ont enfermé dans les grands halls sous leur cité, espérant qu'il soit trop faible pour revenir un jour.",
    hope: "L'espoir n'est qu'une illusion...",
  },
  RottingFist: {
    name: 'poing pourrissant',
  },
  BurningFist: {
    name: 'poing enflammé',
  },
  Larva: {
    name: 'larve de dieu',
  },
} satisfies Translation<typeof en, 'fr'>;
