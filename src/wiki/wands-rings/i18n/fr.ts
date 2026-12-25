import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Tous les anneaux',
  looks: 'Apparences avant identification (mélangées à chaque partie)',
  charges: 'Charges',
  recharge: 'Tours par charge',
  mageRecharge: 'Tours par charge (mage)',
  uses: 'Utilisations avant de casser',
  wornTurns: 'Tours portés avant de casser',
  never: 'Jamais',
  melee: 'Dégâts en mêlée',
  notSold: 'Les boutiques ne vendent ni baguettes ni anneaux.',
  share: 'Part des baguettes aléatoires',
  onTarget: 'Dégâts',
  jump: 'Dégâts après un saut',
  water: "Dégâts dans l'eau",
  range: 'Portée (cases)',
  oneTarget: 'Une cible',
  twoTargets: 'Deux cibles',
  threeTargets: 'Trois cibles',
  burning: 'Durée du feu (tours)',
  radius: 'Rayon (cases)',
  centerDamage: 'Dégâts au centre',
  edgeDamage: 'Dégâts au bord',
  paralysisChance: 'Paralysie au centre',
  poisonTotal: 'Dégâts totaux',
  effectTurns: 'Tours',
  actionTime: "Durée d'une action d'un tour au début",
  sheep: 'Moutons',
  sheepTurns: 'Durée des moutons (tours)',
  blinkDistance: 'Distance (cases)',
  reachDistance: 'Portée (cases)',
  accuracy: 'Précision',
  evasion: 'Esquive',
  actionCost: 'Temps de chaque action',
  regenTurns: 'Tours par PV',
  hungerRate: 'Vitesse de la faim',
  wake: 'Un ennemi endormi se réveille (par tour)',
  spot: 'Un ennemi errant vous repère (par tour)',
  noRingOf: "{label}, sans l'anneau : {value}",
  noRing: "Sans l'anneau : {value}",
  powerBonus: 'Niveau des baguettes modifié de',
  resist: 'Chances de résister',
  debuffTime: 'Durée des effets négatifs',
  seed: 'Graine',
  dew: 'Perle de rosée',
  recharging:
    "Les baguettes dans le sac à dos se rechargent aussi. Chez un mage, une baguette se recharge d'autant plus vite que son niveau est élevé.",
  generatedWand: 'Une baguette générée au hasard est +{a} ({zero}), +{b} ({one}) ou +{c} ({two}).',
  meleeRule: 'Seul le mage peut équiper une baguette comme arme de mêlée.',
  mergeExample: 'Par exemple, +{a} et +{b} donnent +{result}.',
  slowness:
    "Plus il reste de tours, plus la cible est lente. Elle accélère de nouveau à mesure que l'effet s'épuise : la « moitié de la vitesse » annoncée par la description du jeu n'est donc pas exacte. Utiliser encore la baguette ajoute au temps restant.",
  amok: 'Utiliser encore la baguette ajoute au temps restant.',
  flock:
    "Les moutons ne peuvent pas être tués, bloquent la vue et déclenchent les pièges situés sous eux. Il peut y en avoir moins s'il y a peu de place.",
  ringBreak:
    "Les anneaux +{from} ou plus s'usent quand on les porte. Un anneau cassé agit comme un +{broken}.",
  stackAdd: 'Deux de ces anneaux additionnent leurs niveaux. Deux +{one} donnent {value}.',
  stackSatiety: 'Deux de ces anneaux additionnent leurs niveaux. Deux +{one} donnent {value}.',
  stackMending: 'Deux de ces anneaux additionnent leurs niveaux. Deux +{one} donnent {value}.',
  haste: 'Par tour, il ne fait ni recharger les baguettes ni monter la faim plus vite.',
  shadows:
    'Le tableau vaut pour un ennemi à {distance} cases qui peut vous voir et ne vole pas. Les ennemis plus proches vous remarquent plus facilement.',
  elementsSources: 'Sources auxquelles il permet de résister :',
  fromAvalanche: "au centre ; moins en s'éloignant",
  missileCharges: 'Charges ({wand})',
  missileAt: 'Dégâts : {wand} +{base}',
  battlemage: '{name} : bonus',
  disenchant:
    'Désenchanter (seulement si elle est améliorée) : la {wand} est détruite et une autre baguette gagne un niveau. Cela prend {turns}.',
  lightning:
    "La foudre saute sur une créature au hasard à côté de celle touchée, et continue tant qu'il y a une nouvelle cible et des dégâts à infliger, de moins en moins à chaque saut. Elle peut vous atteindre. Les créatures dans l'eau subissent le double de dégâts, sauf si elles volent. L'{ring} permet d'y résister.",
  disintegration:
    "Le rayon traverse toutes les créatures sur sa trajectoire, à portée, et chaque créature en plus le renforce contre toutes. Il détruit les portes et les panneaux et aplatit les hautes herbes. L'{ring} ne change pas sa portée.",
  firebolt:
    "La boule de feu enflamme aussi la case d'arrivée et les cases inflammables sur son trajet. L'effet {burning} dure jusqu'à {turns} ; il peut s'éteindre plus tôt, et l'eau l'éteint.",
  power:
    "Il modifie les dégâts, la durée et la portée des baguettes (pas les charges ni la recharge, ni les dégâts en mêlée, ni la portée de la {wand}). L'effet d'une baguette ne descend jamais sous +{base}.",
  detection:
    "L'enfiler déclenche une fouille. Avec deux anneaux, seul le niveau positif le plus élevé compte, et les niveaux négatifs s'additionnent.",
  haggler:
    'Les prix des boutiques passent à {factor} du prix normal ; ce que vous gagnez en vendant ne change pas. Il ne peut pas être amélioré et ne casse jamais.',
  elements:
    "Résister n'est pas être immunisé : quand cela arrive, un coup de {amount} points de dégâts en inflige {damage}. La colonne de durée ne concerne que les sources qui tiennent compte de cet anneau, entre autres : {list}. Les durées fixes, comme la paralysie de la {avalanche}, ne changent pas.",
  allWands: 'Toutes les baguettes',
  selfCondition: "quand l'effet vous atteint vous-même",
  searchRadius: 'Rayon de fouille en cases (en fouillant et en marchant)',
  noticeChance: 'Chances par case cachée en marchant, par rapport à sans anneau',
  herbalism:
    "Chances à chaque fois que des hautes herbes sont piétinées. Un anneau de niveau négatif empêche d'obtenir graines et rosée, qu'il soit maudit ou non ; un anneau maudit de niveau positif augmente quand même les chances. Certains défis suppriment totalement ce butin.",
  grassWall: 'Cases de hautes herbes : tir sur un long mur',
  grassTarget: 'Cases de hautes herbes : tir sur une créature à découvert',
  selfZap:
    'Viser, juste à côté de vous, un mur ou toute autre chose infranchissable (sauf une porte close) arrête le projectile sur vous. Chaque baguette indique ce que cela fait.',
  selfHit: 'En visant un mur voisin : le tir vous touche.',
  selfLightning:
    'En visant un mur voisin : la foudre vous touche et peut sauter de vous à une autre créature.',
  selfAvalanche: 'En visant un mur voisin : les rochers tombent autour de vous et vous touchent.',
  selfRegrowth:
    "En visant un mur voisin : si vous êtes sur du sol ou de l'herbe, de hautes herbes poussent sous vous et vous enracinent.",
  selfTeleport: 'En visant un mur voisin : vous êtes téléporté à un endroit au hasard.',
  selfAmok:
    "En visant un mur voisin : vous recevez l'effet {vertigo} (et non la folie furieuse) pendant {turns}.",
  selfFlock: 'En visant un mur voisin : les moutons apparaissent autour de vous.',
  selfBlink: 'En visant un mur voisin : vous restez où vous êtes.',
  selfNothing: 'En visant un mur voisin : il ne se passe rien, mais une charge est dépensée.',
  teleport: "Les améliorations ne changent pas l'effet de la téléportation.",
  wandBreak:
    "Seules les baguettes améliorées s'usent. Une baguette cassée garde son maximum de charges, mais ses effets, ses dégâts en mêlée et la vitesse de recharge du mage retombent à +{base} ; la portée de la {wand} ne change pas.",
  zapTime:
    "Utiliser une baguette prend {turns}, même sans charge (il ne se passe alors rien). Un projectile dépasse une case vide et continue jusqu'à un mur ou à ce qui bloque la vue, comme une porte close ou des hautes herbes. Les créatures sur le trajet l'arrêtent, sauf pour ces baguettes : {through}.",
  merge:
    'Fusionner : avec deux baguettes du même type, celle sur laquelle vous choisissez « Fusionner » est consommée et celle que vous désignez ensuite prend le plus haut des deux niveaux, plus un. Les charges restantes de la baguette consommée sont perdues. Cela prend {turns}.',
  battlemageRule:
    "Un {name} qui frappe avec une baguette gagne d'abord une charge (si le coup fait des dégâts et que la baguette n'est pas pleine), puis ajoute des dégâts égaux au nombre de charges : rien n'est ajouté si l'armure absorbe tout le coup et qu'il n'y a aucune charge. Avec une baguette pleine, les dégâts en plus s'appliquent toujours et la baguette s'use un peu. Le maximum de dégâts en plus égale le maximum de charges : il est donc plus élevé pour la {wand}.",
  regrowth:
    "Le sol nu sur le trajet se couvre d'herbe. De hautes herbes se répandent à partir du point d'arrivée du projectile si cette case est du sol ou de l'herbe, et la créature qui s'y trouve reçoit l'effet {roots}. La quantité qui pousse dépend des murs autour.",
  avalanche:
    "Les rochers tombent au point d'arrivée du projectile et blessent les créatures de la zone, vous compris. Les survivants peuvent être paralysés pendant {turns} ; de nouveaux dégâts peuvent y mettre fin plus tôt. Les dégâts et les chances de paralysie diminuent en s'éloignant du centre. Tous les pièges de la zone se déclenchent et les hautes herbes sont piétinées.",
  blink:
    "Vous allez aussi loin que le projectile, jusqu'à la distance ci-dessous au plus. Si une créature barre le passage, vous vous arrêtez à côté d'elle. L'arrivée peut déclencher un piège ou vous faire tomber dans un gouffre.",
  reach:
    "Sur les cases traversées, les pièges se déclenchent, les hautes herbes sont piétinées et les portes ouvertes se ferment. La première créature rencontrée échange sa place avec vous. La première pile d'objets arrête le tir : les objets posés au sol viennent à vous ; les coffres, les tombes et les ossements sont ouverts à distance ; les objets en vente, les coffres fermés à clé et les coffres en cristal restent intacts.",
  satiety:
    "À +{stop}, la faim cesse de monter ; si les niveaux additionnés dépassent cette valeur, elle redescend. Une fois que vous êtes affamé, l'anneau n'a plus d'effet.",
  gasElectric: 'gaz toxique, pièges de foudre',
  ringShare:
    "L'{haggler} et l'{thorns} n'apparaissent jamais au hasard. Chacun des {count} autres anneaux représente {share} des anneaux aléatoires.",
  ringLevels:
    "Un anneau trouvé au hasard est de niveau {goodLevels} ({good}), ou bien maudit, de niveau {badLevels} ({bad}). L'{haggler} et l'{thorns} sont toujours +{fixed}. La récompense de quête du {imp} a un niveau plus élevé, mais elle est maudite. On ne peut pas retirer un anneau maudit tant que la malédiction n'est pas levée, par exemple avec le {scroll}. Enfiler un anneau prend {turns}.",
  wandmakerWand:
    'Les baguettes données par le {wandmaker} ont un niveau de plus que les baguettes aléatoires.',
  cursedPrice:
    "Les prix des niveaux négatifs sont ceux d'un anneau maudit ; une fois la malédiction levée, ces anneaux se vendent : {list}.",
  accuracyNote: 'Ce nombre multiplie votre précision, pas vos chances de toucher : voir {page}.',
  evasionNote: "Ce nombre multiplie votre esquive, pas vos chances d'esquiver : voir {page}.",
  thorns:
    "Seules les attaques ordinaires sont renvoyées : une partie, tirée au hasard, des dégâts qui restent après votre armure, soit {damage} pour un coup de {amount}. La foudre à distance du {shaman}, la flèche des ténèbres du {warlock}, le regard de l'{eye} et l'attaque à distance du {fist} ne sont pas renvoyés. Il ne peut pas être amélioré et ne casse jamais.",
  shopkeeper:
    "Le {shopkeeper} s'en va dès que des dégâts ou un effet l'atteignent : attention aux baguettes qui touchent plusieurs créatures.",
  effectNote: "L'{ring} modifie la puissance des effets des baguettes, sauf la téléportation.",
  poison: 'Le poison inflige des dégâts à chaque tour, de moins en moins vers la fin.',
  higher: 'À +{level} :',
  tableTop: "Les tableaux vont jusqu'à +{shown} ; les niveaux plus élevés suivent la même règle.",
  onlyFirst:
    "Deux anneaux identiques ({power}, {elements} ou {herbalism}) ne s'additionnent pas : un seul des deux agit, en principe le premier enfilé. Si celui-ci est amélioré ou casse, l'autre prend le relais.",
  teleportFails: "La téléportation échoue à ces étages : {floors}, ainsi qu'au dernier étage.",
  startsWith: 'Le {hero} en a un au départ.',
  startsOnly: "Le {hero} en a une au départ ; elle n'apparaît jamais au hasard.",
  foundRange: 'environ {min}–{max}%, dont environ {vault}% dans la {room}',
  foundSame: 'environ {max}%, dont environ {vault}% dans la {room}',
  meatOnly: 'seulement avec la {meat}',
} satisfies WikiTranslation<typeof en>;
