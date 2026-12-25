import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: "Cette page révèle comment chaque boss se bat, ses valeurs et ce qu'il lâche.",
  generalRules: 'Règles générales',
  resistNote:
    'Résistance : les dégâts de cette source sont aléatoires, entre zéro et la valeur entière. Immunité : aucun effet.',
  bossHitNote:
    "Sur cette page, les chances de toucher sont calculées pour un guerrier sans aucun équipement dont le niveau est égal au numéro de l'étage.",
  wipeNote: "Le parchemin d'anéantissement ne tue ni les cinq boss ni les deux poings.",
  resists: 'Résistances',
  immune: 'Immunités',
  toxicGas: 'gaz toxique',
  sleep: 'sommeil magique',
  special: 'Comportement',
  quest: 'Quête',
  reward: 'Récompense',
  oneOf: "L'un de",
  army: 'Morts-vivants nains',
  fistsAlive: 'Poings en vie',
  damageTaken: "Dégâts qu'il subit",
  lifeDamage: 'Étage du pot brisé',
  onHit: 'quand son attaque touche',
  rockCondition: 'à chacun de ses déplacements, si vous êtes à côté de lui',
  tomeCondition:
    "Pas de butin si cette classe a déjà le badge de spécialisation et que vous n'avez pas encore choisi de sous-classe : vous commencez alors la partie avec le manuel.",
  thornsCondition: 'toujours +{level}',
  ghostWeaponCondition: "si vous choisissez l'arme",
  ghostArmorCondition: "si vous choisissez l'armure",
  wandCondition: "l'une des deux baguettes proposées ; vous en prenez une",
  pickaxeCondition: 'prêtée pour la quête, puis reprise',
  gooArena: "Dès qu'il bouge, les escaliers qui montent sont inondés jusqu'à sa mort.",
  gooWater: "Dans l'eau, il regagne {healing} PV par tour.",
  gooOoze: "Ses coups ont {chance} de chances de vous infliger l'effet {effect}.",
  gooPump:
    'Quand il pourrait attaquer, il a {chance} de chances de pomper son énergie à la place (tours : {turns}).',
  gooBlow:
    "L'attaque chargée inflige {damage} points de dégâts. À côté de vous, il a {adjacent} de chances de toucher ; s'il est à une case d'écart, il bondit jusqu'à vous, avec {leap} de chances de toucher.",
  gooCancel: 'Si vous sortez de sa portée, la charge est perdue.',
  tenguArena:
    "Il apparaît quand vous entrez dans sa salle ; la porte reste verrouillée jusqu'à sa mort.",
  tenguRange: "Il lance ses projectiles à n'importe quelle distance, si la ligne est dégagée.",
  tenguJump:
    "Quand il voit sa cible sans pouvoir l'attaquer, il se téléporte au lieu de marcher. À partir de son attaque numéro {n}, si vous êtes à côté de lui, il se téléporte au loin au lieu d'attaquer, puis le compte recommence.",
  tenguTraps:
    "Chaque téléportation peut transformer quelques pièges inactifs en pièges d'aiguilles empoisonnées visibles. La rangée le long des murs ne change jamais.",
  dmArena:
    "Il apparaît quand vous quittez la salle de départ, et le chemin du retour reste fermé jusqu'à sa mort.",
  dmGas: 'Il dégage du gaz toxique là où il se tient, et il y est immunisé.',
  dmRocks:
    "À chaque pas, il fait tomber des rochers sur l'une des cases autour de lui. Une case donnée a {chance} de chances d'être touchée ; la créature qui s'y trouve est paralysée (tours : {turns}).",
  dmStay: "Tant qu'il est à côté de vous, il ne marche pas.",
  dmRepair:
    'En marchant sur un piège inactif, il répare un montant aléatoire, inférieur à la santé qui lui manque.',
  kingArena:
    "Il apparaît quand vous quittez la salle de départ ; la porte reste verrouillée jusqu'à sa mort.",
  kingSummon:
    "Tant qu'il a moins de morts-vivants nains que son maximum, il rejoint un piédestal et invoque des renforts au lieu d'attaquer. Il alterne entre les deux piédestaux.",
  kingBlock:
    "Il ne peut pas invoquer si une autre créature occupe le piédestal qu'il vise. Mais s'il attaque un adversaire qui s'y tient, il passe à l'autre piédestal et peut y invoquer si celui-ci est libre.",
  kingArmy: 'Moins il a de santé, plus il garde de morts-vivants nains :',
  kingAfter: 'Ses morts-vivants nains restent après sa mort.',
  undeadStun: 'Ses coups ont {chance} de chances de vous paralyser (tours : {turns}).',
  yogArena:
    "Il apparaît avec ses deux poings quand vous quittez les escaliers ; les escaliers qui montent disparaissent jusqu'à sa mort.",
  yogStill:
    "Il ne bouge pas et n'attaque pas. Quand il subit des dégâts, les poings viennent à lui. S'il meurt, les poings meurent aussi.",
  yogShare: 'Les poings le protègent :',
  yogReload:
    "Bug conservé de l'original : le nombre de poings n'est pas remis à zéro au chargement d'une partie. Revenez au menu principal en plein combat, puis rechargez sans relancer le jeu : Yog-Dzewa subit {reloaded} des dégâts ; après la mort des deux poings, il n'en subit toujours que {after}, jusqu'au redémarrage du jeu.",
  yogAssassin:
    "Les dégâts supplémentaires de l'{assassin} en attaque surprise agissent sur lui (voir {page}).",
  yogLarva:
    "Chaque coup en mêlée ou à distance qui le touche fait naître une {larva} à côté de lui, s'il y a de la place.",
  fistWater: "Dans l'eau, il regagne {healing} PV par tour, même au-delà de son maximum.",
  fistFire: 'Il entretient le feu sur les cases autour de lui.',
  fistRanged:
    'Il attaque aussi à distance si la ligne est dégagée, avec {chance} de chances de toucher. Cela prend deux fois plus de temps.',
  larvaBorn: 'Naît de {yog} quand une attaque en mêlée ou à distance le touche.',
  noArmorReduce: "L'armure n'absorbe rien du coup porté à distance.",
  floorsOnce: "Au plus une fois par partie, à l'un de ces étages ({chance} chacun) : ",
  ghostKinds:
    "L'une de trois demandes, {chance} chacune. Seuls comptent les monstres tués à l'étage du fantôme.",
  ghostRose:
    "{item} : tuez des rats, des gnolls ou des crabes jusqu'à ce que l'un d'eux la lâche. La première victime a {chance} de chances de le faire, et il ne faut jamais plus de {max} victimes.",
  ghostRat:
    '{item} : après que vous avez accepté, votre prochaine victime de ce genre fait apparaître un {rat} qui le porte.',
  ghostCurse:
    'Ou bien le fantôme demande à être libéré : si vous acceptez, il se transforme en {curse}. Battez cette créature, puis parlez au fantôme.',
  ghostReward:
    "Choisissez une arme ou une armure. Les deux sont fixées à l'apparition du fantôme et sont déjà identifiées.",
  ghostEnchant:
    "L'arme a environ {weapon} de chances d'être enchantée, l'armure {armor} de chances de porter un glyphe.",
  ghostNoArmor: "Avec le défi « {challenge} », l'armure proposée est une armure en lin dégradée.",
  ghostLevels: "Niveau d'amélioration, avec les mêmes chances pour l'arme et l'armure :",
  ghostOdds:
    'La pièce obtenue dépend du nombre de fois que la {potion} est apparue dans la partie : plus elle est apparue, plus un équipement demandant beaucoup de force est probable. Parts sur {runs} parties générées :',
  wmKinds: "L'une de trois demandes. Chacune est d'abord tirée avec {chance} de chances :",
  wmBerry: '{item}. La plante pousse quelque part à cet étage.',
  wmDust: "{item} : dans un tas d'ossements à cet étage.",
  wmFish:
    "{item} : caché dans l'eau. Si l'étage a plus de {limit} cases d'eau, cette demande est remplacée par l'une des deux autres.",
  wmShares: 'Sur des parties entières, les demandes se sont réparties ainsi :',
  wmReward:
    "Rapportez l'objet et choisissez l'une de deux baguettes : une offensive ou une utilitaire. Vous ne voyez pas laquelle avant d'avoir choisi. La baguette est identifiée.",
  wandLevels: "Niveau d'amélioration de la baguette :",
  wmBattle: "Baguette offensive, l'une de celles-ci",
  wmOther: "Baguette utilitaire, l'une de celles-ci",
  bsKinds:
    "L'une de deux tâches, {chance} chacune. Il vous prête une {pickaxe} et la reprend ensuite.",
  bsGold:
    'Rapportez : {item} × {n}, à extraire à la pioche des filons aux étages des grottes. Il prend tout ce que vous en portez.',
  bsMine:
    'Extraire un filon prend {turns} tours (ramassage compris) et ajoute {hunger} à la faim, sauf si vous êtes déjà affamé (voir {page}).',
  bsBlood: 'Ou bien ensanglantez la pioche : équipez-la et portez le coup fatal à une {bat}.',
  bsReward:
    "Après la tâche, une seule fois : il reforge deux objets de même sorte, ce qui prend {turns} tours. Celui qui a le niveau d'amélioration le plus élevé (le premier, à égalité) gagne un niveau et l'autre est détruit. Les deux doivent être identifiés, non maudits, non dégradés et améliorables.",
  impKinds:
    "L'une de deux tâches, {chance} chacune. Les jetons ne tombent qu'une fois la tâche acceptée.",
  impGolems: 'Contre les golems : rapportez {item} × {n}. Chaque golem en lâche un.',
  impMonks: 'Contre les moines : rapportez {item} × {n}. Chaque moine en lâche un.',
  impTake: {
    one: "Il ne prend que {n} jeton. Les autres restent dans votre sac à dos et se vendent {price} pièces d'or chacun.",
    other:
      "Il ne prend que {n} jetons. Les autres restent dans votre sac à dos et se vendent {price} pièces d'or chacun.",
  },
  impReward: "Un anneau maudit, identifié. L'un de ceux-ci, {chance} chacun :",
  ringLevels: "Niveau d'amélioration de l'anneau :",
  impShop: 'Ses marchandises sont indiquées sur la {shop}.',
  shopLink: "page de l'étage",
  shopFloors:
    'Les articles en vente et leurs prix sont indiqués sur la page de chaque étage. Boutiques aux étages : ',
  shopBuy:
    "Certains prix changent selon que vous connaissez déjà ou non la potion ou le parchemin. Porter l'{ring} divise par deux les prix en boutique.",
  shopChallenge:
    "Avec certains défis activés, ces marchandises sont changées en un tas d'or sur l'étagère. Son prix est {price}, vous pouvez donc simplement le prendre :",
  shopSell:
    "Vous pouvez vendre à n'importe quel marchand. Le prix payé ne change pas avec l'étage. Les objets sans valeur ne peuvent pas être vendus.",
  shopFlee:
    "Si vous l'attaquez ou lui appliquez un effet, il s'en va, et tout ce qui est en vente disparaît.",
  shopWipe: 'Un {scroll} le fait disparaître, et les marchandises peuvent être prises librement.',
  ratWhere:
    "Dort dans une salle cachée à l'étage {floor}, à côté de la salle de la sortie. Il s'y trouve dans {chance} des cas (sur {runs} parties générées).",
  ratTalk: 'Lui parler le réveille. Il ne peut pas être blessé.',
  ratChests:
    "La salle contient des coffres : chacun renferme de l'or ({min} à {max}) avec {gold} de chances, une arme avec {weapon}, une armure avec {armor}. L'un des coffres est une {mimic}.",
  beeFrom: "Sort d'un {pot} brisé.",
  beeAct:
    "Elle attaque les monstres qu'elle voit elle-même (elle voit à {view} cases, quoi que vous voyiez), et ceux qu'elle touche se retournent contre elle. Elle perd {n} PV à chaque action.",
  swap: 'Marcher vers elle échange vos places.',
  beeStats:
    "Sa force dépend de l'étage où le pot a été brisé : chaque étage plus bas ajoute {step} PV, et ses dégâts augmentent avec sa santé.",
  mirrorFrom: "Créées par le {scroll} (jusqu'à {n}, s'il y a de la place) ou par l'{glyph}.",
  mirrorCopy:
    'Sa précision et ses dégâts sont copiés sur les vôtres à son apparition ; chaque attaque inflige ces mêmes dégâts.',
  mirrorFrail:
    'Elle a {health} PV, toute attaque contre elle touche, et elle disparaît après avoir porté un coup.',
  bsRoom:
    "Il lui faut une salle ordinaire assez grande ; à un étage qui n'en a pas, il peut encore apparaître à un étage suivant de cette liste.",
  beeImmune: 'Immunité : {poison}.',
  mirrorImmune: 'Immunité : gaz toxique et {burning}.',
  charactersWipe:
    'Un {scroll} fait disparaître tous ceux de ces personnages qui sont à votre étage.',
} satisfies WikiTranslation<typeof en>;
