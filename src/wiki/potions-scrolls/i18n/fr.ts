import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Apparences possibles',
  scrollLooks: 'Runes possibles',
  drinking: 'En la buvant',
  throwing: 'En la lançant',
  reading: 'En le lisant',
  where: "Où l'obtenir",
  potionShare: 'Part des potions aléatoires',
  scrollShare: 'Part des parchemins aléatoires',
  notRandom: "n'apparaît jamais au hasard",
  notSold: 'pas en vente',
  startKnown: 'Identification dès le départ : {classes}',
  region: 'Étages',
  count: 'Nombre',
  average: 'Moyenne',
  quota: 'Réservés à chaque région, comptés sur toute une partie :',
  lost: "L'étage {depth} ne place jamais ce qui lui est réservé : cette part est perdue.",
  inShop: 'Chaque boutique en vend au moins {n}.',
  inRoom: 'Salle : {room}. Un étage qui a cette salle contient aussi une potion de ce type.',
  brew: '{pot} : {n} graines de cette sorte donnent cette potion avec {chance} de chances : {seed}',
  brewOne:
    '{pot} : une graine de cette sorte, ajoutée à {others} autres graines, donne cette potion avec {chance} de chances : {seed}',
  fromWell: "Pour l'obtenir, jetez cet objet dans un {well} : {from}",
  fromAltar: 'Récompense pour avoir sacrifié assez de créatures dans cette salle : {room}',
  noHealing: "Avec le défi « {challenge} », de l'or la remplace.",
  potionRandom:
    "Les couleurs des potions sont mélangées à chaque partie. Tant qu'une potion n'est pas identifiée, elle est désignée par sa couleur.",
  potionUnknownPrice: 'Toutes les potions non identifiées ont la même valeur :',
  potionThrowRule:
    'Une potion lancée se brise là où elle tombe. Elle ne se brise pas dans un puits ni dans un gouffre. La lancer à vos propres pieds revient à la boire.',
  potionAsk:
    'Une fois la potion identifiée, le jeu demande confirmation dans les cas suivants. La boire : {harmful}. La lancer : {helpful}.',
  potionWell:
    'Une potion jetée dans un {well} en ressort différente. Exceptions : la {strength} et la {might} deviennent toutes deux la {might}.',
  healDrink: 'Rend toute la santé et retire : {effects}',
  expDrink: {
    one: 'Vous gagnez {n} niveau.',
    other: 'Vous gagnez {n} niveaux.',
  },
  strengthDrink: 'Force +{n}, pour toujours.',
  mightDrink: 'Force +{str} et santé max +{hp}, pour toujours.',
  buffDrink: "Vous recevez l'effet {effect} pendant {turns} tours.",
  invisibilityEnds:
    "Si un ennemi est en vue, l'effet prend fin quand vous attaquez en mêlée, utilisez une baguette, lisez un parchemin ou faites le bond de l'armure du guerrier. Les armes à distance n'y mettent pas fin.",
  noEffectThrown:
    "Lancées ailleurs qu'à vos propres pieds, ces potions se brisent simplement, sans effet sur personne, et restent non identifiées : {list}",
  breaksInSight: "Voir l'une de ces potions se briser l'identifie : {list}",
  asDrunk: "Boire l'une de ces potions revient à la briser à vos propres pieds : {list}",
  gasSpread:
    'Libère un nuage qui se répand. En terrain dégagé, il couvre {tiles} cases au plus et disparaît après environ {turns} tours ; les murs changent ces deux valeurs.',
  toxicHurts:
    "Les créatures dans le nuage, vous compris, perdent de la santé à chaque tour, sauf si elles sont immunisées. Les dégâts augmentent avec la santé max et l'étage :",
  maxHealth: 'Santé max {n}',
  paralyses:
    "Les créatures dans le nuage, vous compris, subissent l'effet {effect}, sauf si elles sont immunisées. Il dure encore {turns} tours après leur sortie du nuage. Des dégâts peuvent y mettre fin plus tôt.",
  gasesCancel:
    'Là où ils se rencontrent, le gaz de la {toxic} dissipe le gaz moins dense de la {paralytic}, sans perdre lui-même en densité.',
  flameBreaks:
    "Met le feu à la case ; s'il n'y a rien à brûler, le feu dure {turns} tours. Il se propage à ce qui est inflammable à côté, comme les herbes et les portes.",
  burningDoes:
    "Une créature dans le feu subit l'effet {effect}, sauf si elle est immunisée : {damage} points de dégâts par tour pendant {turns} tours au plus. L'eau l'éteint, sauf si vous êtes en lévitation. Tant que vous brûlez, les parchemins en vrac dans votre sac à dos peuvent brûler.",
  frostBreaks:
    "Gèle les cases jusqu'à {reach} cases de distance, sans traverser les murs, et y éteint le feu.",
  frozenDoes:
    "Les créatures qui s'y trouvent, vous compris, subissent l'effet {effect} pendant {turns} tours, sauf si elles sont immunisées, et ne peuvent pas agir. Tout dégât y met fin. Cela éteint aussi les créatures en feu.",
  purityClears:
    "Dissipe le gaz de la {toxic} et de la {paralytic} jusqu'à {reach} cases de distance. La potion n'est identifiée que s'il y avait du gaz à dissiper ou si vous êtes à cette distance.",
  scrollRandom:
    'Les runes des parchemins sont mélangées à chaque partie. Le {wipe} a toujours le même aspect.',
  scrollUnknownPrice: 'Tous les parchemins non identifiés ont la même valeur :',
  scrollRule:
    'Lire prend un tour et identifie le parchemin (le {mirror} seulement si au moins une {image} apparaît). Vous ne pouvez pas lire tant que vous êtes aveuglé.',
  scrollBurns:
    "Les parchemins en vrac au sol brûlent dans le feu, sauf le {wipe}. Les parchemins rangés dans l'{holder} sont à l'abri quand vous brûlez.",
  scrollChallenge:
    "Avec le défi « {challenge} », de l'or remplace les parchemins, sauf le {upgrade} et le {wipe}.",
  identifyRead: 'Identifie un objet de votre choix.',
  mappingRead: "Révèle tout l'étage, y compris les portes cachées et les pièges.",
  rechargeRead: 'Remplit les charges de toutes les baguettes que vous portez.',
  uncurseRead:
    "Lève la malédiction de ce que vous portez et de ce qui se trouve directement dans votre sac à dos (pas dans ses sacs), et met fin à l'effet {effect}.",
  teleportRead: 'Vous envoie à un endroit au hasard de cet étage.',
  teleportFails:
    'À ces étages, vous ne vous déplacez pas et le parchemin est quand même consommé : {floors}',
  challengeRead:
    "Les monstres de l'étage apprennent où vous êtes et se dirigent vers vous, et chaque {mimic} se révèle. Les monstres en vue subissent aussi l'effet {effect}, pendant autant de tours qu'il y a de cases entre eux et vous.",
  terrorRead:
    "Les monstres en vue subissent l'effet {effect} pendant {turns} tours et vous fuient. Des dégâts reçus après le premier tour y mettent fin.",
  lullabyRead: "Les monstres en vue s'endorment jusqu'à ce que quelque chose les réveille.",
  psionicRead:
    "Les monstres en vue subissent des dégâts et l'effet {effect} pendant {target} tours. Vous subissez aussi cet effet, pendant {hero} tours.",
  psionicDamage: 'Les dégâts dépendent de la santé max du monstre :',
  mirrorRead:
    "Crée sur les cases libres voisines des copies de vous, {images} au plus : {image}. Elles surgissent de vous l'une après l'autre et combattent les monstres qu'elles voient elles-mêmes.",
  mirrorImage:
    "Chaque copie a {health} PV et disparaît après avoir porté un coup. Elle garde votre précision, et un seul jet de dégâts, fait à son apparition. Le gaz de la {toxic} et l'effet {burning} ne la blessent pas.",
  upgradeRead: {
    one: 'Choisissez un objet : il gagne {n} niveau et sa malédiction est levée. Un objet cassé est réparé au lieu de gagner un niveau.',
    other:
      'Choisissez un objet : il gagne {n} niveaux et sa malédiction est levée. Un objet cassé est réparé au lieu de gagner des niveaux.',
  },
  enchantRead:
    'Choisissez une arme ou une armure : elle reçoit un enchantement ou un glyphe au hasard, sa malédiction est levée et elle est réparée.',
  wipeRead:
    "Tue les créatures de l'étage, sauf les boss. Les donneurs de quête et les marchands meurent aussi. L'expérience et le butin suivent les règles habituelles.",
  wipeShop:
    "Les objets en vente deviennent gratuits, et chaque {mimic} déguisée en coffre devient un tas d'objets ordinaire.",
  wipeBurns:
    'En vrac dans votre sac à dos pendant que vous brûlez : si le feu choisit ce parchemin, il a {chance} de chances de brûler.',
  wipeBag: "Il se range dans l'{holder} comme les autres parchemins, à l'abri quand vous brûlez.",
  shopkeeper:
    "Si vous lisez l'un de ces parchemins alors qu'un {shopkeeper} est en vue, il s'en va et les marchandises disparaissent : {list}",
  unaffected: 'Sans effet sur : {list}',
  resisted: 'Dégâts parfois réduits contre : {list}',
  whenDrunk: 'quand la potion est bue',
  inFrost: 'dans la zone gelée',
  rageCondition: 'monstres en vue ; durée en tours égale à la distance en cases',
  onEnemies: 'monstres en vue',
  onYou: 'le lecteur',
  shopOnFloors: 'Prix en boutique (étages : {floors})',
  immunityBlocks:
    'Tant que vous êtes immunisé, le gaz de la {gas} ne vous blesse pas, et vous ne subissez pas : {list}',
  images: 'Ces parchemins agissent aussi sur chaque {image} en vue : {list}',
  deaf: 'Ceux-ci ne viennent pas : {list}',
  wipeSkeleton: 'Un {skeleton} explose toujours en mourant et peut vous blesser.',
  noneChance: 'Aucun',
  shopRandomPotions: 'Chaque boutique vend aussi {n} potions aléatoires.',
  shopRandomScrolls: 'Chaque boutique vend aussi des parchemins aléatoires : {n}',
  laboratory:
    'Potions au sol dans un {room} : {n}. Certaines peuvent faire partie de celles réservées à cet étage.',
  library:
    'Parchemins au sol dans une {room} : {n}. Certains peuvent faire partie de ceux réservés à cet étage.',
  brewQuest:
    "La {seed} est demandée par l'une des quêtes du {wandmaker} : si vous en faites une potion, vous ne pourrez plus terminer cette quête.",
  brewMore:
    "Mettre en une fois une pile de plus de {n} graines dans le {pot} les consomme toutes pour une seule potion. La probabilité d'obtenir une potion au hasard est de un divisé par le nombre de graines : plus il y a de graines, plus la potion qui leur correspond est probable.",
  foundNone: "L'étage {depth} n'en contient pas.",
  frozenElemental: "L'{elemental} subit aussi {damage} points de dégâts au moment où il gèle.",
  pickRule:
    "Ces parchemins vous demandent de choisir un objet : {list}. Si le parchemin n'est pas identifié, que vous renoncez à choisir et que vous confirmez, il est consommé et le tour est passé. S'il est déjà connu, il retourne dans votre sac à dos et aucun tour ne passe.",
  mindVisionRule:
    "Tant que vous avez l'effet {effect}, tous les monstres de l'étage, ainsi que tout {shopkeeper}, comptent comme étant en vue pour ces parchemins : {list}",
  rageMeans:
    "L'effet {effect} ne les empêche pas de voir : son seul effet est qu'ils n'évitent plus les pièges ni les autres cases dangereuses en se déplaçant.",
  labFloors: 'Ces étages ont souvent un {room} : {floors}.',
  foundSplit:
    'environ {lab} aux étages ordinaires qui ont souvent un laboratoire, environ {other} aux autres étages ordinaires',
  foundEven: 'étages ordinaires, environ {chance}',
  quotaFloorTitle: "Chances qu'un étage reçoive l'un des exemplaires réservés :",
  upgradeMayStrip:
    "Améliorer un objet qui a un enchantement ou un glyphe peut l'effacer. Chances : voir {page}",
  potionRulesTitle: 'Règles pour toutes les potions',
  scrollRulesTitle: 'Règles pour tous les parchemins',
  potionRiskTitle: 'Boire une potion non identifiée',
  scrollRiskTitle: 'Lire un parchemin non identifié',
  riskWhat: 'Ce qui arrive',
  riskShare: 'Part',
  potionRiskNote:
    "Les parts portent sur les potions générées au hasard ; les potions réservées, comme la {strength}, ne sont pas comptées. La potion inconnue ne peut pas être d'une sorte que vous connaissez déjà : les parts changent donc.",
  scrollRiskNote:
    "Les parts portent sur les parchemins générés au hasard ; les parchemins réservés, comme le {upgrade}, ne sont pas comptés. Les lignes se recoupent. Le parchemin inconnu ne peut pas être d'une sorte que vous connaissez déjà : les parts changent donc.",
  riskToxic: 'Gaz toxique à vos pieds : {potion}',
  riskParalytic: 'Gaz paralysant à vos pieds : {potion}',
  riskFlame: 'Vous prenez feu : {potion}',
  riskFrost: 'Vous êtes gelé : {potion}',
  riskSafe: 'Rien de nocif',
  riskChallenge: "Les monstres de l'étage viennent vers vous : {scroll}",
  riskBlind: 'Vous êtes aveuglé (les monstres en vue sont blessés) : {scroll}',
  riskTeleport: "Vous êtes envoyé ailleurs sur l'étage : {scroll}",
  riskPick: 'Il faut choisir un objet ; renoncer et confirmer gaspille le parchemin : {scroll}',
  riskShop: "Un marchand en vue s'en va et les marchandises disparaissent : {scroll}",
  inGas: 'dans son gaz',
  inFire: "dans le feu qu'elle allume",
  ordinaryFloors: "Un étage ordinaire n'est ni un étage de boss ni un étage avec une boutique.",
  potionShopkeeper:
    "Si vous brisez l'une de ces potions sur un {shopkeeper}, il s'en va et les marchandises disparaissent : {list}",
} satisfies WikiTranslation<typeof en>;
