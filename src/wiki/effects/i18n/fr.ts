import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: "Un monstre attaque les autres monstres qu'il voit ; s'il n'en voit aucun, il s'en prend toujours à vous.",
    Barkskin: 'Une armure supplémentaire qui finit par disparaître.',
    Bleeding: 'Vous perdez de la santé à chaque tour, de moins en moins.',
    Blindness: 'Vous ne voyez que les cases voisines et ne pouvez pas lire de parchemins.',
    Burning: 'Vous subissez des dégâts de feu.',
    Charm:
      "Vous ne pouvez pas frapper en mêlée la créature qui vous a charmé ; les armes à distance et les baguettes fonctionnent comme d'habitude.",
    Combo: "Les coups d'un gladiateur enchaînés rapidement infligent des dégâts supplémentaires.",
    Cripple: 'Vos déplacements sont ralentis.',
    Disguise: "Vous ressemblez à une autre classe. Seule l'apparence change.",
    Frost: 'Pris dans la glace : vous ne pouvez pas agir.',
    Hunger: 'Il vous faut manger.',
    Invisibility: 'Les monstres ne vous voient pas.',
    Levitation: "Vous flottez au-dessus des pièges, des gouffres et de l'eau.",
    Light: 'Vous voyez plus loin dans les endroits sombres.',
    MindVision: "Vous percevez tous les monstres de l'étage.",
    Ooze: "La vase caustique vous ronge tant que vous ne l'avez pas lavée.",
    Paralysis: 'Vous ne pouvez pas agir.',
    Poison:
      'Vous perdez de la santé à chaque tour ; plus il reste de temps, plus le poison fait mal.',
    Rage: "Un monstre se précipite vers le bruit et passe par des cases qu'il évite d'habitude, comme les pièges.",
    Roots: 'Vous ne pouvez pas vous déplacer, mais vous pouvez encore attaquer.',
    Shadows: 'Les monstres ne vous voient pas, et vous ne voyez que les cases voisines.',
    Terror: "Un monstre fuit la créature qui l'a effrayé.",
    Vertigo:
      'Chaque pas part dans une direction au hasard ; si le passage est bloqué, vous restez sur place.',
    Slow: 'Tout ce que vous faites prend plus de temps.',
    Health: 'Des herbes vous soignent lentement tant que vous restez immobile.',
    HerbalArmor: 'Des racines autour de vous absorbent des dégâts tant que vous restez immobile.',
    Marked: 'Marqué pour le feu sacrificiel.',
    DeferedDamage: 'Des dégâts retardés par un glyphe, subis petit à petit.',
  },
  does: {
    barkskin:
      "Elle perd un point d'intensité à chaque tour. À l'intensité {level}, par exemple, elle ajoute jusqu'à {armor} aux dégâts absorbés et dure {turns} tours.",
    barkskinFrom:
      "Une gardienne qui marche dans de hautes herbes ou sur une plante reçoit une intensité égale à un tiers de la santé maximale (arrondi à l'inférieur) ; manger un {carpaccio} en donne parfois un quart (arrondi à l'inférieur). La recevoir de nouveau la porte à la nouvelle valeur seulement si celle-ci est plus élevée : les valeurs ne s'additionnent pas.",
    bleeding:
      "À chaque tour, l'intensité tombe à une valeur au hasard entre la moitié et un peu moins que la valeur actuelle, et vous perdez autant de santé.",
    burning:
      "Le feu peut détruire un parchemin de votre sac à dos ou cuire une viande mystérieuse, et il enflamme le sol inflammable. Plus vous avez perdu de santé, plus il a de chances de s'éteindre tôt ; à pleine santé, il ne s'éteint jamais avant la fin.",
    charm:
      "En général, un monstre charmé ne peut pas attaquer la créature qui l'a charmé, mais certains le peuvent quand même. Pour la liste, voir {glyph}.",
    combo: 'Le combo prend fin si le coup suivant vient trop tard. Pour le tableau, voir {page}.',
    cripple: 'Les attaques ne sont pas affectées.',
    disguise:
      'Boire de nouveau au {well} ajoute {again} tours et vous donne un autre costume, jamais celui de votre propre classe.',
    fury: "Seul un berserker l'obtient, quand sa santé est à {health} ou moins.",
    gases:
      'Le gaz toxique ne vous fait aucun dégât, et vous ne pouvez recevoir aucun de ces effets : {list}. Ceux que vous avez déjà restent.',
    hunger:
      "La faim est vérifiée au début, puis à l'intervalle indiqué ci-dessous. Tant que vous êtes affamé, votre santé ne remonte plus et chaque vérification a {chance} de chances de vous faire perdre {damage} PV. L'intervalle est plus long tant que vous avez l'effet {shadows}.",
    paralysis:
      "Tant que vous êtes paralysé ou gelé, votre esquive ne vaut que {evasion} de la normale ; un monstre paralysé ne peut pas esquiver du tout. Des dégâts peuvent mettre fin à la paralysie, d'autant plus probablement qu'ils sont élevés par rapport à votre santé.",
    shadows:
      "S'obtient en restant dans la lumière du {garden} sans ennemi en vue, et disparaît {turns} tours après que vous en êtes sorti. Tant que vous êtes caché, la faim progresse {slower} fois plus lentement.",
    slowness:
      "Plus il reste de tours, plus vous êtes lent ; vous revenez à la vitesse normale à mesure que l'effet s'épuise.",
    sniper:
      "La prochaine arme à distance lancée sur l'ennemi ciblé prend {time} du temps habituel.",
    terror: "Des dégâts y mettent fin, sauf s'il reste encore {turns} tours ou plus.",
    weakness: "Toutes les baguettes sont vidées au début de l'effet.",
    marked:
      "Mourir en portant la marque compte comme un sacrifice pour un feu sacrificiel de l'étage. Un monstre ne compte que s'il vous rapporterait encore de l'expérience. Un héros marqué transmet la marque à ce qu'il touche avec une attaque en mêlée ou une arme à distance, mais pas en utilisant une baguette.",
    herbalArmor:
      "Obtenue avec la plante, elle peut absorber un total de dégâts égal à {share} de votre santé maximale. Elle n'a aucun effet sur les monstres.",
    deferred:
      "L'effet dure jusqu'à ce que tous les dégâts retardés soient subis. Les nouveaux dégâts retardés s'y ajoutent.",
    amok: "Comme un monstre sous l'effet {rage}, il marche sur les cases qu'il évite d'habitude, comme les pièges.",
    blindness: 'Un monstre aveuglé ne voit lui aussi que les cases voisines.',
    frost: 'La viande mystérieuse de votre sac à dos peut se changer en carpaccio gelé.',
    levitation:
      "Quand l'effet prend fin, vous atterrissez et déclenchez ce qui est sous vous : un piège s'active, et au-dessus d'un gouffre vous tombez.",
  },
  value: {
    upTo: "jusqu'à {turns}",
    ofNormal: '{speed} de la normale',
    atLeast: 'au moins {distance} cases',
    ofMaximum: '{share} de la santé maximale',
  },
  ends: {
    reload: "Disparaît au chargement d'une partie sauvegardée.",
    burningWater: "Entrer dans l'eau, sauf si vous flottez.",
    burningFrost: 'Être gelé.',
    anyDamage: "Subir des dégâts, quels qu'ils soient.",
    fury: 'Santé remontée au-dessus du seuil.',
    invisibility:
      "Avec un ennemi en vue : attaquer en mêlée, utiliser une baguette, lire un parchemin ou faire le bond de l'armure du guerrier. Lancer une arme n'y met pas fin.",
    ooze: "Entrer dans l'eau.",
    roots: 'Être en lévitation. Une créature qui flotte déjà ne peut pas être enracinée.',
    shadows: 'Un ennemi arrive en vue.',
    sniper: "Lancer une arme sur n'importe quel ennemi consomme la marque.",
    herbalHealing: 'Se déplacer, ou retrouver toute sa santé.',
    herbalArmor: "Se déplacer, ou épuiser ce qu'elle peut absorber.",
  },
  ring: 'Il raccourcit certains effets négatifs (sources marquées ◆) et peut réduire à un montant plus faible, tiré au hasard, les dégâts du feu, du poison, du gaz toxique, de la foudre et de la magie de certains monstres.',
  ringCursed: 'Un anneau de niveau négatif ne raccourcit rien.',
  stack: {
    adds: "le temps s'additionne",
    replaces: "remplace l'ancienne valeur",
    larger: 'la plus grande valeur est gardée',
  },
  from: {
    always: "Le héros l'a toujours",
    berserker: 'Berserker dont la santé tombe à {percent}% ou moins',
    gladiator: 'Coups en mêlée du gladiateur',
    sniper: "Toucher avec une arme à distance (tireuse d'élite ou mage de guerre)",
    markedHero: 'Être touché par un héros marqué',
    warlock: "Sorcier qui gagne de l'expérience",
  },
  condition: {
    heroOnly: 'héros seulement',
    sniperTime: "dure {factor} fois le temps d'attaque habituel de l'arme",
  },
  strength: 'intensité',
  damageOf: '{damage} points de dégâts avec {health} PV',
  hero: {
    rogue: 'Voleur',
    others: 'Autres classes',
  },
  head: {
    ringDuration: "Durée de l'effet",
    ringResist: 'Chances de résister aux dégâts',
    ends: 'Fin anticipée',
    immune: 'Immunisés',
    level: 'Intensité initiale',
    total: 'Dégâts totaux',
    average: 'Moyenne',
    healthLeft: 'Santé restante',
    goesOut: "Chances d'extinction par tour",
    hero: 'Héros',
    hungry: 'Faim après',
    starving: 'Affamé après',
    damageTaken: 'Dégâts subis',
    breaks: "Chances d'y mettre fin",
    left: 'Tours restants',
    now: 'Dégâts ce tour',
    actionTime: 'Temps par action',
    every: 'Intervalle de vérification',
    food: 'Nourriture',
    restores: 'Faim repoussée de',
  },
  rules: {
    title: "Effet reçu à nouveau, et l'{ring}",
    repeat:
      'Sauf indication contraire de la source, recevoir un effet que vous avez déjà se passe ainsi :',
  },
  food: {
    all: 'entièrement',
  },
  hunger: {
    more: 'Pour en savoir plus, voir {page}.',
  },
  fact: {
    damagePerTurn: 'Dégâts par tour',
    damageDealt: 'Dégâts infligés',
    speed: 'Vitesse de déplacement',
    view: 'Distance de vision',
    strength: 'Force',
    restores: 'Santé rendue à chaque fois',
    restoresEvery: 'Intervalle des soins',
  },
} satisfies WikiTranslation<typeof en>;
