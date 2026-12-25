import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: 'Les monstres tués sont peu à peu remplacés, plus vite la nuit. Voir {page}.',
  introHit:
    "Les chances de toucher sont calculées face à un guerrier sans équipement dont le niveau est égal à l'étage indiqué. Un monstre qui ne vous a pas remarqué ne peut pas esquiver.",
  introResist:
    "Une source à laquelle un monstre résiste lui inflige des dégâts aléatoires, de zéro jusqu'à leur valeur entière. Un monstre immunisé ne subit aucun dégât de cette source et n'en reçoit pas non plus l'effet.",
  introLevel:
    "Le niveau indiqué après l'expérience est le plus haut niveau du héros qui en reçoit encore. Quand le héros dépasse ce niveau de plus de {n}, le butin habituel ne tombe plus non plus.",
  monster: 'Monstre',
  variantTag: 'Variante rare',
  rangedTag: 'À distance',
  byWeapon: "Selon l'arme",
  notSpawned:
    "Ces monstres ne font pas partie des apparitions ordinaires d'un étage. Chaque fiche dit comment les rencontrer.",
  hitAgainst:
    "Les chances de toucher sont calculées face à un guerrier sans équipement, au niveau de l'étage où le monstre commence à être courant. Chaque fiche indique cet étage.",
  meleeDamage: 'Dégâts en mêlée',
  attackTime: 'Tours par attaque',
  speed: 'Vitesse de déplacement',
  speedValue: '{n} fois celle du héros',
  flying: 'Vole',
  yes: 'Oui',
  resists: 'Résistances',
  immune: 'Immunités',
  experienceValue: "{n}, jusqu'au niveau {level} du héros",
  none: 'Aucune',
  byDepth: 'Par étage',
  weapon: 'Arme',
  accuracy: 'Précision',
  anyScroll: 'Un parchemin au hasard',
  anyPotion: 'Une potion au hasard',
  anyWeapon: 'Une arme au hasard',
  gold: "{n} pièces d'or",
  variant:
    "Variante rare de : {base}. Elle n'apparaît que parmi les monstres qui arrivent après votre entrée dans un étage : chaque fois qu'un {base} devrait arriver, il y a {chance} de chances que ce soit cette variante à la place.",
  hasVariant: 'Variante rare : {variant}.',
  bleed:
    "Chaque coup a {chance} de chances d'infliger l'effet {effect}, aussi fort que les dégâts de ce coup.",
  steal:
    "Tant qu'il ne transporte rien, un coup lui permet de voler un objet que vous ne portez pas sur vous, puis il s'enfuit. Il prend toute la pile, ou un sac entier avec son contenu. Il lâche son butin quand il meurt.",
  fleeGold:
    "Pendant sa fuite, chaque coup d'arme qu'il subit fait tomber de l'or (quantité : {n}).",
  blind: "Un vol réussi vous inflige aussi l'effet {effect} pendant {turns} tours.",
  batHeal:
    "Elle regagne autant de santé qu'elle inflige de dégâts, sans dépasser sa santé maximale.",
  enraged:
    'Dès que sa santé passe sous {health} PV, elle devient enragée et inflige {damage} points de dégâts. Devenir enragée lui coûte un tour.',
  poison:
    "Chaque coup a {chance} de chances d'infliger l'effet {effect} pendant {turns} tours. Elle recule ensuite en tissant des toiles derrière elle, jusqu'à la fin de l'effet ou jusqu'à être acculée.",
  burn: "Chaque coup a {chance} de chances d'infliger l'effet {effect} pendant {burn} tours au plus. Le feu peut s'éteindre plus tôt, d'autant plus facilement que votre santé est basse, et l'eau l'éteint.",
  frost: 'Le geler lui inflige {damage} points de dégâts.',
  disarm:
    'Chaque coup a {chance} de chances de faire tomber votre arme à vos pieds. Le {knuckles} et les armes maudites restent dans vos mains.',
  paralyse: "Chaque coup a {chance} de chances d'infliger l'effet {effect} pendant {turns} tours.",
  charm:
    "Chaque coup a {chance} de chances d'infliger l'effet {effect} pendant {turns} tours. Jusqu'à la fin de l'effet, vous ne pouvez pas frapper ce monstre en mêlée ; les armes à distance et les baguettes fonctionnent normalement.",
  blink:
    "Quand elle voit sa destination et que celle-ci est à plus de {n} cases, elle s'y téléporte au lieu de marcher. Cela ne prend pas de temps, elle peut donc attaquer aussitôt. Elle doit ensuite faire {steps} pas avant de se téléporter à nouveau.",
  keepAway: "Il ne peut pas attaquer une case voisine : il tire à distance et s'éloigne de vous.",
  cripple: "Chaque coup a {chance} de chances d'infliger l'effet {effect} pendant {turns} tours.",
  splash:
    "Le frapper avec une arme vous éclabousse d'acide : vous subissez de zéro jusqu'à la totalité des dégâts de votre coup.",
  gas: "Chaque coup d'arme lui fait dégager du gaz paralysant.",
  explosion:
    "À sa mort, il explose et inflige {damage} points de dégâts à toutes les créatures voisines, vous compris. L'armure en absorbe une partie.",
  split:
    "Un coup d'arme qui ne le tue pas et ne le laisse pas presque mort le coupe en deux, si une case voisine est libre : les deux se partagent la santé restante. Les effets {burning} et {poison} se transmettent.",
  shamanZap:
    "À distance, il lance la foudre : {damage} points de dégâts ({wet} si vous êtes dans l'eau), que l'armure n'absorbe pas ; tours par tir : {time} ; chances de vous toucher : {hit}. À côté de vous, il n'en lance pas et attaque seulement en mêlée.",
  warlockZap:
    "À distance, il tire une flèche des ténèbres : {damage} points de dégâts, que l'armure n'absorbe pas ; tours par tir : {time} ; chances de vous toucher : {hit}. À côté de vous, il attaque seulement en mêlée.",
  weaken:
    "Une flèche qui touche a {chance} de chances d'infliger l'effet {effect} pendant {turns} tours.",
  gaze: "Son regard mortel est sa seule attaque : {damage} points de dégâts, que l'armure n'absorbe pas ; tours par tir : {time} ; chances de vous toucher : {hit}. Le rayon peut toucher tout ce qui se trouve sur sa ligne, autres monstres et personnages compris.",
  curse:
    "Elle regagne {n} PV à chaque action : à chaque tour quand elle attaque ou reste immobile, mais seulement tous les {turns} tours quand elle marche. Ses coups vous repoussent d'une case si celle-ci est libre. À sa mort, le {ghost} reprend sa place.",
  mimicGold: 'Chaque coup a {chance} de chances de faire tomber au sol {share} de votre or.',
  statueHit:
    "Elle reste immobile tant qu'elle n'a pas subi de dégâts, reçu l'effet {terror} ou {amok}, ou été endormie par le {lullaby}. Ses dégâts, sa vitesse et sa précision dépendent de l'arme enchantée qu'elle tient.",
  whereStatue: 'Se tient dans cette salle : {room}.',
  wherePiranha: "Vit dans l'eau de cette salle : {room}. Meurt hors de l'eau.",
  whereWraith:
    'Quand vous ouvrez une tombe, un spectre surgit sur chaque case libre au-dessus, au-dessous et de chaque côté de vous. Des ossements contenant un objet maudit en libèrent un à leur emplacement.',
  whereMimic:
    "Certains coffres sont des mimiques : des coffres ordinaires à partir de l'étage {from}, certains coffres d'une salle ({treasury}), même à l'étage {first}, et un coffre d'une autre salle ({ratKing}) à l'étage {king}. La mimique lâche ce que contenait le coffre.",
  whereFetid:
    'Après avoir accepté la quête du {ghost} pour le {skull}, il apparaît la prochaine fois que vous tuez un {rat}, un {gnoll} ou un {crab} à cet étage.',
  whereCurse: "Prend la place du {ghost} quand vous acceptez de l'aider à lever sa malédiction.",
  ifLevel: "jusqu'au niveau {level} du héros",
  ifSkeletonWeapon: "jusqu'au niveau {level} du héros",
  ifStatueWeapon: "l'arme qu'elle tenait",
  ifRose:
    "seulement pendant la quête du {ghost} pour la {rose} ; chances à la première victime, qui augmentent ensuite jusqu'à la certitude",
  ifImp: 'seulement pendant la quête du {imp} portant sur ce type de monstre',
  onHit: 'sur un coup réussi',
  source: {
    Electricity: 'électricité (sources : {wand}, {shock}, {potential} et {trap})',
    ToxicGas: 'gaz toxique',
    Sleep: 'sommeil magique',
  },
  aboutFigures: 'À propos des chiffres',
  introDuration: "Les durées sont données sans l'{ring}, qui en raccourcit certaines.",
  statueDrop: "Elle lâche l'arme qu'elle tenait (chances dans le tableau ci-dessus).",
  ifSkull:
    'seulement pendant la quête du {ghost} pour le {skull}, le seul moment où ce monstre apparaît',
  statueTable:
    "Le tableau montre des armes sans amélioration ; une statue a {chance} de chances d'en tenir une améliorée et inflige alors plus de dégâts. Les chiffres supposent que la {potion} est déjà apparue {count} fois.",
  betweenRows:
    'Seuls certains étages sont listés ; les autres ont des valeurs proches des lignes voisines. ',
  healthStep: 'La santé augmente de {n} PV à chaque étage.',
  pieces: 'quantité : {n}',
  enchantEffect: "effet de l'enchantement ({name})",
  hitRow: 'Chances de toucher',
  hitValue: 'étage {depth} : chances de vous toucher {hitsYou} ; de toucher ce monstre {youHit}',
  floors: 'Étages',
  sameAsBase: 'Les valeurs absentes ici sont les mêmes que pour : {base}.',
  sameDrops: 'Même butin que : {base}.',
  skeletonWeapon:
    'Parmi plusieurs tirages, le jeu garde le moins amélioré ; une force requise proche de la vôtre est plus fréquente. Les chiffres supposent que la {potion} est déjà apparue {count} fois.',
  splitChance:
    "Chances qu'un essaim divisé {times} fois lâche une {potion}, dans l'ordre : {list}.",
} satisfies WikiTranslation<typeof en>;
