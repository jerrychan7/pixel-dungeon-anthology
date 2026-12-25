import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Arme',
  meleeTitle: 'Armes de mêlée',
  strengthTitle: 'Force requise',
  upgradeTitle: 'Améliorations',
  wearTitle: 'Durabilité',
  foundTitle: 'Objets trouvés au hasard',
  changeTitle: 'Modifier une arme',
  thrownTitle: 'Armes à distance',
  classTitle: 'Armure de classe',
  missing: 'Force manquante',
  accuracy: 'Précision',
  attackTime: 'Tours par attaque',
  timeFactor: "Durée d'attaque",
  dodge: 'Esquive',
  moveSpeed: 'Vitesse de déplacement',
  spare: 'Excès de force',
  extraDamage: 'Dégâts en plus par coup',
  upTo: "jusqu'à {n}",
  strengthNeed: 'Force requise',
  hits: 'Coups avant de casser',
  blocks: 'Dégâts absorbés par coup',
  blocksGlyph: 'Avec un glyphe',
  quantity: 'Trouvées par lots de',
  each: "Prix de vente à l'unité",
  throwTime: 'Tours par lancer',
  onHit: 'Si le coup touche',
  getTitle: "Où l'obtenir",
  sold: "Boutique de l'étage {depth} : {price} pièces d'or",
  randomFind: 'Peut se trouver dans le donjon comme arme au hasard.',
  randomArmor: 'Peut se trouver dans le donjon comme armure au hasard.',
  rooms: 'Salles',
  source: 'Fabriquée à partir de',
  madeCell: 'force {str}, absorbe {blocks}',
  weaponShort:
    "Une arme qui requiert plus de force que vous n'en avez touche moins souvent et attaque plus lentement.",
  weaponSpare:
    "L'excès de force ajoute des dégâts au hasard aux coups en mêlée. La chasseresse en profite sur ses lancers, pas en mêlée.",
  thrownNeed:
    'Pour les lancers, le guerrier a besoin de {warrior} points de force de plus que la valeur affichée pour avoir toute sa précision. Il en faut {huntress} de moins à la chasseresse pour la précision et {speed} de moins pour la vitesse.',
  adjacent: "Un lancer sur un ennemi adjacent n'a que {factor} de la précision habituelle.",
  thrownLoss:
    'Une arme à distance qui touche est consommée. Si elle manque sa cible, elle tombe au sol et peut être ramassée. Le boomerang revient dans les deux cas.',
  upgradeWeapon:
    "Chaque amélioration d'une arme de mêlée réduit sa force requise d'un point et augmente ses dégâts. Une arme dégradée requiert plus de force et fait moins de dégâts.",
  upgradeArmorText:
    "Chaque amélioration d'une armure réduit sa force requise d'un point et lui permet d'absorber plus.",
  wear: "Seul l'équipement amélioré s'use. Les objets de niveau zéro ou moins ne cassent jamais. Chaque coup porté avec une arme améliorée, et chaque coup reçu dans une armure améliorée, l'use d'une utilisation. Une fois le niveau d'un objet connu, vous êtes averti quand il est sur le point de casser et quand il casse ; un objet de niveau inconnu ne donne aucun avertissement.",
  brokenEffect:
    'Un objet cassé combat comme un objet de niveau zéro. Sa force requise ne change pas, et il se vend moitié prix.',
  identifyWeapon: "Le niveau d'une arme non identifiée est connu après {hits} coups portés.",
  identifyArmor:
    "Le niveau d'une armure non identifiée est connu après {hits} coups reçus en la portant.",
  cursed:
    "Un objet maudit ne peut pas être retiré, et se vend moitié prix quand vous savez qu'il est maudit.",
  enchantedPrice: 'Une arme enchantée ou une armure à glyphe se vend {factor} du prix indiqué.',
  shopRule:
    'Les prix de vente valent pour un objet non maudit. Les boutiques plus profondes font payer plus cher.',
  stone:
    "La {stone} équilibre une arme dans un sens ou dans l'autre : pour la vitesse, les attaques prennent {time} du temps habituel ; pour la précision, la précision est de {accuracy}.",
  rogueSpare:
    "Pour un voleur, chaque point d'excès de force améliore l'esquive autant que des montées de niveau ({levels}).",
  armorShort:
    "Une armure qui requiert plus de force que vous n'en avez vous fait moins bien esquiver et vous ralentit.",
  classMade:
    "Une armure de classe se fabrique en utilisant le {kit}, lâché par le {king}, sur n'importe quelle armure. Elle garde la force requise, les dégâts absorbés et le glyphe de cette armure, tels qu'ils sont à ce moment-là.",
  classFixed:
    "Elle ne peut plus être améliorée ensuite, ne s'use jamais et n'a pas de prix de vente. Seule la classe correspondante peut la porter.",
  incendiaryFire: 'Allume un feu si la case peut brûler.',
  bleedingFromDamage: 'Sa puissance est égale aux dégâts du coup.',
  thrownHeld:
    'Seuls la chasseresse et le voleur peuvent tenir en main des armes à distance. En mêlée, chaque coup qui touche en consomme une, sauf avec le boomerang.',
  foundWeapon:
    "Une arme de mêlée générée au hasard peut être déjà améliorée ou dégradée ; une arme dégradée est maudite. Environ {special} d'entre elles sont enchantées. Sur deux armes tirées au hasard, le jeu garde celle dont la force requise est la plus proche de celle que vous devriez avoir à ce stade.",
  foundArmor:
    'Une armure générée au hasard peut être déjà améliorée ou dégradée ; une armure dégradée est maudite. {special} des armures portent un glyphe. Sur deux armures tirées au hasard, le jeu garde celle dont la force requise est la plus proche de celle que vous devriez avoir à ce stade.',
  ratKing:
    "Exception : les coffres du {king} dégradent encore les armes et les armures, sans ajouter de malédiction. Elles peuvent descendre jusqu'au niveau {lowest} et ne pas être maudites. Les armes à distance s'y trouvent à l'unité.",
  statueWeapon: "L'arme lâchée par la {statue} est toujours enchantée, jamais maudite ni dégradée.",
  equipSpeed:
    "Changer d'armure prend plus de temps quand vos déplacements sont ralentis, par exemple par une armure trop lourde.",
  equipTime:
    'Tours nécessaires pour en équiper une : {one}. Pour la mettre à la place de celle déjà équipée : {swap}.',
  beforePick:
    "Chances de chaque niveau pour une seule pièce tirée au hasard. Le fait d'en garder une sur deux modifie un peu les chances réelles.",
  repair:
    "Toute amélioration restaure toute la durabilité. Sur un objet cassé, le {upgrade} ne fait que réparer et n'ajoute aucun niveau.",
  repairEnchant:
    "Le {enchant} répare aussi, mais remplace l'enchantement ou le glyphe par un autre.",
  repairStone:
    "La {stone} répare aussi une arme, mais vous devez choisir un équilibrage qu'elle n'a pas déjà.",
  repairTempering: 'Une {tempering} récupère une utilisation à chaque coup porté.',
  repairAuto:
    "Une {autoRepair} récupère une utilisation à chaque coup reçu, pour {gold} pièces d'or, d'autant plus que l'armure est lourde. Sans assez d'or, rien n'est réparé.",
  beyondHits:
    "Au-dessus de {top}, chaque niveau retire {step} de plus, jusqu'à un minimum de {floor} à partir du niveau {level}.",
  reforge:
    'Une {sword} de niveau un ou plus peut être reforgée : elle est consommée et une autre arme de mêlée gagne un niveau et garde son propre enchantement.',
  smith:
    "Quand vous avez terminé sa quête, le {smith} fusionne une seule fois deux objets de la même sorte. Les deux doivent être identifiés, non maudits et non dégradés. Celui de plus haut niveau gagne un niveau et l'autre disparaît. Comme avec toute amélioration, son enchantement ou son glyphe peut être perdu.",
  classWorn:
    "La capacité ne fonctionne que si l'armure est portée. Les dégâts qu'elle absorbe ont été fixés à sa fabrication.",
  classNpc:
    "Les capacités touchent aussi les créatures qui ne sont pas des ennemis. Un {shopkeeper} touché de cette façon s'enfuit, et tous les objets en vente disparaissent.",
  healthCost:
    'Utiliser la capacité coûte un tiers de votre santé actuelle et demande au moins {minimum} PV.',
  warriorArmor:
    "Bond héroïque : saute sur une case choisie. Toutes les créatures voisines du point d'arrivée subissent l'effet {paralysis} (tours : {turns}). Un {berserker} dont la santé reste à {share}% ou moins obtient l'effet {fury}.",
  mageArmor:
    "Lave en fusion : toutes les créatures en vue subissent l'effet {burning}, ainsi que l'effet {roots} (tours : {turns}).",
  rogueArmor:
    "Bombe de fumée : saute sur une case libre en vue. Toutes les créatures que vous pouviez voir subissent l'effet {blindness} (tours : {turns}), et les ennemis perdent votre trace.",
  huntressArmor:
    "Lames spectrales : attaque toutes les créatures en vue avec l'arme en main, dans le temps d'une seule attaque.",
  onEmptyCell: 'Lancée sur une case vide',
  lasts: '{status} (tours : {turns})',
  bleeds: '{status}, à partir des dégâts infligés',
  furyCondition: 'Berserker uniquement, quand le bond laisse la santé assez basse.',
  starts: 'Objet de départ',
  labelled: '{label} : {value}',
  rulesTitle: 'Règles générales',
  seeNotes: '{line} (voir « Règles générales »)',
  soldSometimes:
    "Boutique de l'étage {depth} : {price} pièces d'or, {chance} de chances d'être en vente",
  beyondTable:
    "Les tableaux s'arrêtent à {top}. Chaque niveau au-delà change les valeurs autant qu'entre les deux dernières lignes.",
  losesEnchantment:
    "Améliorer une arme enchantée peut retirer l'enchantement ; plus le niveau est élevé, plus c'est probable. Chances : voir {page}.",
  losesGlyph:
    "Améliorer une armure à glyphe peut retirer le glyphe ; plus le niveau est élevé, plus c'est probable. Chances : voir {page}.",
} satisfies WikiTranslation<typeof en>;
