import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Cette page montre comment obtenir chaque badge.',
  spoilerChallenges: 'Cette page montre ce que change chaque défi et comment le score est calculé.',
  intro:
    'Chaque badge obtenu est conservé pour toutes les parties suivantes. Les compteurs de la plupart des badges repartent de zéro à chaque nouvelle partie.',
  listTitle: 'Comment la liste cache des badges',
  listRule:
    "La liste du jeu n'affiche que le meilleur de chaque série : le niveau le plus élevé d'un badge à paliers ; le plus avancé des badges de boss ; le badge des quatre causes de mort à la place des badges séparés ; le badge de tous les objets à la place des quatre badges d'identification ; n'importe quel autre badge de la section Victoire à la place du premier badge de l'amulette ; le badge de toutes les sous-classes à la place de celui de toutes les classes. Les badges cachés restent obtenus.",
  unlocks: 'Ce que débloquent les badges',
  unlockNeeds: '{what} : nécessite {badge}',
  colon: ' : ',
  unlockHuntress: 'la classe {name}',
  unlockTome:
    "Dès qu'une classe a ramassé un {tome} au sol (même si le sac à dos est plein), ses parties suivantes commencent avec un exemplaire. Si vous atteignez alors {boss} sans avoir choisi de sous-classe, il n'en lâche pas un second.",
  run: 'en une partie',
  across: 'sur plusieurs parties',
  groupGrowth: 'Niveau, force, objets',
  groupKills: 'Combat',
  groupBosses: 'Boss',
  groupCollect: 'Collecte et identification',
  groupDeaths: 'Morts',
  groupVictory: 'Victoire',
  groupGames: 'Nombre de parties',
  level: 'Atteindre avec le héros le niveau ci-dessous.',
  strength:
    "Atteindre la force de base ci-dessous après avoir bu la {a} ou la {b}. L'affaiblissement ne la réduit pas pour ces badges.",
  itemLevel:
    "Avoir un objet dont vous connaissez le niveau et qui atteint le niveau ci-dessous. La vérification a lieu quand vous le ramassez, l'identifiez ou l'améliorez.",
  monsters:
    "Ce nombre de monstres hostiles doivent mourir en une partie. Les morts causées par les pièges ou par d'autres causes comptent tant que vous êtes en vie.",
  piranhas: 'Morts à atteindre en une partie : {n} × {piranha}.',
  night: {
    one: "{n} mise à mort de nuit d'affilée. Un étage compte comme nocturne si vous y êtes entré avant {hour} heures, heure locale ; la reprise d'une partie sauvegardée refait ce jugement avec l'heure du moment. Tuer un monstre sur un étage qui ne compte pas comme nocturne remet le compte à zéro.",
    other:
      "{n} mises à mort de nuit d'affilée. Un étage compte comme nocturne si vous y êtes entré avant {hour} heures, heure locale ; la reprise d'une partie sauvegardée refait ce jugement avec l'heure du moment. Tuer un monstre sur un étage qui ne compte pas comme nocturne remet le compte à zéro.",
  },
  noKill:
    "Entre votre première arrivée à un étage et votre première arrivée à l'étage inférieur suivant, aucun monstre hostile ne meurt dans tout le donjon ; vous obtenez le badge en descendant un escalier. Arriver par une chute, ou passer de l'étage {shop} au suivant, ne donne rien sur le moment, mais tant que vous n'avez pas atteint un nouvel étage plus profond, remonter puis redescendre par l'escalier le donne encore. Les étages de boss ne comptent pas. Fermer puis rouvrir le jeu annule à la fois une occasion déjà gagnée et la période en cours.",
  combo: {
    one: 'Atteindre un combo de {n} coup avec une arme de mêlée en tant que {gladiator}. Les mains nues et les armes à distance ne comptent pas.',
    other:
      'Atteindre un combo de {n} coups avec une arme de mêlée en tant que {gladiator}. Les mains nues et les armes à distance ne comptent pas.',
  },
  grim: "Toucher avec une arme portant l'enchantement {death} et tuer la cible avec son effet de mort instantanée.",
  rare: "Tuer au moins une fois chacun de ces monstres rares, dans n'importe quelles parties. Un monstre qui tombe dans un gouffre compte dans le total des monstres, mais pas ici. Les voici :",
  boss: 'Boss à vaincre : {boss} ({floor}).',
  bossClasses: 'Vaincre {boss} une fois avec chacune des quatre classes.',
  bossSubclasses:
    'Vaincre le {boss} une fois avec chacune des huit sous-classes. Un héros sans sous-classe ne compte pas.',
  gold: "Ramasser au total cette quantité d'or en une partie. L'argent des ventes compte aussi, et les dépenses ne réduisent pas le total.",
  food: 'Manger ce nombre de fois en une partie. Tous les aliments comptent.',
  cooked:
    "Changer des graines en potion dans un chaudron d'alchimie ce nombre de fois en une partie.",
  identified:
    'Connaître {n} des {total} sortes en une partie ; la dernière est alors connue automatiquement. Les sortes connues dès le départ comptent.',
  identifiedRings:
    "Connaître {n} des {total} sortes, n'importe lesquelles, en une partie, même si la description dit toutes. Les sortes connues dès le départ comptent.",
  allItems:
    "Avoir obtenu les quatre badges d'identification ci-dessus, dans n'importe quelles parties. Il est attribué dans la partie où vous obtenez l'un d'eux alors que les trois autres sont déjà obtenus.",
  bags: 'Obtenir tous ces sacs dans la même partie :',
  soldOn: 'en boutique, étage {floors}',
  haggler:
    "Ramasser un {ring}. Il ne fait pas partie du butin d'anneaux aléatoire. Les ossements d'un ancien héros peuvent aussi en contenir un.",
  thorns:
    "Ramasser un {ring}. Il ne fait pas partie du butin d'anneaux aléatoire. Les ossements d'un ancien héros peuvent aussi en contenir un.",
  droppedBy: 'Butin de',
  deathNote:
    'Une mort ne compte que si la partie est vraiment terminée : être ressuscité par un {ankh} ne compte pas, sauf pour les morts causées par un glyphe.',
  fire: "Mourir des dégâts de l'effet {what}.",
  poison: "Mourir des dégâts de l'effet {what}.",
  gas: 'Mourir dans le gaz toxique. Les autres gaz ne comptent pas.',
  hunger: 'Mourir de faim.',
  glyph: 'Mourir de dégâts causés par le glyphe de votre propre armure : {list}.',
  fall: "Mourir des dégâts d'une chute dans un gouffre.",
  yasd: "Être mort par le feu, le poison, le gaz toxique et la faim, dans n'importe quelles parties.",
  victory: "Ramasser l'{amulet}. Il n'est pas nécessaire de ressortir vivant.",
  victoryClasses: "Ramasser l'{amulet} avec chacune des quatre classes.",
  happyEnd: "Remonter l'{amulet} et sortir par le premier étage.",
  champion:
    "Gagner avec au moins un défi actif, soit en quittant le donjon, soit en terminant la partie à l'amulette.",
  games:
    'Terminer ce nombre de parties au total : chaque mort ou victoire inscrite au classement. Les parties abandonnées ne comptent pas.',
  hidden: 'Données cachées',
  hiddenText:
    "Certaines conditions sont enregistrées sans avoir de badge à elles : les classes qui ont tué le premier boss, les sous-classes qui ont tué le troisième, les classes qui ont ramassé le Manuel de spécialisation (le « badge de spécialisation » dont parlent d'autres pages) ou l'amulette, les monstres rares tués et les sacs obtenus dans la partie en cours.",
  threshold: 'Requis',
  comboTable: 'tableau des combos',
  unobtainable: 'Badges impossibles à obtenir',
  unobtainableText:
    "Ce badge existe dans les données du jeu, mais rien ne l'attribue (la fonction de don à laquelle il appartenait ne fait pas partie de ce jeu) :",
  challengesIntro:
    "Les défis se débloquent une fois que vous avez le badge {badge}. Choisissez-les avant de commencer une nouvelle partie, dans n'importe quelle combinaison. Ils ne peuvent plus être changés pendant cette partie.",
  effectsOnRecords:
    "La formule du score et l'ordre du classement ignorent les défis, mais l'or qui remplace les objets interdits compte quand même dans le score et pour les badges d'or. Les badges s'obtiennent comme d'habitude, sauf ceux indiqués sous chaque défi ; gagner donne aussi {badge}.",
  goldTitle: "Que veut dire « remplacé par de l'or »",
  goldRule:
    "Chaque fois qu'un objet interdit devrait être posé au sol (butin de l'étage, marchandises d'une boutique, butin d'un monstre, résultat d'alchimie, objet que vous déposez ou lancer qui retombe), il se change en or égal à son prix de vente (un objet non identifié compte à son prix non identifié). Dans une boutique, cet or se prend gratuitement. Les objets qui vont directement dans votre sac à dos ne changent pas.",
  replaced: "Remplacés par de l'or",
  blocks: 'Rend ces badges impossibles',
  noFood: 'La nourriture de départ reste.',
  noArmor:
    "Vous gardez l'{cloth} de départ. La récompense d'armure du {ghost} est toujours une {cloth} de niveau {level} ; si le sac à dos est plein, elle tombe au sol et se change en or. L'armure de classe peut toujours être fabriquée, mais son prix de vente est nul : une fois posée au sol (déposée, lancée, ou retirée avec un sac à dos plein), elle est perdue.",
  noHealing:
    'Le {well} peut toujours changer une autre potion en potion de soins. Les autres moyens de se soigner ne sont pas concernés. Le badge {badge} peut toujours être obtenu : une fois les autres sortes connues, celle-ci est connue automatiquement.',
  noHerbalism:
    "Piétiner les hautes herbes ne donne ni graines ni perles de rosée. Les graines d'autres sources restent. La {warden} reçoit toujours l'armure d'écorce grâce à l'herbe.",
  swarm:
    "Quand un monstre endormi remarque sa cible (en général vous, parfois une image miroir), tous les autres monstres de l'étage sont appelés à l'endroit où se trouve cette cible à ce moment-là. La {statue}, {yog}, les marchands et les autres créatures non hostiles ignorent l'appel.",
  darkness: {
    one: "La vue est plus courte aux étages ci-dessous ; les autres étages ne changent pas, et la portée de vue des monstres non plus. Avec la lumière d'une {torch}, vous voyez quand même à {n} case.",
    other:
      "La vue est plus courte aux étages ci-dessous ; les autres étages ne changent pas, et la portée de vue des monstres non plus. Avec la lumière d'une {torch}, vous voyez quand même à {n} cases.",
  },
  floorsHead: 'Étages',
  normalHead: 'Normal',
  darkHead: 'Obscurité',
  noScrolls:
    "Le {upgrade} peut toujours être trouvé, et le {wipe} n'est pas concerné. Le {well} change le {upgrade} en {enchant}. Les parchemins connus dès le départ restent connus.",
  rankings: 'Classement et score',
  scoreRule:
    "Score = (or ramassé pendant la partie + niveau du héros × étage le plus profond atteint × {k}), le tout multiplié par {win} en cas de victoire. L'argent des ventes compte comme ramassé, et les dépenses ne le réduisent pas.",
  rankingKept: {
    one: 'Le classement garde {n} partie, triée par score. La plus récente est toujours conservée, même avec un score faible.',
    other:
      'Le classement garde {n} parties, triées par score. La plus récente est toujours conservée, même avec un score faible.',
  },
  identifiedWands:
    'Connaître {n} des {total} sortes en une partie ; la dernière est alors connue automatiquement. Les sortes connues dès le départ comptent. La {wand} est toujours connue et ne fait pas partie des {total}.',
} satisfies WikiTranslation<typeof en>;
