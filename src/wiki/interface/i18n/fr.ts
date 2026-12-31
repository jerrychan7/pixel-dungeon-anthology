import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: "Ce qu'est chaque élément de l'écran, et ce qui se passe quand on appuie dessus.",
    alt: "L'écran du donjon avec des parties numérotées. La liste ci-dessous explique chaque numéro.",
  },
  head: {
    parts: "Parties de l'écran",
    more: 'Affiché seulement parfois',
    icons: 'Trouver par icône',
    marks: 'Marques sur la carte',
    numbers: 'Couleurs des textes flottants',
    messageColors: 'Couleurs des messages',
    tap: 'Appuyer sur la carte',
    gestures: 'Tactile',
    mouse: 'Souris',
    keyboard: 'Clavier',
    aiming: 'Lancer et utiliser une baguette depuis le raccourci',
    stopping: "S'arrêter, se reposer et reprendre",
    camera: 'Déplacer la vue et zoomer',
    notAvailable: 'Absent de ce jeu',
    bag: 'Sac à dos',
    itemSlot: 'Chiffres et couleurs sur un objet',
    item: "Fenêtre d'un objet",
    wikiLink: 'Bouton Wiki dans les fenêtres',
    gameMenu: 'Menu du jeu',
    settings: 'Réglages',
    title: 'Menu principal',
    chooseHero: 'Choix du héros',
    rankings: 'Classement',
    badges: 'Badges',
  },
  next: {
    controls: 'Page suivante : {page}',
  },
  name: {
    hero: 'Portrait',
    compass: 'Boussole',
    level: 'Niveau',
    experience: "Barre d'expérience",
    statusIcons: "Icônes d'effets",
    depth: "Numéro d'étage",
    keys: 'Clés',
    menu: 'Menu',
    enemies: 'Ennemis visibles',
    pickup: 'Prendre',
    resume: 'Reprendre',
    attack: 'Attaquer',
    messages: 'Messages',
    wait: 'Attendre',
    search: 'Fouiller',
    examine: 'Examiner',
    backpack: 'Sac à dos',
    secondQuickslot: 'Deuxième raccourci',
    quickslot: 'Raccourci',
    busy: 'Occupé',
    prompt: 'Barre de consigne',
    cancel: 'Annuler',
    gold: 'Or',
    banners: 'Bannières et annonces',
    crosshair: 'Viseur',
    asleep: 'Endormi',
    alert: 'Vous a remarqué',
    targetHealth: "Barre de santé au-dessus d'une tête",
    searched: 'Case fouillée',
    fog: 'Cases noires ou assombries',
    'tab-backpack': 'Onglet du sac à dos',
    'tab-seeds': 'Onglet de la poche à graines',
    'tab-scrolls': "Onglet de l'étui à parchemins",
    'tab-wands': 'Onglet de la hotte à baguettes',
    'tab-keys': "Onglet de l'anneau de clé",
    'journal-depth': 'Étage dans le journal',
    'title-settings': 'Réglages du menu principal',
    exit: 'Retour ou sortie',
    'challenges-off': 'Défis, aucun activé',
    'challenges-on': 'Défis, certains activés',
    starving: 'Affamé',
  },
  part: {
    hero: "Votre héros tel qu'il est en ce moment ; son apparence change avec l'armure. Il devient rouge et perd des gouttes de sang quand la santé est très basse. Appuyez dessus pour ouvrir la fenêtre du héros.",
    compass:
      "Indique, depuis le centre de la vue, la direction des escaliers qui descendent. Elle apparaît une fois que vous les avez vus ou qu'un parchemin de cartographie magique les a révélés.",
    level: 'Le niveau de votre héros.',
    experience: 'La fine ligne tout en haut. Quand elle est pleine, vous gagnez un niveau.',
    health: "Votre santé. Elle n'a pas de nombre ; la fenêtre du héros en donne un.",
    statusIcons:
      "Ce qui agit sur votre héros en ce moment. La durée restante n'est pas indiquée. Les noms sont à la page « {tab} » de la fenêtre du héros.",
    depth: "L'étage où vous êtes.",
    keys: 'Le nombre de clés en fer de cet étage que vous portez. Les autres clés ne sont pas comptées ici ; regardez dans le sac à dos.',
    menu: 'Ouvre le menu du jeu.',
    enemies:
      "Le nombre d'ennemis que vous voyez, y compris ceux qui dorment. Chaque appui déplace la vue vers le suivant et place une barre de santé au-dessus de lui ; un appui quand il a déjà la barre la retire.",
    pickup: "Il y a quelque chose sous vos pieds. Appuyez pour le prendre ou l'ouvrir.",
    resume:
      "Apparaît quand le jeu a arrêté votre héros, par exemple parce qu'un nouvel ennemi est apparu dans son champ de vision. Appuyez pour continuer. Un arrêt provoqué par votre propre appui ne le fait pas apparaître.",
    attack:
      "Attaque le monstre affiché, qui est à côté de votre héros. S'il y en a plusieurs à côté de vous, l'un d'eux est choisi au hasard ; il reste affiché jusqu'à ce qu'il s'éloigne ou que vous en frappiez un autre.",
    messages:
      "Ce qui vient de se passer. Les nouvelles lignes chassent les anciennes, et on ne peut pas revenir en arrière. L'image ne montre aucun message.",
    wait: "Appuyez pour laisser passer un tour. Restez appuyé pour vous reposer jusqu'à ce que votre santé soit pleine, que vous soyez affamé, que vous soyez blessé ou qu'un nouvel ennemi soit en vue.",
    search: {
      one: "Fouille autour de votre héros à la recherche de portes cachées, de pièges et d'objets. Ce qui est à portée et visible est toujours trouvé. Cela prend au moins {n} tour.",
      other:
        "Fouille autour de votre héros à la recherche de portes cachées, de pièges et d'objets. Ce qui est à portée et visible est toujours trouvé. Cela prend au moins {n} tours.",
    },
    examine:
      "Appuyez dessus, puis sur une case, pour lire ce qui s'y trouve. Cela ne prend aucun tour.",
    backpack:
      'Appuyez pour ouvrir le sac à dos. Restez appuyé pour ouvrir le catalogue des potions et des parchemins.',
    secondQuickslot:
      "Activez-le dans les réglages à l'intérieur du jeu. S'il reste vide, il est de nouveau désactivé quand vous quittez le jeu puis continuez.",
    quickslot:
      "Utilise l'objet qu'il contient. Quand il est vide ou que l'objet est épuisé, appuyer permet d'en choisir un. Restez appuyé pour le changer.",
    busy: "Des points qui tournent sous le portrait signifient que votre héros est occupé ; la barre d'outils est assombrie et ne répond pas.",
    prompt: 'Apparaît quand vous devez choisir une case, et dit pour quoi. La croix annule.',
    gold: "Quand votre or change, le montant s'affiche un instant au-dessus du bouton du sac à dos. Les objets que vous prenez volent vers ce bouton.",
    banners:
      "De grandes bannières signalent un boss vaincu et la fin de la partie, et un bouton sous la dernière permet de recommencer. Une bannière apparaît aussi quand vous gagnez un badge. Un échec de sauvegarde est signalé sous la barre d'état.",
  },
  mark: {
    asleep: "Au-dessus d'un monstre : il dort. Au-dessus de votre héros : il se repose.",
    alert:
      'Le monstre vient de remarquer quelque chose : il a vu votre héros ou a été attiré par un bruit. La marque disparaît quand le monstre joue son tour.',
    targetHealth:
      "Le vert est la santé restante. La barre apparaît sur le monstre que vous avez frappé au corps à corps, sur lequel vous avez lancé un objet ou utilisé une baguette, ou que vous avez choisi avec le bouton des ennemis. Un seul monstre à la fois l'a.",
    crosshair: 'Le raccourci vise ce monstre.',
    searched: 'Les cases que vous venez de fouiller clignotent en bleu.',
    fog: "Noir : pas visitée et inconnue. Assombrie : visitée mais hors de vue, et les monstres qui s'y trouvent ne sont pas montrés. Assombrie et bleutée : pas visitée, mais révélée par un parchemin de cartographie magique.",
    noLost:
      "Aucune marque ne signale un monstre qui a perdu votre trace. Utilisez « {button} » pour voir ce qu'il fait.",
  },
  numbers: {
    intro: "Texte qui s'élève au-dessus d'une tête :",
  },
  floating: {
    default: 'Blanc : attente et fouille.',
    positive: 'Vert : soins, expérience, nouveau niveau et effets positifs.',
    neutral: 'Jaune : attaque esquivée ou absorbée, et or ramassé.',
    warning:
      'Orange : dégâts qui laissent plus de la moitié de la santé. La couleur indique ce qui reste, pas la force du coup.',
    negative: 'Rouge : dégâts qui laissent la moitié de la santé ou moins, et effets négatifs.',
  },
  log: {
    info: 'Blanc : un événement ordinaire.',
    positive: 'Vert : quelque chose de bon.',
    warning: 'Orange : un avertissement.',
    negative: 'Rouge : quelque chose de mauvais.',
    highlight: 'Jaune : quelque chose à noter.',
  },
  controls: {
    intro: 'Comment agir au toucher, à la souris et au clavier.',
  },
  tap: {
    intro:
      'Appuyez ou cliquez sur une case. La première ligne qui convient décide de ce que fait votre héros :',
    pot: "Un chaudron d'alchimie : dès que vous le voyez, vous choisissez une graine à cuire ; sinon, le héros marche d'abord vers lui.",
    char: 'Une créature que vous voyez : le héros attaque un monstre, ou va parler à un donneur de quête ou à un marchand.',
    heap: "Un objet que vous voyez : le héros y va et le prend, l'achète ou l'ouvre, même s'il est sous vos pieds.",
    door: 'Une porte verrouillée : le héros y va et la déverrouille.',
    stairs:
      "Des escaliers : le héros y va et monte ou descend, sans autre question. Au premier étage, les escaliers qui montent ne vous laissent sortir que si vous portez l'amulette.",
    else: "Tout le reste : le héros y va. Les cases noires, inconnues, sont inaccessibles. Pour un gouffre à côté de vous, le jeu demande d'abord si vous voulez sauter.",
    busy: "Quand votre héros est déjà en train de faire quelque chose, un appui n'importe où ne fait que l'arrêter.",
  },
  col: {
    want: 'Pour',
    how: 'Faire ceci',
  },
  want: {
    walk: 'Marcher, attaquer, prendre, ouvrir',
    pan: 'Déplacer la vue',
    zoom: 'Zoomer sur la carte',
    hold: 'Appui long sur un bouton',
    stop: "Arrêter l'action du héros",
    close: 'Fermer une fenêtre',
    menu: 'Ouvrir le menu',
    bag: 'Ouvrir le sac à dos',
    focus: "Passer d'un bouton à l'autre",
  },
  how: {
    tapCell: 'Appuyer sur la case',
    clickCell: 'Cliquer sur la case',
    noKeys: "Impossible ; seuls la barre d'outils et les boutons sur les côtés fonctionnent",
    dragFinger: 'Faire glisser un doigt',
    dragMouse: 'Faire glisser en maintenant le bouton de la souris',
    pinch: 'Pincer avec deux doigts',
    zoomButtons: 'Utiliser les boutons de zoom dans les réglages',
    holdFinger: { one: 'Rester appuyé {n} seconde', other: 'Rester appuyé {n} secondes' },
    holdMouse: {
      one: 'Rester appuyé {n} seconde, ou faire un clic droit',
      other: 'Rester appuyé {n} secondes, ou faire un clic droit',
    },
    shiftEnter: 'Quand le bouton est sélectionné, appuyer sur Maj et Entrée',
    tapAnywhere: "Appuyer n'importe où sur la carte",
    clickAnywhere: "Cliquer n'importe où sur la carte",
    esc: 'Appuyer sur Échap',
    tapOutside: "Appuyer en dehors d'elle",
    clickOutside: "Cliquer en dehors d'elle",
    menuButton: 'Appuyer sur le bouton du menu',
    clickMenuButton: 'Cliquer sur le bouton du menu',
    escMenu: "Appuyer sur Échap quand il n'y a rien à annuler",
    bagButton: 'Appuyer sur le bouton du sac à dos',
    clickBagButton: 'Cliquer sur le bouton du sac à dos',
    menuKey:
      'Appuyer sur la touche de menu contextuel ; elle ouvre le sac consulté en dernier, et un nouvel appui le referme',
    tab: 'Tab et Maj avec Tab ; Entrée ou Espace pour appuyer. Dans les onglets, les flèches, Origine et Fin',
  },
  android:
    "Le geste ou le bouton retour d'Android agit comme Échap quand le navigateur le permet. Sur un iPhone, balayer vers l'arrière quitte la page.",
  closableWhere:
    'Quelques questions exigent une réponse : appuyer en dehors ou sur Échap ne les ferme pas.',
  longPressWhere:
    "Seuls les boutons d'attente, du sac à dos et de raccourci, ainsi que les objets du sac à dos, ont un appui long.",
  aiming: {
    first:
      'Avec une arme à distance ou une baguette en raccourci, appuyez une fois dessus pour viser. Si un ennemi visible peut être atteint, un viseur apparaît sur le raccourci et sur cet ennemi.',
    second:
      "Appuyez de nouveau sur le raccourci pour lancer l'arme ou utiliser la baguette sur lui, ou appuyez vous-même sur une case. Sans viseur, vous devez choisir une case.",
    which:
      "La dernière cible est gardée tant qu'elle peut être atteinte ; sinon, c'est le premier ennemi atteignable, pas toujours le plus proche.",
    cancel: 'La croix de la barre de consigne, ou Échap, annule.',
  },
  stopping: {
    text: "Votre héros s'arrête de lui-même quand un nouvel ennemi est en vue ; le bouton « {button} » permet alors de continuer. Un appui ou Échap l'arrête aussi.",
    rest: "Restez appuyé sur « {button} » pour vous reposer. Un « Zz » s'affiche alors au-dessus de votre héros.",
    windows:
      "Le jeu ne se met pas en pause quand une fenêtre est ouverte. Un héros qui fait un long trajet continue, jusqu'à descendre les escaliers, et la fenêtre montre les choses telles qu'elles étaient à son ouverture.",
  },
  camera: {
    text: "Après avoir fait glisser la vue, ou zoomé avec deux doigts, la vue ne suit plus votre héros ; un pas suffit pour qu'elle le suive de nouveau. On peut zoomer sur la carte avec deux doigts ou avec les boutons des réglages.",
  },
  no: {
    bossBar:
      "Les boss n'ont pas de barre de santé à part ; la leur est au-dessus de leur tête, comme pour tout monstre.",
    turns: "Les effets de statut n'indiquent pas combien de tours il reste.",
    minimap: "Il n'y a pas de mini-carte ; faites glisser la vue pour regarder autour.",
    keys: 'Le clavier ne permet pas de faire marcher votre héros, et aucune touche de lettre ne sert à fouiller ou à attendre. La molette de la souris ne zoome pas. Les manettes ne sont pas prises en charge.',
    tooltips: "Survoler un bouton n'affiche aucune info-bulle.",
    scrollback: 'On ne peut pas revenir aux anciens messages.',
  },
  windows: {
    intro:
      'Ce que signifient les nombres du sac à dos, et ce que contient chaque fenêtre et chaque menu.',
  },
  bag: {
    text: "Les quatre premières places sont pour l'arme, l'armure et deux anneaux ; les places vides en montrent la forme. La dernière place est votre or. Les poches, étuis, hottes et anneaux de clé que vous possédez ajoutent des onglets.",
    hold: 'Restez appuyé sur un objet qui peut aller en raccourci pour le placer dans le premier ; le sac à dos se ferme.',
  },
  slot: {
    alt: 'Un objet avec un numéro à chacun des quatre emplacements.',
    quantity:
      "Quantité ; charges restantes et charges maximales d'une baguette (un point d'interrogation si elles sont inconnues) ; remplissage du pot à rosée ; étage auquel sert une clé.",
    strength:
      "Force requise par une arme ou une armure. Après un deux-points, la valeur est exacte, et rouge quand vous êtes trop faible ; en orange avec un point d'interrogation, c'est seulement la valeur habituelle pour ce type d'objet.",
    level:
      "Niveau d'amélioration : vert au-dessus de zéro, rouge en dessous, orange quand l'objet est cassé. Rien à zéro, sauf si l'objet est connu comme maudit.",
    durability:
      "Trois petits carrés indiquent la durabilité : moins il y en a de verts, plus l'objet est usé. Ils ne sont pas dessinés tant que le niveau est inconnu.",
    equipped: 'Fond plus clair : vous le portez.',
    unidentified: 'Violet : non identifié.',
    cursed: 'Rouge : connu comme maudit.',
    faded: 'Icône et nombres estompés : impossible de le choisir en ce moment.',
  },
  item: {
    text: "Le nom a la couleur du niveau d'amélioration, et la barre en dessous est la durabilité. Les boutons sont les actions possibles ; le jaune est celle qu'effectue le raccourci avec cet objet.",
  },
  hero: {
    text: 'Force, santé, expérience, or ramassé et étage le plus profond ; une deuxième page liste vos effets de statut. De là, vous ouvrez « {catalogue} » et « {journal} ».',
  },
  catalogue: {
    text: "Toutes les potions et tous les parchemins. Ceux que vous connaissez montrent leur apparence et s'ouvrent quand on appuie dessus ; ceux que vous portez indiquent la quantité et peuvent être utilisés d'ici. Les inconnus montrent un point d'interrogation avec leur nom et ne s'ouvrent pas.",
    busy: "Tant que votre héros est occupé, les boutons d'action ouverts depuis ici ne font rien.",
  },
  journal: {
    text: "À quel étage se trouvent les puits, les chaudrons d'alchimie, les jardins, les statues, les feux sacrificiels et les donneurs de quête que vous avez trouvés ; l'étage actuel est mis en évidence. Une entrée disparaît une fois épuisée ou terminée. Les boutiques ne sont pas listées.",
  },
  examine: {
    text: "Un monstre affiche sa description, sa santé, ses effets et ce qu'il fait en ce moment. Votre propre héros ouvre la fenêtre du héros. Ailleurs, vous lisez ce qu'est l'objet, la plante ou le sol. Hors de vue, seul le sol est indiqué, et les endroits non visités sont inconnus.",
  },
  wikiLink: {
    text: 'Les fenêtres sur un objet, un monstre, une plante ou certains types de sol, y compris celles que vous ouvrez depuis le catalogue, ont un petit bouton Wiki gris à droite de la ligne du titre quand ce wiki traite le sujet. Il ouvre cette entrée dans un nouvel onglet ; votre partie reste où elle est.',
    unknown:
      "Pour une potion, un parchemin, une baguette ou un anneau que vous n'avez pas identifié, il ouvre seulement la page de ce genre d'objet. Les coffres, les tombes, les ossements, ainsi que les pièges et les portes que vous n'avez pas trouvés, n'ont pas de bouton. Les fenêtres d'achat et de vente de la boutique n'en ont pas non plus ; examiner les marchandises en vente en affiche un.",
  },
  menu: {
    settings: 'Ouvre les réglages.',
    challenges: 'Montre les défis de cette partie ; présent seulement quand certains sont activés.',
    wiki: 'Ouvre ce wiki dans un nouvel onglet.',
    start: 'Commence une nouvelle partie ; seulement après la mort de votre héros.',
    rankings: 'Ouvre le classement ; seulement après la mort de votre héros.',
    mainMenu: 'Retourne au menu principal. La partie est sauvegardée.',
    return: 'Ferme le menu.',
  },
  settings: {
    inGame: 'Dans le jeu :',
    title: 'Au menu principal :',
  },
  set: {
    zoomOut: 'Rapetisse la carte.',
    defaultZoom: 'Revient à la taille habituelle.',
    zoomIn: 'Agrandit la carte.',
    scaleUp: "Affiche l'interface une taille au-dessus.",
    immersive: "Plein écran. N'est pas proposé quand le navigateur ne le permet pas.",
    music: 'Active ou coupe la musique.',
    sound: 'Active ou coupe les effets sonores.',
    brightness: 'Rend le donjon plus lumineux.',
    quickslot: 'Affiche le deuxième raccourci.',
    language: 'Change la langue du jeu.',
    agent:
      'Indique si une IA de votre navigateur peut voir le jeu et y jouer. Activé tant que vous ne le désactivez pas.',
  },
  title: {
    text: "Quatre entrées : {play}, {rankings}, {badges} et {about}. Le bouton « {settings} », le bouton de langue et un bouton {wiki} qui ouvre ce wiki dans un nouvel onglet se partagent un coin en haut, et la flèche dans l'autre coin ramène à la page d'accueil du site.",
  },
  choose: {
    text: "Appuyez sur une classe pour la sélectionner, puis de nouveau pour lire sa description. Chaque classe a sa propre partie sauvegardée, et en commencer une nouvelle la supprime. Le bouton des défis fonctionne une fois que vous avez gagné une partie. Certaines classes doivent d'abord être débloquées. La première fois que vous commencez une nouvelle partie, une histoire s'affiche sur une page noire ; fermez-la pour entrer dans le donjon.",
  },
  rankings: {
    text: "Les meilleures parties par score, une ligne chacune, avec une lueur derrière la plus récente. Appuyez sur une ligne pour voir ses chiffres, l'équipement et les badges gagnés pendant cette partie.",
  },
  badges: {
    text: "Les badges que vous avez viennent en premier ; appuyez sur l'un d'eux pour lire comment vous l'avez obtenu. Les autres sont grisés et ne s'ouvrent pas.",
  },
  pages: {
    back: 'Sur ces pages, la flèche dans le coin ramène en arrière, et Échap aussi. Au menu principal, Échap ferme seulement les fenêtres.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Voir aussi : {page}',
} satisfies WikiTranslation<typeof en>;
