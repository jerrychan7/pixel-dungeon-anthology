// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Vous entendez quelque chose mourir au loin',
    description: 'La vraie description arrive bientôt !',
    yell: '{name} : « {line} » ',
    exp: '{exp} XP',
  },
  Sleeping: {
    status: '{name} : en train de dormir',
  },
  Wandering: {
    status: '{name} : en train de vagabonder',
  },
  Hunting: {
    status: '{name} : en pleine chasse',
  },
  Fleeing: {
    status: '{name} : en fuite',
  },
  Passive: {
    status: '{name} : sans réaction',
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
  CursePersonification: {
    name: 'incarnation de la malédiction',
    desc: "Cette créature ressemble au fantôme triste, mais des ténèbres tourbillonnent autour d'elle. Son visage exprime le désespoir.",
  },
  DM300: {
    name: 'DM-300',
    desc: "Cette machine fut créée par les nains il y a bien des siècles. Puis les nains ont commencé à remplacer les machines par des golems, des élémentaires et même des démons. Cela a mené à la perte de leur civilisation. Le DM-300 et les autres machines étaient utilisés pour la construction, l'exploitation des mines, et dans certains cas, à la défense de la ville.",
    otherName: 'DM-350',
    repairs: 'Le DM-300 se répare !',
    missionFailed: 'Echec de la mission. Extinction du système.',
    unauthorised: 'Personnel non autorisé détecté.',
  },
  Elemental: {
    name: 'élémentaire de feu',
    desc: 'Les élémentaires de feu sont les résidus des invocations de plus grandes entités. Leur nature est trop chaotique pour être contrôlée, même par les démonologues les plus puissants.',
  },
  Eye: {
    name: 'œil maléfique',
    desc: 'L\'un des autres noms de ce démon est "orbe de la haine", car lorsqu\'il aperçoit un ennemi, il utilise son regard transperçant sans retenue, ignorant ses alliés et les blessants souvent.',
    deathgaze: '{name} : son regard perçant vous a tué...',
  },
  FetidRat: {
    name: 'rat fétide',
    defenseVerb: 'esquivé',
    desc: "Ce rat marsupial est plus gros que les autres. Il est entouré d'un nuage nauséabond.",
  },
  Gnoll: {
    name: 'éclaireur gnoll',
    desc: "Les Gnolls sont des humanoïdes à l'aspect de hyène. Ils habitent les égouts et les donjons, s'aventurant de temps en temps à la surface pour des pillages. L'éclaireur gnoll est un membre de base de la meute, moins fort que les brutes et moins intelligent que les chamans.",
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'bloqué',
    desc: 'Les nains ont essayé de combiner leurs connaissances en mécanique avec leur nouveaux pouvoirs engageant les pouvoirs des élémentaires. Ils utilisèrent les esprits de la terre comme "âmes" pour les corps mécaniques des golems, qu\'ils pensaient être les plus dociles de tous. Malgré cela, la plus petite erreur dans le rituel pouvait déclencher un débordement.',
  },
  Goo: {
    name: 'Goo',
    desc: 'On sait peu de choses sur Goo. Il est bien possible que ce ne soit même pas une créature, mais un amas de substances venues des égouts qui a acquis un embryon de libre arbitre.',
    spawnName: 'rejeton de Goo',
    pumping: 'Le Goo commence à pomper son énergie !',
    glurp: 'glurp... glurp...',
    glurpGlurp: 'GLOU-GLOU !',
  },
  King: {
    name: 'Roi des nains',
    defenseVerb: 'paré',
    desc: "Le dernier roi des nains était connu pour sa profonde compréhension des processus de la vie et de la mort. Il persuada des membres de sa cour de participer à un rituel censé leur accorder la jeunesse éternelle. Au final, il fut le seul à l'obtenir, avec en prime une armée de morts-vivants.",
    otherName: 'Roi des nains mort-vivant',
    cannotKill: 'Vous ne pouvez pas me tuer, {hero}... Je suis... immortel...',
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
    desc: "Les mimiques sont des créatures magiques qui peuvent prendre la forme qu'elles souhaitent. Dans les donjons, elles choisissent presque toujours celle d'un coffre au trésor, car elles savent comment attirer les aventuriers.",
  },
  Monk: {
    name: 'moine nain',
    defenseVerb: 'paré',
    desc: "Ces moines sont des fanatiques, ils se sont dévoués à protéger les secrets de leur cité des intrus. Ils n'utilisent pas d'armure ou d'armes, se reposant uniquement sur le combat à mains nues.",
    disarm: '{name} vous désarme ! Arme arrachée de vos mains : {weapon}.',
  },
  Piranha: {
    name: 'piranha géant',
    desc: 'Ces poissons carnivores ne sont pas des habitants naturels des eaux des sous-sols. Ils ont été amenés spécifiquement pour protéger les trésors submergés.',
  },
  Rat: {
    name: 'rat marsupial',
    desc: 'Les rats marsupiaux sont des habitants des égouts agressifs, mais plutôt faibles. Ils peuvent se révéler dangereux en grand nombre.',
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
    desc: "Les gnolls les plus intelligents peuvent maîtriser de la magie chamanique. Les chamans gnolls préfèrent les sorts de combat pour compenser leur manque de force, n'hésitant pas à les utiliser sur ceux qui remettent leur statut en question dans la tribu.",
    lightning: '{name} : son éclair vous a tué...',
  },
  Shielded: {
    name: 'brute en armure',
    defenseVerb: 'bloqué',
  },
  Skeleton: {
    name: 'squelette',
    defenseVerb: 'bloqué',
    desc: 'Les squelettes sont composés des os cadavériques des aventuriers malchanceux et des résidents du donjon, animés par la magie noire venant des profondeurs. Quand ils subissent assez de dommages, ils se désintègreront dans une explosion osseuse.',
    explosion: "Vous avez été tué par l'explosion des os...",
  },
  Spinner: {
    name: 'araignée des cavernes',
    desc: "Ces araignées verdâtres et poilues évitent le combat direct, préférant attendre à distance alors que leurs victimes, prises dans leur toile, succombent lentement d'une morsure empoisonnée.",
  },
  Statue: {
    name: 'statue animée',
    desc: "On pourrait croire que ce n'est qu'une autre vilaine statue de ce donjon, mais ses yeux rouges et luisants la trahissent. Si la statue est faite de pierre, l'arme qu'elle tient a l'air bien réelle : _{weapon}_.",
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
    desc: "Les Tengu sont les membres d'un ancien clan d'assassins, lui aussi appelé Tengu. Ces assassins sont réputés pour leur large usage des shurikens et des pièges.",
    otherName: 'souvenir de Tengu',
    freeAtLast: 'Enfin libre...',
    gotcha: 'Je te tiens, {hero} !',
  },
  Thief: {
    name: 'voleur fou',
    desc: "Les profondeurs du donjon ont toujours été la cachette de criminels en tout genre. Tous n'ont pas su garder l'esprit clair pendant ces longues périodes loin de la lumière du jour. Il y a longtemps que ces voleurs et bandits fous ont oublié qui ils sont et pourquoi ils volent.",
    stole: '{name} vous a volé quelque chose : {item} !',
    carries: '\n\n{name} transporte quelque chose : _{item}_. Volé, évidemment.',
  },
  Warlock: {
    name: 'nain sorcier',
    desc: 'Quand les nains délaissèrent la mécanique pour les arts occultes, les sorciers prirent le pouvoir dans la ville. Ils commencèrent par la magie élémentaire, mais passèrent vite à la démonologie et à la nécromancie.',
    shadowBolt: '{name} : sa flèche des ténèbres vous a tué...',
  },
  Wraith: {
    name: 'spectre',
    defenseVerb: 'esquivé',
    desc: "Un spectre est l'esprit vengeur d'un pécheur, dont le tombeau ou la tombe a été dérangé. Étant une entité éthérée, il est très difficile à toucher avec une arme normale.",
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'écho de Yog-Dzewa',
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
