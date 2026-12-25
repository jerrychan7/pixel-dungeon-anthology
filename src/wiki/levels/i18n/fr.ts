import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    "Les chiffres sur les salles et sur la partie entière viennent de {runs} parties générées ; les chances à un étage sont celles d'en trouver au moins un. Sont comptés les objets des salles, ceux au sol et ceux des boutiques, mais pas le butin des monstres, les trouvailles dans les hautes herbes ni l'arme que tient une statue animée.",
  region: {
    '5': 'Égouts',
    '10': 'Prison',
    '15': 'Grottes',
    '20': 'Métropole naine',
    '26': 'Hall des Démons',
  },
  bossFloor: 'Étage de boss : {boss}',
  shopFloor: 'Il y a une boutique à cet étage.',
  lastFloor: 'Dernier étage. Aucun monstre.',
  monsters: 'Monstres',
  startCount: 'Nombre de monstres',
  variant: 'Un monstre arrivé en remplacement a {chance} de chances de devenir sa variante rare.',
  always: 'Toujours à cet étage :',
  maybe:
    'Répartition selon les règles de génération. Le butin aléatoire et les boutiques ne sont pas comptés.',
  food: "Chaque étage ordinaire reçoit une ration ou une tourte (de l'or à la place avec le défi « Au régime ») ; les étages de boss n'en reçoivent pas.",
  people: 'Personnages :',
  feeling: {
    CHASM: 'Étage à gouffre',
    WATER: 'Étage inondé',
    GRASS: 'Étage envahi par la végétation',
  },
  feelings:
    "Sauf au premier étage et aux étages de boss, un étage a {chance} de chances d'avoir chacune de ces dispositions particulières (jamais celle à gouffre juste avant un boss ; à l'étage {depth}, seule celle à gouffre a un effet) :",
  view: 'Distance de vision',
  viewCells: { one: '{n} case', other: '{n} cases' },
  sale: 'En vente',
  item: 'Objet',
  saleRandom:
    "S'y ajoutent des potions au hasard ×{potions} et des parchemins au hasard ×{scrolls}. Non identifiés : potion {potion}, parchemin {scroll}. Une fois identifiés, le prix dépend du type : potions {potionKnown}, parchemins {scrollKnown}.",
  traps: 'Pièges et terrain',
  trapsIntro:
    "La plupart des pièges sont cachés au départ. Un piège ne fonctionne qu'une fois. Les créatures en lévitation ne déclenchent pas les pièges, et les monstres ne déclenchent pas les pièges cachés. Un objet lancé sur un piège le déclenche.",
  trap: {
    ToxicTrap:
      "Dégage un gaz toxique qui se répand et blesse à chaque tour toute créature non immunisée qui s'y trouve. Les dégâts augmentent avec la santé max et avec l'étage. Une porte close retient le gaz.",
    FireTrap: 'Allume un feu. Toute créature prise dedans brûle pendant {turns} tours au plus.',
    ParalyticTrap:
      "Dégage un gaz paralysant. Toute créature non immunisée qui s'y trouve est paralysée ; chaque tour passé dans le gaz relance la paralysie pour {turns} tours.",
    PoisonTrap: 'Empoisonne la créature qui marche dessus.',
    AlarmTrap:
      "Réveille les monstres de l'étage et les attire vers le piège. Les statues animées ne bougent pas.",
    LightningTrap:
      "Retire {share} de votre santé actuelle. Chacune de vos baguettes qui n'est pas pleine gagne une charge.",
    GrippingTrap:
      "Provoque un saignement et estropie pendant {turns} tours. L'armure réduit le saignement.",
    SummoningTrap:
      'Invoque des monstres autour du piège : {counts}. Sans effet aux étages de boss.',
  },
  gasNote:
    "Selon l'étage : dégâts du gaz toxique par tour (pour un guerrier dont le niveau égale le numéro de l'étage), durée du poison en tours et force du saignement sans armure.",
  chasm:
    "Un héros qui tombe arrive à l'étage suivant, perd {share} de sa santé max et se retrouve estropié. Les monstres qui tombent disparaissent simplement.",
  highGrass:
    "Se change en herbe quand une créature marche dessus ou qu'un objet tombe dessus. Chances d'obtenir une graine : {seed} ; une perle de rosée : {dew}. L'{ring} augmente les deux ; s'il est de niveau négatif, rien n'apparaît, de même qu'avec le défi « Terres arides ». La gardienne y gagne aussi l'effet peau d'écorce.",
  roomsNote:
    'Voici les salles spéciales. Un étage peut en avoir plusieurs ; chaque sorte y apparaît une fois au plus.',
  room: {
    SHOP: 'Le marchand vend des articles posés au sol et achète vos objets.',
    BLACKSMITH:
      'La forge du forgeron, entourée de pièges de feu, avec des armes ou des armures qui traînent.',
    TREASURY:
      "De l'or autour d'une statue. Dans {chest} des salles au trésor, il est dans des coffres, et l'un d'eux est alors toujours une mimique.",
    ARMORY: 'Des armes, des armures ou des bombes.',
    LIBRARY: 'Des étagères, des statues et des parchemins.',
    LABORATORY: "Un chaudron d'alchimie et des potions.",
    VAULT:
      "Une baguette ou un anneau. Il est placé sur un piédestal, dans un coffre fermé à clé, ou au choix dans l'un de deux coffres en cristal : {each} de chances pour chaque disposition.",
    TRAPS:
      "Entre vous et la récompense : des pièges de gaz toxiques ({toxic}), des pièges de gaz paralysants ({paralytic}) ou un gouffre ({chasm}) ; à l'étage qui précède un boss, des pièges d'invocation remplacent le gouffre. La récompense a {chest} de chances d'être dans un coffre.",
    STORAGE: 'Des provisions diverses.',
    MAGIC_WELL: "Un puits contenant l'une de trois eaux magiques. Il ne sert qu'une fois.",
    GARDEN:
      'Des hautes herbes. {jar} des jardins contiennent un {honeypot}, les autres des plantes ({sungrass}).',
    CRYPT: "Une tombe qui renferme une armure. L'ouvrir libère un {wraith}, ou plusieurs.",
    STATUE:
      "Une rangée de statues et une statue animée qui garde son arme. Tuez-la pour obtenir l'arme.",
    POOL: "Une salle inondée avec des piranhas et, au fond, une récompense sur un piédestal, qui a {chest} de chances d'être dans un coffre.",
    RAT_KING: "Le magot de coffres du roi des rats. L'un d'eux est une mimique.",
    WEAK_FLOOR:
      "Environ la moitié est un gouffre. En sautant ou en tombant ici, on atterrit en général dans une fosse à l'étage suivant.",
    PIT: "L'endroit où vous atterrissez après une chute à travers un sol fragile. Les ossements contiennent la clé et un peu de butin ; si un de ces objets est maudit, un spectre en sort.",
    ALTAR:
      "Un feu sacrificiel sur une plateforme entourée d'un gouffre (de hautes herbes à l'étage qui précède un boss). Une créature qui entre dans le feu est marquée ; sa mort pendant qu'elle est marquée est un sacrifice. Assez de sacrifices donnent droit à une récompense.",
  },
  door: {
    LOCKED: 'Porte verrouillée.',
    BARRICADE: 'Le passage est bloqué par une barricade ou une bibliothèque.',
    HIDDEN: 'Porte cachée ; fouillez pour la trouver.',
    PLAIN: 'Porte ordinaire, parfois cachée.',
    OPEN: 'Porte ordinaire, jamais cachée.',
    ALTAR:
      "Il n'y a une porte que si une salle ordinaire est à côté ({chance}) ; elle peut être cachée.",
    PIT: "Verrouillée de l'extérieur. La {key} se trouve dans les ossements à l'intérieur, pour permettre de sortir à qui est tombé là.",
  },
  provided: 'Cet étage contient aussi : {item}.',
  vaultKey: 'Pour les coffres, il vous faut aussi la {key}, qui se trouve à cet étage.',
  floorsSeen:
    'Étages : {floors}, {chance} de chances à chacun ; au moins une fois par partie : {game}.',
  contents: 'Contenu',
  kindColumn: 'Type',
  inRoom: 'Chances dans la salle',
  kind: {
    weapons: 'Armes',
    armor: 'Armures',
    potions: 'Potions',
    scrolls: 'Parchemins',
    wands: 'Baguettes',
    rings: 'Anneaux',
    food: 'Nourriture',
  },
  piles: "Tas d'objets : {count}.",
  creatures: 'Dans la salle :',
  count: 'Nombre : {count}.',
  containers: 'Contenants :',
  heap: {
    CHEST: 'Coffre',
    MIMIC: 'Mimique',
    TOMB: 'Tombe',
    SKELETON: 'Ossements',
    LOCKED_CHEST: 'Coffre fermé à clé',
    CRYSTAL_CHEST: 'Coffres en cristal',
  },
  water: {
    health:
      "En la buvant : santé entièrement rendue, fin du poison, de l'effet estropié, de l'affaiblissement et du saignement, malédictions levées sur les objets portés et faim disparue. Un {vial} jeté dedans est rempli.",
    awareness:
      "En la buvant : l'arme, l'armure et les anneaux que vous portez sont identifiés, vous apprenez quels objets transportés sont maudits, les secrets de l'étage sont révélés et vous percevez les objets pendant {turns} tours. Un objet jeté dedans est identifié.",
    transmutation:
      "En la buvant : votre héros change d'apparence pendant {turns} tours. Un objet jeté dedans se change en un autre de la même sorte : arme, parchemin, potion, anneau, baguette ou graine. Les améliorations sont conservées (une baguette ne garde pas de niveau négatif).",
  },
  swapColumn: 'Objet jeté',
  resultColumn: 'Objet obtenu',
  swapNote:
    "L'{sword} et les armes à distance ne changent pas. Le {upgrade} et le {enchant} se changent l'un en l'autre ; la {strength} devient la {might}.",
  altarNeed: 'Expérience à offrir',
  altarWorth:
    "Chaque monstre sacrifié compte pour {times} fois son expérience. Quand votre niveau est trop élevé pour qu'il vous en donne, il ne compte pour rien. La marque dure {turns} tours et se renouvelle tant que vous restez dans le feu, et tant que quelque chose se tient dans le feu, les autres monstres accourent. La mort du héros compte aussi.",
  altarReward: 'Récompense : {item}.',
  altarMark:
    "Vous recevez la marque en vous tenant dans le feu, et un héros marqué la transmet à ce qu'il touche avec une attaque de mêlée (même à mains nues) ou une arme à distance, mais pas en utilisant une baguette. Voir {mark}.",
  altarAfter:
    "Après la récompense, le feu s'éteint et ne marque plus rien. Les marques en cours agissent toujours : chaque monstre marqué qui meurt et vous donne encore de l'expérience rapporte un {item} de plus. Si vous chargez une sauvegarde ou quittez l'étage après la récompense, un parchemin gagné ensuite n'arrive plus ici, et il est en général impossible de l'atteindre.",
  respawnTitle: 'Nouveaux monstres et nuit',
  respawn:
    "Tous les {day} tours, le donjon contrôle l'étage : s'il a moins de monstres que sa limite, un de plus apparaît dans une salle ordinaire, hors de votre vue, et erre. La limite est tirée de nouveau à chaque contrôle, dans le même intervalle que le nombre de monstres de l'étage. Les monstres des salles spéciales et les personnages comptent dans ce total.",
  respawnNone: "Aucun nouveau monstre n'apparaît à ces étages : {floors}.",
  night:
    "La nuit est fixée chaque fois que vous entrez dans un étage, y compris en reprenant une partie sauvegardée : il fait nuit si l'horloge de votre appareil indique moins de {hour} heures du matin, et cela reste vrai tant que vous êtes à cet étage. La nuit, le contrôle a lieu tous les {night} tours, vous recevez un avertissement en entrant dans un étage sans boss, les ennemis tués comptent aussi pour l'un des badges, et la surface où vous revenez est montrée de nuit.",
  respawnAmulet:
    "Dès que vous détenez l'{amulet}, l'intervalle de nuit s'applique à toute heure, et les nouveaux monstres se dirigent vers l'endroit où vous êtes.",
  torch: 'Une torche allumée porte votre distance de vision à {cells} cases au moins.',
  usualView:
    "Sans le défi « {challenge} », la distance de vision est de {cells} cases à la plupart des étages ; les étages où elle est plus courte l'indiquent.",
  questSure: "{npc} : apparaît une fois par partie, à l'un de ces étages : {floors}.",
  questMostly:
    "{npc} : apparaît au plus à l'un de ces étages : {floors} ; on le trouve dans {chance} des parties.",
  noSpawn:
    'Cet étage ne place pas la nourriture ni les autres objets que reçoit un étage ordinaire. Ceux qui devaient apparaître ici sont perdus.',
  floorsMostly: 'Bien plus fréquent à ces étages : {floors} ({chance}).',
  goods: 'Les articles et leurs prix sont indiqués à chaque étage qui a une boutique : {floors}.',
  dewVial: "{item} : exactement un par partie, à l'un de ces étages : {floors}.",
  bossExit: "La sortie est verrouillée ; le boss lâche la {key} qui l'ouvre.",
  priceHead: 'Prix (non identifié / identifié)',
  mustHave:
    "Les réserves, les fosses, les salles piégées et les bassins peuvent contenir les objets que l'étage doit placer (clés, nourriture, potions de force, parchemins d'amélioration, etc.) ; les bibliothèques seulement ses parchemins, les laboratoires seulement ses potions.",
  shopPeople: "Dans la salle : {keeper} ; à l'étage {depth}, {imp}.",
  gardenShadows:
    "Tant qu'aucun ennemi n'est en vue, rester dans la lumière donne l'effet {shadows}.",
  rulesTitle: 'Règles communes à tous',
  floorsColumn: 'Étages',
  regionColumn: 'Région',
  totalsNote:
    "Nombre moyen de parchemins d'enchantement générés par région, d'après les parties simulées.",
  startNote:
    'Le nombre de monstres est celui présent à votre arrivée, sans compter les salles spéciales. Les monstres tués sont lentement remplacés.',
  variantNames: 'Variantes rares : {names}',
  trapFloors: 'Étages : {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: "Une porte verrouillée s'ouvre avec la {key} trouvée au même étage.",
    door: "Chances qu'une porte soit cachée : aucune à l'étage {first} ; aux étages {rising}, elles montent de {early} à {last} ; {later} à partir de l'étage {fixed}. La boutique de l'étage {depth} n'a jamais de porte cachée.",
    barricade:
      'Les barricades et les étagères de livres se détruisent par le feu : une {item} est placée au même étage.',
  },
  usualFloors: 'Sauf mention contraire, une salle peut apparaître à ces étages : {floors}.',
  floorsUsual: '{chance} de chances par étage ; au moins une fois par partie : {game}.',
  quantity: 'Nombre',
  from: {
    fireTrap: 'Piège de feu',
    paralyticTrap: 'Piège de gaz paralysants',
    fire: 'Feu',
    paralyticGas: 'Gaz paralysant',
    confusionGas: 'Gaz de confusion',
    freezing: 'Gel',
    web: "Toile d'araignée",
    regrowth: 'Végétation qui repousse',
    foliage: "Lumière d'un jardin",
    sacrificialFire: 'Feu sacrificiel',
    poisonTrap: "Piège d'aiguilles empoisonnées",
    grippingTrap: 'Piège agrippant',
    chasm: 'Chute dans un gouffre',
    highGrass: 'Piétinement des hautes herbes',
    wardenOnly: 'Gardienne uniquement',
    transmutationWell: 'Puits de transmutation',
  },
} satisfies WikiTranslation<typeof en>;
