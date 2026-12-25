import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    "Les enchantements se trouvent sur les armes et peuvent agir quand vous touchez. Les glyphes se trouvent sur les armures et peuvent agir quand vous êtes touché. Un objet n'en porte qu'un à la fois.",
  sources:
    "Sources : lire un {scroll} en place un sur une arme de mêlée, un {boomerang} ou une armure, en remplaçant celui qui s'y trouve par un autre ; cela lève aussi la malédiction et répare entièrement l'objet. Une arme de mêlée ou une armure trouvée peut déjà en avoir un (arme : {weapon}, armure : {armor}). L'arme tenue par la {statue} est toujours enchantée.",
  price:
    "Une arme de mêlée enchantée, ou une armure à glyphe autre qu'une armure de classe, vaut {percent} de plus.",
  broken:
    "Un niveau inférieur à zéro compte comme zéro pour les chances et les effets, de même qu'un objet cassé.",
  blockTitle: 'Les armures à glyphe absorbent plus',
  block:
    "Quel que soit le glyphe, une armure qui en porte un peut absorber plus de dégâts. L'armure de classe garde la protection qu'elle avait à sa fabrication : un glyphe ajouté plus tard ne l'augmente pas.",
  classGold: "L'armure de classe coûte {gold} pièces d'or par coup reçu.",
  extraBlock: 'Dégâts absorbés en plus (maximum)',
  weaponList: "Enchantements d'arme",
  glyphList: "Glyphes d'armure",
  glow: 'Lueur',
  share: 'Part au tirage au hasard',
  harmsYou: 'Coût ou risque pour le porteur',
  yes: 'Oui',
  fast: ' (clignote plus vite)',
  statuses: 'Effets de statut :',
  immune: 'Sans effet sur :',
  partly: 'Effet seulement partiel sur :',
  extraDamage: 'Dégâts en plus',
  setOnFire: "Chances d'enflammer",
  poisonTotal: 'Dégâts du poison au total',
  healUpTo: 'Soin maximal (part des dégâts infligés)',
  hitDamage: 'Dégâts du coup',
  picked: 'Agit comme',
  averageExtra: 'Dégâts en plus en moyenne',
  rooted: '{roots} (tours)',
  shield: 'Dégâts absorbés',
  attackerCharmed: 'Attaquant : {charm}, durée',
  youCharmed: 'Vous : {charm}, durée',
  attackerFrozen: 'Attaquant : {freeze}, durée',
  youBurn: 'Vous : {burn}, durée',
  upTo: "jusqu'à {turns}",
  armorColumn: 'Armures',
  goldPerHit: 'Or dépensé par coup reçu',
  onAttacker: "Sur l'attaquant",
  onWearer: 'Sur le porteur',
  whenHeroHit: "Quand la {statue} l'utilise contre vous",
  fire: "Inflige des dégâts de feu en plus et peut infliger l'effet {burn} à la cible.",
  poison:
    "Inflige l'effet {poison} à la cible. Elle subit des dégâts à chaque tour. Un nouveau déclenchement relance le décompte ; les durées ne s'additionnent pas.",
  death:
    "Tente de tuer la cible sur le coup. Les ennemis qui résistent subissent à la place des dégâts au hasard, de zéro à leur santé actuelle ; les ennemis immunisés n'en subissent aucun. Quand la {statue} l'utilise contre vous, il peut aussi vous tuer sur le coup.",
  paralysis:
    "Inflige l'effet {paralysis} à la cible. Les dégâts subis peuvent y mettre fin plus tôt.",
  slowness:
    "Inflige l'effet {slow} à la cible. Plus il lui reste de temps à durer, plus la cible est lente.",
  leech:
    'Chaque coup qui touche vous rend une quantité de santé au hasard, de zéro à la part indiquée ci-dessous. Votre santé ne peut pas dépasser son maximum.',
  shock:
    "La foudre frappe la cible et inflige des dégâts en plus, moins de la moitié de ceux du coup (au moins un point). Elle saute ensuite sur les créatures voisines, amies ou ennemies. Chaque décharge vaut au moins la moitié de la précédente, mais moins qu'elle, si bien que la chaîne finit par s'arrêter. Elle ne revient jamais sur l'attaquant. Dans l'eau, les dégâts sont doublés.",
  instability:
    "Chaque coup agit comme l'un des autres enchantements, tiré au hasard. Les chances ci-dessous sont celles que l'effet tiré se déclenche.",
  horror:
    "Inflige l'effet {fear} : la cible s'enfuit ; chaque déclenchement ajoute des tours ({terror}). La blesser alors qu'il reste moins de {terror} tours met toujours fin à l'effet ; s'il en reste {terror} ou plus, il persiste. Quand la {statue} l'utilise contre vous, il inflige à la place l'effet {dizzy} (tours à chaque fois : {vertigo}).",
  luck: "Relance vos dégâts, un nombre de fois égal au niveau d'amélioration plus un. Chaque relance est diminuée de son numéro (la première de un, la deuxième de deux, et ainsi de suite) et le meilleur résultat compte. L'armure de la cible ne réduit pas les relances : le gain est donc plus grand contre les cibles en armure, et avec une meilleure arme.",
  tempering:
    "Chaque coup qui touche rend de la durabilité (points : {restored}), si bien qu'une arme encore en état ne s'use pas jusqu'à casser. Une arme cassée n'est pas réparée.",
  affection:
    "Un attaquant adjacent peut subir l'effet {charm}, et vous le subissez aussi de sa part. Tant qu'il dure, vous ne pouvez pas attaquer cet ennemi en mêlée ; les armes à distance et les baguettes fonctionnent normalement. Un nouveau déclenchement ajoute du temps à la durée restante. Les chances n'augmentent plus à partir du niveau {level}.",
  antiEntropy:
    "Peut infliger l'effet {freeze} à un attaquant adjacent et l'effet {burn} à vous-même. Blesser l'attaquant gelé le dégèle.",
  autoRepair:
    "Chaque coup reçu dépense de l'or et rend un point de durabilité ; le même coup use ensuite l'armure comme d'habitude, si bien qu'en pratique elle ne s'use plus. Une armure cassée n'est pas réparée. Vous payez même quand l'armure est intacte, et aussi pour une armure jamais améliorée ou dégradée, qui ne s'use pas du tout. Sans assez d'or, rien ne se passe.",
  bounce:
    "Peut repousser d'une case un attaquant adjacent, si la case derrière lui est libre. Les pièges et les gouffres comptent comme libres : l'attaquant peut donc déclencher un piège ou tomber (les créatures volantes ne tombent pas).",
  displacement:
    'Peut vous téléporter au hasard sur une case libre en vue. Plus vous voyez de sol libre, plus il y a de chances que cela fonctionne. Sans effet aux étages de boss.',
  entanglement:
    "Peut vous infliger l'effet {roots} et vous donner une {shield}, qui absorbe les dégâts des attaques ordinaires tant que vous ne bougez pas. Elle n'arrête ni le gaz, ni le feu, ni la magie, ni le coup qui l'a déclenchée. Plus le niveau est élevé, moins vous restez enraciné longtemps. Si vous volez, vous n'êtes pas enraciné.",
  metabolism:
    'Peut changer la nourriture en santé : rend moins de {share} de votre santé max et coûte autant de faim que celle accumulée en {turns} tours. Sans effet si vous êtes affamé ou en pleine santé.',
  multiplicity:
    "S'il y a de la place, peut créer une {image} à côté de vous, au prix d'une perte allant jusqu'à {share} de votre santé max. Cela peut vous tuer.",
  potential:
    "Quand un ennemi adjacent vous touche, la foudre peut vous frapper tous les deux. Il subit au plus les dégâts du coup, et vous au plus ce qu'il a subi.",
  stench:
    'Peut libérer un gaz toxique sous un attaquant adjacent. Le gaz se répand et peut vous blesser aussi.',
  viscosity: {
    one: "Peut retenir les dégâts d'un coup pour vous les infliger plus tard, {n} point par tour. Ils s'accumulent.",
    other:
      "Peut retenir les dégâts d'un coup pour vous les infliger plus tard, {n} points par tour. Ils s'accumulent.",
  },
  orange: 'orange',
  indigo: 'violet foncé',
  black: 'noir',
  gold: 'jaune',
  darkRed: 'rouge foncé',
  blue: 'bleu',
  darkGrey: 'gris foncé',
  brightGreen: 'vert vif',
  dustyPink: 'vieux rose',
  white: 'blanc',
  pink: 'rose',
  deepBlue: 'bleu profond',
  beige: 'beige',
  skyBlue: 'bleu ciel',
  red: 'rouge',
  green: 'vert',
  purple: 'violet',
  lightBlue: 'bleu clair',
  darkGreen: 'vert foncé',
  rulesTitle: 'Règles générales',
  higher: 'Au niveau {level} :',
  glyphTrigger:
    "Les glyphes ne réagissent qu'à une attaque ordinaire d'un ennemi qui vous touche. Les pièges, le gaz, le feu et la magie, comme les projectiles et les rayons, ne les déclenchent pas.",
  weaponSelf:
    "L'enchantement de votre propre arme ne vous blesse pas directement. Une cible enflammée sur une surface inflammable peut tout de même allumer un incendie qui vous brûle.",
  instabilityScene:
    "Calculé avec l'{sword} et juste assez de force, contre une cible sans armure, sans que vous soyez en pleine santé : les dégâts possibles de l'{sword} déterminent à quelle fréquence certains effets tirés agissent, et en pleine santé le tirage vampirique n'agit jamais.",
  luckStrength: "Les tableaux supposent juste la force requise par l'arme.",
  luckBare: '{sword} contre une cible sans armure :',
  luckArmored: '{sword} contre une cible protégée comme un {foe} (absorption maximale : {n}) :',
  frozenElemental: 'Geler un {elemental} lui inflige aussi {damage} points de dégâts.',
  openCells: '{cells} cases libres',
  transmutation:
    "Le Puits de transmutation change une arme de mêlée enchantée (sauf l'{sword}) en une autre, avec un nouvel enchantement au hasard.",
  classLevel:
    "L'armure de classe ne garde pas le niveau de l'armure d'origine et ne peut pas être améliorée : son glyphe agit donc toujours comme dans la colonne {level}.",
  glyphShare: 'Au tirage au hasard, tous les glyphes ont la même part : {share}.',
  immuneAttacker: "Sans effet sur ces attaquants (l'effet peut quand même vous atteindre) :",
  durationTurns: 'Durée (tours)',
  loss: 'Une amélioration peut retirer un enchantement ou un glyphe ; pour les chances, voir {page}.',
  ignoresCharm: 'Ces ennemis continuent de vous attaquer même sous le charme :',
  always: 'Les chances sont de {chance} à tous les niveaux.',
  sameExtra: 'Dégâts en plus en moyenne : {n} à tous les niveaux.',
  pumped: 'Quand {goo} pompe son énergie, il ignore aussi le charme.',
} satisfies WikiTranslation<typeof en>;
