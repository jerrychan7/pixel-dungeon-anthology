import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Les quatre classes',
  classColumn: 'Classe',
  health: 'Santé',
  strength: 'Force',
  weapon: 'Arme',
  carried: 'Autres objets',
  quickslot: 'Raccourci',
  known: 'Connu au départ',
  unlock: 'Déblocage',
  none: 'rien',
  always: "d'emblée",
  unlockShort: 'après avoir vaincu le {boss}',
  quantity: '{item} × {n}',
  common:
    "Chaque classe commence aussi avec une {armor} (équipée), une {food} et un {keyring}. Tout l'équipement de départ est identifié.",
  unlockHuntress:
    "La {huntress} reste verrouillée tant que le {boss} (étage {depth}) n'a pas été tué au moins une fois, dans n'importe quelle partie et avec n'importe quelle classe.",
  traits: 'Particularités de la classe',
  quoted: '« {text} »',
  warrior1: 'La force de départ est de {str} ; les autres classes commencent avec {base}.',
  warrior2: "L'{sword} peut être reforgée : voir {upgrading}.",
  warrior3:
    "Quand vous lancez une arme, la précision est calculée comme si l'arme demandait {points} points de force de plus. Les dégâts et la durée du lancer ne changent pas.",
  warrior4: "Manger un aliment, quel qu'il soit, rend aussi jusqu'à {heal} PV.",
  warrior5: 'La {potion} est connue dès le départ.',
  mage1: 'La {wand} peut être désenchantée : voir {upgrading}.',
  mage2:
    'Chez le mage, seules les baguettes améliorées se rechargent plus vite : le temps pour une charge est de {base} tours, divisé par la racine carrée du niveau de la baguette plus un. Une baguette non améliorée se recharge exactement aussi vite que pour les autres classes, y compris la baguette de départ, même si le texte du jeu ne le dit pas. Une baguette cassée compte comme non améliorée.',
  chargeLevel: 'Niveau de baguette',
  chargeMage: 'Mage : tours par charge',
  chargeOther: 'Autres',
  mage3:
    "Manger un aliment, quel qu'il soit, rend {charge} charge à chaque baguette que vous portez, équipée ou rangée.",
  mage4:
    "Seul un mage peut équiper une baguette comme arme. Elle n'a pas de force requise ; pour ses dégâts en mêlée, voir {wands}.",
  mage5: 'Le {scroll} est connu dès le départ.',
  rogue1: "L'anneau de départ est l'{ring} +{level}, déjà porté.",
  rogue2: "Enfiler un anneau d'une sorte inconnue révèle sa sorte, mais pas son niveau.",
  rogue3:
    "Chaque point de force au-delà de la force requise par l'armure portée ajoute {bonus} d'esquive. Cela vaut pour toutes les armures ; une armure plus légère laisse simplement un plus grand excès de force. Le texte du jeu ne parle que des armures légères.",
  rogue4:
    "Les chances de remarquer une case cachée en marchant sont plus élevées : {low} au niveau {first} et {high} à partir du niveau {last}, contre {otherLow} et {otherHigh} pour les autres classes. Après le chargement d'une partie sauvegardée, elles sont calculées comme au niveau {first} ; voir {noticing}.",
  rogue5:
    'La faim augmente une fois tous les {rogue} tours au lieu de tous les {other} tours. Voir {hunger}.',
  rogue6: 'Le {scroll} est connu dès le départ.',
  huntress1: 'La santé de départ est de {health} PV au lieu de {base}.',
  huntress2:
    'Le {boomerang} revient après avoir été lancé et, contrairement aux autres armes à distance, peut être amélioré.',
  huntress3:
    "L'excès de force ajoute des dégâts aux armes à distance et pas aux armes de mêlée, à l'inverse des autres classes. Quand vous lancez une arme, la précision et la vitesse sont aussi calculées comme si l'arme demandait {points} points de force de moins.",
  huntress4:
    "Une perle de rosée soigne {extra} PV de plus : {near} PV aux étages {first} à {every} et {far} PV à partir de l'étage {from}, là où les autres classes récupèrent {otherNear} et {otherFar} PV.",
  huntress5:
    'Les monstres situés à exactement {distance} cases sont visibles, même à travers les murs.',
  throwEquip:
    "Le {rogue} et la {huntress} peuvent aussi équiper des armes à distance à l'emplacement d'arme ; les autres classes ne le peuvent pas.",
  armorTitle: "Capacité d'armure",
  armorFrom: "La capacité appartient à l'{armor}.",
  subclassTitle: 'Sous-classes et Manuel de spécialisation',
  tomeWhere:
    "Une sous-classe s'obtient en lisant le {tome} ; chaque classe en a deux au choix. {tengu}, le boss de l'étage {depth}, le lâche, sauf dans le cas indiqué plus bas.",
  tomeBadge:
    'Ramasser un manuel pour la première fois donne le badge de spécialisation de la classe.',
  choices: 'Sous-classes : {first}, {second}.',
  gladiator:
    "Seuls les coups portés avec une arme de mêlée comptent (pas les mains nues, les baguettes ni les armes à distance). À partir du coup numéro {from} d'un combo, chaque coup ajoute une part de ses dégâts après armure : {bonus} au début, puis {step} de plus à chaque coup suivant. Le combo s'interrompt si le coup suivant arrive trop tard. Voir {combo}.",
  berserkerFury:
    "Après une perte de santé, s'il vous reste {share} de votre santé maximale ou moins, vous recevez l'effet {fury} : dégâts × {factor}, avec les armes de mêlée, les mains nues et les armes à distance, jusqu'à ce que votre santé repasse au-dessus de {share}. Vous le recevez aussi si vous choisissez cette sous-classe avec {share} ou moins, ou si la santé dépensée pour le bond héroïque vous laisse à ce niveau.",
  berserkerSpeed:
    "Avec au moins {from} créatures sur les cases voisines, alliés compris (le texte du jeu parle d'ennemis), les attaques de mêlée sont plus rapides : elles prennent {two} de temps en moins avec {from}, {each} de moins pour chacune en plus, et {eight} de moins quand les huit cases sont occupées. Les lancers ne sont pas concernés. Voir {speed}.",
  warlock:
    "Se déclenche à chaque gain d'expérience, y compris avec la {experience} ; le texte du jeu dit après avoir tué un ennemi, mais tuer un monstre qui ne donne pas d'expérience ne fait rien. Rend {min} PV aux étages {first} à {every}, puis {step} de plus tous les {every} étages, {max} à partir de l'étage {from}, et réduit la faim de l'équivalent de {hunger} tours.",
  battlemage:
    "Demande une baguette à l'emplacement d'arme. Un coup qui inflige des dégâts rend d'abord {charge} charge à la baguette, puis ajoute ses charges actuelles aux dégâts : de {empty} avec une baguette vide jusqu'au maximum de charges de la baguette ({cap} pour la baguette de départ, au plus {most} après améliorations). Une baguette pleine ne gagne pas de charge et, si elle est améliorée, perd un point de durabilité.",
  battlemageMark: 'Un lancer qui touche marque aussi la cible, comme le fait la {sniper}.',
  assassin:
    "Les attaques de mêlée (mains nues comprises) et les armes à distance infligent des dégâts en plus à un monstre qui ne vous a pas remarqué, et un coup plus fort peut en ajouter davantage : par exemple, un coup qui devait infliger {damage} points de dégâts en reçoit de {min} à {max} de plus. Les tirs de baguette n'ont pas de bonus. Ne subissent pas ces dégâts en plus : {exempt}. Voir {surprise}.",
  freerunnerSpeed:
    "Tant que vous n'êtes pas affamé et que votre force suffit pour votre armure, vous vous déplacez à {speed} fois la vitesse normale.",
  freerunnerEvasion:
    "Dans les mêmes conditions, l'esquive est × {evasion} pendant que vous vous rendez quelque part, y compris quand vous marchez pour attaquer ou ramasser quelque chose. Être touché interrompt la marche, et le bonus disparaît jusqu'à ce que vous marchiez de nouveau. Rester immobile ou attaquer sur place ne donne aucun bonus.",
  sniper:
    "Les armes à distance ignorent l'armure de la cible. Un lancer qui touche marque la cible pendant {mark} fois le temps d'attaque habituel de l'arme ; si votre lancer suivant vise la cible marquée, il ne prend que {half} du temps habituel. Votre lancer suivant, sur n'importe quelle créature, efface l'ancienne marque. Les attaques de mêlée, lames spectrales comprises, n'y gagnent rien.",
  wardenBark:
    "Marcher dans des hautes herbes ou sur une plante donne l'effet {barkskin}, d'une valeur égale au tiers de votre santé maximale (arrondi à l'inférieur) ; il s'ajoute à l'armure et baisse de un à chaque tour.",
  wardenLoot:
    "Chaque fois qu'une plante est déclenchée, par qui ou quoi que ce soit, elle peut laisser une graine ({seed}) et une perle de rosée ({dew}). Les hautes herbes ne donnent rien de plus.",
  allTitle: 'Commun à tous les héros',
  growth:
    "Chaque niveau augmente la santé maximale, la précision et l'esquive, pas la force. Pour les montants et l'expérience que demande chaque niveau, voir {levels}.",
  cap: "Il n'y a pas de niveau maximal. Une fois au-dessus du niveau {limit}, plus aucun monstre ne donne d'expérience ; la {experience} fait encore monter d'un niveau.",
  searching:
    "Fouiller vérifie les cases à une distance de {distance} au plus et trouve toujours ce qui y est caché. L'action prend {turns} tours si rien n'est trouvé ; quand quelque chose est trouvé, elle peut en prendre {long} : les chances sont de {low} au niveau {first} et de {high} à partir du niveau {last} ({rogueLow} et {rogueHigh} pour le {rogue}). L'{ring} change la distance. Remarquer des choses en marchant : {noticing}.",
  regeneration:
    'Vous récupérez {health} PV tous les {turns} tours, sauf si vous êtes affamé. Voir {regen}.',
  strengthLinks: "Force : la {potion} l'augmente ; voir {short} et {damage}.",
  lowStrength: 'force insuffisante',
  spareStrength: 'vos dégâts',
  comboLink: 'le tableau des combos',
  armorShared: "Toutes les capacités d'armure",
  armorKit: "L'armure de classe se fabrique avec le {kit} que le {king} lâche à l'étage {depth}.",
  upgradingSection: '« Amélioration des objets »',
  noticingSection: '« Remarquer les choses cachées »',
  levelsSection: '« Expérience et niveaux du héros »',
  wandsLink: 'la page des baguettes',
} satisfies WikiTranslation<typeof en>;
