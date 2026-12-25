import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    "La faim est calculée au début d'une partie, puis tous les {interval} tours ({rogue} : tous les {rogueInterval} tours), et augmente chaque fois de {step}. Vous avez faim à partir de {hungry} et vous êtes affamé à partir de {starving}. Tant que vous êtes affamé, chaque calcul a {chance} de chances de vous faire perdre {damage} PV.",
  eating: "Manger un aliment, quel qu'il soit, prend {eat} tours.",
  seeds: {
    title: 'Graines et plantes',
    use: "Lancez une graine, ou plantez-la à vos pieds (tours : {turns}), pour faire pousser sa plante. La nouvelle plante n'agit pas tout de suite, même sous une créature ou sous vous : il faut qu'ensuite quelque chose marche ou tombe sur cette case. Elle agit une seule fois, quand un objet ou une créature marchant au sol la touche, puis elle fane. Les créatures qui lévitent ou volent passent au-dessus sans la déclencher.",
    alchemy:
      "Mettez au moins trois graines dans un {pot} pour obtenir une potion. Les chances d'avoir une potion au hasard sont d'une sur le nombre de graines ({random} avec trois) ; sinon, la sorte est tirée selon la proportion de chaque graine mise.",
    grass:
      "Sans l'{ring}, piétiner les {grass} a {chance} de chances de faire tomber une graine au hasard. Un anneau amélioré augmente ces chances ; avec un anneau dégradé, ni graines ni rosée ne tombent. Rien ne tombe avec le défi « {noHerbalism} ».",
    warden:
      "Pour la {warden}, marcher sur une plante donne l'effet {barkskin} d'une puissance égale au tiers de la santé max (arrondi à l'inférieur), et une plante qui fane peut laisser une graine ({seed}) ou une perle de rosée ({dew}). Piétiner les {grass} donne aussi l'effet {barkskin} de même puissance.",
    common:
      "Une graine se vend {price}. Pour une graine au hasard, chaque sorte a {chance} de chances (jamais celle-ci : {rotberry}), et à un étage ordinaire, les chances de trouver une sorte donnée sont d'environ {found}.",
    shop: "Un {shopkeeper} touché par le feu, le froid ou le gaz d'une plante s'en va, et ses marchandises disparaissent.",
  },
  restores: 'Faim retirée',
  points: '{points}',
  warriorMage:
    'Manger un des aliments de cette page rend aussi {heal} PV au {warrior} et donne une charge à chacune des baguettes du {mage}.',
  perFloor:
    "Chaque étage ordinaire place un seul aliment, et il y a {chance} de chances qu'il soit de cette sorte. Les chances de le trouver indiquées plus haut sont calculées sur de nombreuses parties générées et peuvent différer un peu. Avec le défi « {noFood} », l'aliment est changé en or.",
  alchemy:
    'Trois graines de cette sorte dans un {pot} ont {chance} de chances de donner : {potion}.',
  alchemyRotberry:
    "Une graine de cette sorte et deux autres graines dans un {pot} ont {chance} de chances de donner : {potion}. C'est un objet de quête : en faire une potion empêche de terminer la quête.",
  startsWith: 'Tous les héros en ont dès le départ.',
  unsellable: 'Invendables : {list}.',
  kept: 'Conservés quand un {ankh} vous ramène à la vie : {list}.',
  poisonByDepth: "Dégâts du poison selon l'étage :",
  poisonByHealth: 'Dégâts du poison selon votre santé max :',
  head: {
    effect: 'Effet',
    maxHealth: 'Santé max',
    pile: 'Or dans un tas',
    healed: 'PV rendus',
    drops: 'Perles dans le pot',
    healedShare: 'Soin (part de la santé max)',
    class: 'Classe',
    ways: 'Un au choix',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: "Rien d'autre",
    upTo: '{buff} pendant {turns} au plus',
    heal: 'Rend {percent} de la santé max',
    cure: 'Supprime : {list}',
    barkskin: '{buff} (puissance : {percent} de la santé max, baisse à chaque tour)',
  },
  rules: 'Règles générales',
  found: {
    normal: 'étages ordinaires',
    depth: 'étage {list}',
    depths: 'étages {list}',
    others: 'autres étages',
    about: '{where} : environ {chance}',
    sure: '{where} : à coup sûr',
  },
  bagSlot: 'Un sac occupe lui-même une place de votre sac à dos.',
  slots: 'Places',
  holds: 'Peut contenir : {list}.',
  byHealthPoison: 'plus long si la santé max est élevée',
  byHealthBarkskin: 'puissance selon la santé max',
  byDepth: 'plus long aux étages profonds',
  bombSurvivor: "en cas de survie à l'explosion",
  tomeFury: 'si vous choisissez berserker en étant gravement blessé',
  untilMoved: "tant qu'on reste immobile",
  wardenAnyPlant: "une gardienne qui marche sur n'importe quelle plante",
  ChargrilledMeat: {
    '1': "Vient de la {meat} brûlée : posée dans le feu, elle cuit toujours. Tant que vous avez l'effet {burning}, un objet de votre sac à dos (pas dans un sac) est tiré au hasard à chaque tour, et la viande ne cuit que si elle est tirée.",
  },
  OverpricedRation: {
    '1': "Avec le défi « {noFood} », la boutique propose de l'or à sa place.",
  },
  FrozenCarpaccio: {
    '1': "Vient de la {meat} gelée : posée dans un froid glacial, elle gèle toujours. Quand vous recevez l'effet {frost}, un objet de votre sac à dos (pas dans un sac) est tiré au hasard, et la viande ne gèle que si elle est tirée.",
  },
  MysteryMeat: {
    '1': "La manger crue peut vous nuire. La brûler en fait de la {grilled} et la geler en fait du {carpaccio} ; ni l'une ni l'autre de ces préparations n'est nocive.",
  },
  Firebloom: {
    Seed: {
      '1': "Met le feu à sa case, ce qui donne à une créature qui s'y trouve l'effet {burning} pendant {burnTurns} tours au plus. Le feu se propage à ce qui peut brûler.",
    },
  },
  Icecap: {
    Seed: {
      '1': "Gèle sa case et les cases autour qui ne bloquent pas la vue ({cells} au plus) : les créatures qui s'y trouvent reçoivent l'effet {frost} pendant {frostTurns} tours, ou jusqu'à ce qu'elles subissent des dégâts. Éteint aussi le feu et change la {meat} au sol en {carpaccio}.",
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': "La créature qui marche sur la plante reçoit l'effet {poisoned}. Un objet ne fait que la faner.",
    },
  },
  Dreamweed: {
    Seed: {
      '1': "Quand une créature marche sur la plante, celle-ci dégage un nuage qui se répand ; toute créature à l'intérieur reçoit l'effet {vertigo} pendant {vertigoTurns} tours. Un objet ne déclenche pas le nuage.",
    },
  },
  Sungrass: {
    Seed: {
      '1': "La créature qui marche sur la plante reçoit l'effet {herbal} : elle récupère {healPercent} de sa santé max tous les {every} tours, jusqu'à ce qu'elle se déplace ou retrouve toute sa santé.",
    },
  },
  Earthroot: {
    Seed: {
      '1': "La créature qui marche sur la plante reçoit l'effet {herbalArmor}, qui dure tant qu'elle ne bouge pas. Pour le héros, il absorbe les dégâts des attaques, jusqu'à {blockPercent} de la santé max au total ; il n'arrête ni le poison ni le feu, et ne fait rien pour les monstres.",
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Téléporte la créature qui marche sur la plante à un endroit au hasard du même étage. Fonctionne aussi sur les monstres.',
      '2': 'Aucune téléportation aux endroits suivants : {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} et le dernier étage.',
    },
  },
  Rotberry: {
    Seed: {
      '1': "Objet de quête du {wandmaker} : rapportez la graine en échange d'une baguette. La ramasser fait venir vers vous tous les monstres de l'étage.",
      '2': "La plante qui a poussé dégage du gaz toxique et redonne sa graine, et une créature qui l'a touchée reçoit l'effet {roots} pendant {rootsTurns} tours.",
    },
  },
  IronKey: {
    '1': "Ouvre une porte verrouillée de l'étage où elle a été trouvée. Elle se trouve au même étage que la porte d'une de ces salles : {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} ou {armory}. Celle de la {pit} est dans les ossements et permet d'en sortir.",
    '2': "La porte de l'arène du boss ({floor10}) est aussi verrouillée ; sa clé est dans un coffre de la salle qui précède l'arène.",
  },
  GoldenKey: {
    '1': "Ouvre un coffre fermé à clé ou un coffre en cristal du même étage. Elle n'est là que si une {vault} contient un coffre fermé à clé ou des coffres en cristal ; certaines chambres fortes posent simplement le trésor sur un piédestal. Avec deux coffres en cristal, il n'y a quand même qu'une clé : vous n'obtenez que l'un des deux.",
  },
  SkeletonKey: {
    '1': "Lâchée par un boss ; ouvre le passage verrouillé vers le bas à l'étage de boss.",
  },
  Keyring: {
    '1': "Les clés s'y rangent d'elles-mêmes.",
    '2': "Quand un {ankh} vous ramène à la vie, l'anneau de clé et toutes ses clés sont perdus.",
  },
  ScrollHolder: {
    '1': "Les parchemins à l'intérieur ne peuvent pas brûler quand vous prenez feu.",
    '2': "Avec le défi « {noScrolls} », la boutique propose de l'or à sa place.",
  },
  SeedPouch: {
    '1': "À l'achat, les graines que vous portez déjà y sont rangées, et les nouvelles y vont d'elles-mêmes.",
    '2': "Avec le défi « {noHerbalism} », la boutique propose de l'or à sa place.",
  },
  WandHolster: {
    '1': "Les baguettes à l'intérieur continuent de se recharger.",
  },
  CorpseDust: {
    '1': "Demandée par le {wandmaker}, qui donne en échange une baguette à choisir entre deux. Elle se trouve dans des ossements à l'étage.",
    '2': "Elle est maudite : ouvrir les ossements qui la contiennent libère un {wraith}. S'il n'y a pas de place pour lui, vous perdez {curseDamage} de votre santé actuelle.",
  },
  PhantomFish: {
    '1': "Demandé par le {wandmaker}, qui donne en échange une baguette à choisir entre deux. Il est caché dans l'eau à l'étage.",
    '2': "Vous pouvez plutôt le manger pour recevoir l'effet {invisibility} pendant {invisibilityTurns} tours, mais il est alors perdu.",
  },
  DriedRose: {
    '1': "Demandée par le {ghost}, qui donne en échange une arme ou une armure. Une fois la quête acceptée, elle tombe d'un de ces monstres quand vous le tuez à cet étage : {rat}, {gnoll} ou {crab}, au plus tard après {maxKills} victimes.",
  },
  RatSkull: {
    '1': 'Demandé par le {ghost}, qui donne en échange une arme ou une armure. Une fois la quête acceptée, tuer un de ces monstres à cet étage ({rat}, {gnoll} ou {crab}) fait venir le {fetidRat}, qui lâche le crâne.',
  },
  Pickaxe: {
    '1': "Le {blacksmith} la prête pour sa quête, puis la reprend. Elle sert à extraire l'or sombre des filons dans les murs des grottes ; extraire prend {mineTurns} tours (ramassage compris) et ajoute {mineHunger} à votre faim.",
    '2': "Maniée comme arme, elle inflige {damage} points de dégâts et requiert {strength} points de force. L'autre version de la quête demande de la tacher de sang en tuant une {bat} avec.",
  },
  DarkGold: {
    '1': "Quand le {blacksmith} demande de l'or sombre, apportez {wanted} morceaux de minerai et la {pickaxe}. Tout le minerai est pris, même le surplus. En échange, le {blacksmith} reforge une fois : vous choisissez deux objets de même genre, celui au niveau le plus élevé est amélioré et l'autre disparaît. Les deux doivent être identifiés, non maudits et non dégradés.",
  },
  DwarfToken: {
    '1': "Après que vous avez accepté la quête du {imp}, les monstres qu'il désigne ({golem} ou {monk}) lâchent ces jetons. Apportez-en {golems} si la cible est le {golem}, ou {monks} si c'est le {monk}.",
    '2': 'La récompense est un anneau +{rewardLow} ou +{rewardHigh}, qui est maudit. Un seul jeton est pris ; les autres vous restent.',
  },
  Amulet: {
    '1': "Elle se trouve tout en bas : {lastFloor}. Après l'avoir ramassée, vous pouvez terminer la partie depuis l'objet, ou remonter et sortir par les escaliers du premier étage.",
  },
  Ankh: {
    '1': "Au moment de mourir, un {vial} plein est bu d'abord ; sinon, le jeu vous demande si vous voulez utiliser l'{ankh}. Vous revenez avec toute votre santé et votre faim remise à zéro, en gardant ce que vous avez équipé ainsi que les objets de quête et autres objets spéciaux (sauf celui-ci : {rotberry}). Tout le reste est perdu : tout l'or, votre progression vers le niveau suivant et vos sacs avec tout leur contenu, donc aussi les clés de l'{keyring}. Les malédictions des objets équipés sont levées.",
    '2': "À un étage ordinaire, vous revenez à son entrée et ses monstres sont réinitialisés. Les clés perdues avec l'{keyring} ne réapparaissent pas : les portes et les coffres de cet étage qui les demandaient restent fermés. À un étage de boss, tout l'étage est recréé et vous commencez à son entrée.",
  },
  ArmorKit: {
    '1': "Lâché par le {king}. L'appliquer prend {useTurns} tours. La nouvelle armure de classe garde la force requise, la protection et le glyphe de l'ancienne armure, et permet d'utiliser votre capacité d'armure.",
    '2': "La protection est copiée telle qu'elle est à ce moment-là : utilisé sur une armure cassée, le kit donne une armure de classe qui garde pour toujours la protection réduite. Réparez d'abord l'armure.",
  },
  Bomb: {
    '1': "Explose là où elle tombe, blesse ce qui se trouve sur cette case et les cases autour, vous compris, et détruit ce qui peut brûler. Les créatures blessées mais pas tuées reçoivent l'effet {paralysis} pendant {paralysisTurns} tours. L'armure réduit les dégâts, et les absorber entièrement évite aussi l'effet {paralysis}. Un {shopkeeper} pris dans l'explosion s'en va et ses marchandises disparaissent.",
    '2': 'On les trouve par lots de {quantity}.',
    '3': "On en trouve dans l'{armory}, et aussi parmi les objets au hasard des étages ordinaires (au sol ou dans des coffres). Les dégâts ci-dessous valent contre une créature sans armure.",
  },
  Dewdrop: {
    '1': 'Ramassée en marchant dessus et utilisée aussitôt : elle vous soigne. Si votre santé est au maximum et que vous portez un {vial} avec de la place, elle va dans le pot.',
  },
  DewVial: {
    '1': 'Il en apparaît exactement un par partie, posé au sol à un des étages entre {firstFloor} et {vialFloor}. Il contient {size} perles ; le boire (tours : {useTurns}) le vide, et plus il y a de perles, plus chacune soigne. Quand il est plein, il est bu automatiquement au moment où vous allez mourir.',
    '2': "Le soin est arrondi à l'entier supérieur.",
  },
  Gold: {
    '1': 'Ajouté à votre bourse quand vous le ramassez. Se dépense dans les boutiques.',
  },
  Honeypot: {
    '1': "Lancez-le ou brisez-le pour libérer une {bee} qui combat les monstres pour vous. Elle perd un point de santé chaque fois qu'elle agit, elle ne dure donc pas.",
    '2': "Il y a {inGarden} de chances qu'un {garden} en contienne un. Il apparaît aussi parmi les objets au hasard des étages ordinaires (au sol ou dans des coffres).",
  },
  LloydsBeacon: {
    '1': "Réglez-la d'abord pour marquer l'endroit où vous êtes (tours : {useTurns}) ; vous pourrez ensuite y revenir, même depuis un autre étage. Le retour efface la marque, et la balise peut être réglée à nouveau.",
    '2': 'Elle ne fonctionne pas aux étages de boss, ni avec une créature à côté de vous.',
  },
  TomeOfMastery: {
    '1': "Le lire donne à votre héros une sous-classe et prend {turns} tours ; vous ne pouvez pas lire tant que vous êtes aveuglé. Un second manuel permet de passer à l'autre sous-classe.",
    '2': "Les héros qui ont déjà le badge de spécialisation de leur classe en ont un dès le départ. {tengu} en lâche un aussi, sauf si vous avez le badge et n'avez pas encore choisi de sous-classe.",
    '3': 'Choisir {berserker} avec une santé de {furyBelow} ou moins vous rend aussitôt furieux.',
  },
  Torch: {
    '1': "L'allumer (tours : {useTurns}) donne l'effet {light} pendant {lightTurns} tours : vous voyez à {viewDistance} cases au moins. C'est utile dans le Hall des Démons, où vous voyez de moins en moins loin à mesure que vous descendez. Il y en a une à chaque étage de cette région, sauf à l'étage de la boutique et à l'étage de boss.",
  },
  Weightstone: {
    '1': "Appliquez-la à une arme de mêlée ou à un boomerang, ce qui prend {useTurns} tours, et choisissez : {accuracy} de précision en plus, ou des attaques qui prennent {delay} de temps en moins. Elle rétablit aussi la durabilité de l'arme, et un nouveau choix remplace l'ancien.",
  },
  grassDew:
    "Sans l'{ring}, piétiner les {grass} a {chance} de chances de faire tomber une perle de rosée. Un anneau amélioré augmente ces chances ; avec un anneau dégradé, rien ne tombe. Rien ne tombe non plus avec le défi « {noHerbalism} ».",
} satisfies WikiTranslation<typeof en>;
