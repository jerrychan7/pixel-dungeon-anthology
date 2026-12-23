// 每条 fr 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': {
    from: ['remixed', 'Bee_Desc'],
    edits: [
      [
        'malgré leur petite taille, les abeilles tendent à protéger leur ruche férocement. Elles ne vivent pas longtemps par contre',
        'Malgré leur petite taille, les abeilles dorées protègent farouchement leur maître. Elles ne vivent toutefois pas longtemps',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        " l'humain ! Tu veux te rendre utile, pas vrai ? Prends c'te pioche et va miner du _minerai d'or noir_, _15 morceaux_ devraient suffire. Comment ça, comment je vais payer ? Radin... Ok, ok, je n'ai pas d'argent, mais je peux forger pour toi. T'as de la chance, je suis le seul forgeron des environs",
        ", l'humain ! Vous voulez vous rendre utile, hein ? Prenez c'te pioche et minez-moi du _minerai d'or sombre_, _15 morceaux_ devraient suffire. Comment ça, comment je vais payer ? Espèce de rapace...\nBon, bon, j'ai pas d'argent pour payer, mais je peux forger pour vous. Estimez-vous heureux, je suis le seul forgeron du coin",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        " l'humain ! Tu veux être utile, pas vrai ? Prends c'te pioche et _tue une chauve-souris_ avec : j'ai besoin de son sang sur l'outil. Comment ça, je donne quoi en échange ? Cupide... Ok, ok, j'ai pas d'argent, mais je peux forger pour toi. T'as une sacrée veine, je suis le seul forgeron du coin !",
        ", l'humain ! Vous voulez vous rendre utile, hein ? Prenez c'te pioche et _tuez une chauve-souris_ avec, il me faut son sang sur la tête de l'outil. Comment ça, comment je vais payer ? Espèce de rapace...\nBon, bon, j'ai pas d'argent pour payer, mais je peux forger pour vous. Estimez-vous heureux, je suis le seul forgeron du coin.",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.noPickaxe': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
    edits: [
      [
        "Tu t'fous d'moi ? L'est où ma pioche ",
        'Vous vous fichez de moi ? Elle est où, ma pioche ',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [
      [
        "noir. 15 morceaux. Sérieusement, c'est si dur que ça ",
        "d'or sombre. 15 morceaux. Sérieusement, c'est si dur que ça ",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [['allez ', 'allez ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [['tu es', 'vous voilà']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Blacksmith.getLost': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
    edits: [["Va-t'en ", 'Allez-vous-en ']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [["votre %s a l'air mieux", '{item} a meilleure allure']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [
      [
        'ds 2 objets différents, pas le même deux fois ',
        'ez 2 objets différents, pas deux fois le même ',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['ds 2 objets du même type ', 'ez 2 objets du même type ']],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [[' moi ça avant ', '-moi ça avant ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.cursed': {
    from: ['remixed', 'Blacksmith_Verify4'],
    edits: [['its ', 'its ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.junk': {
    from: ['remixed', 'Blacksmith_Verify5'],
    edits: [
      [
        'une blague ? La qualité est trop basse ',
        'de la camelote, la qualité est bien trop mauvaise ',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['ts ', 'ts ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        ' : il est grand et maigre, et sa peau ressemble à de la pierre, que ce soit sa couleur ou sa texture. Il est en train de travai',
        ' : il est grand et maigre, et sa peau ressemble à de la pierre, que ce soit sa couleur ou sa texture. Il est en train de travail',
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': ['remixed', 'Ghost_Rose1'],
  'Ghost.rose2': {
    from: ['remixed', 'Ghost_Rose2'],
    edits: [[' moi... Trouvez la rose', '-moi... _Trouvez la rose_']],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [[" ! OUI !!! C'est ça ! Donnez la moi ", " ! OUI !!! C'est ça ! Donnez-la-moi "]],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [['u', 'n']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [['Détruisez cette abomination', "_Tuez l'abomination_"]],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [[' ', ' ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Ghost.curse1': {
    own: '自译，未经母语者审校',
  },
  'Ghost.curse2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.yes': {
    own: '自译，未经母语者审校',
  },
  'Ghost.no': {
    own: '自译，未经母语者审校',
  },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': {
    from: ['shattered', 'windows.wndsadghost.farewell'],
    edits: [['r ', 'r ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': ['remixed', 'Imp_Defense'],
  'Imp.desc': ['remixed', 'Imp_Desc'],
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [
      [
        "Etes-vous un aventurier ? J'adooore les aventuriers ! On peut toujours compter sur eux quand on a besoin de tuer un truc ! Pas vrai ? Avec une prime à la clé bien sûr ;) Moi, j'aurai besoin qu'on me débarasse des _golems_. Vous voyez, j'aimerais commencer ma petite affaire par ici, mais ces golems sont très mauvais pour le business ! C'est dur de négocier avec des morceaux de granite errants, maudits soient-ils ! Alors, s'il vous plaît, tuez... disons _6_ d'entre eux",
        "Êtes-vous un aventurier ? J'adore les aventuriers ! On peut toujours compter sur eux quand il faut tuer quelque chose. Pas vrai ? Contre une prime, bien sûr ;)\nDans mon cas, ce sont des _golems_ qu'il faut tuer. Voyez-vous, je compte lancer un petit commerce ici, mais ces stupides golems sont mauvais pour les affaires ! Il est très difficile de négocier avec des blocs de granit ambulants, maudits soient-ils ! Alors, s'il vous plaît, tuez... disons _6 d'entre eux_",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        "Etes vous un aventurier ? J'adooore les aventuriers ! On peut toujours compter sur eux quand on a besoin de tuer un truc ! Pas vrai ? Avec une prime à la clé bien sûr ;) Moi, j'aurai besoin qu'on me déba",
        "Êtes-vous un aventurier ? J'adooore les aventuriers ! On peut toujours compter sur eux quand on a besoin de tuer un truc ! Pas vrai ? Avec une prime à la clé bien sûr ;)\nMoi, j'aurai besoin qu'on me débar",
      ],
    ],
    reason: '去掉仓库译文首尾的空格；按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['ms ', 'ms ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [['ie ', 'ie ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.cya': {
    from: ['shattered', 'actors.mobs.npcs.imp.cya'],
    edits: [['%s ', '{hero} ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.hey': {
    from: ['shattered', 'actors.mobs.npcs.imp.hey'],
    edits: [['%s ', '{hero} ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.message': {
    from: ['shattered', 'windows.wndimpold.message'],
    edits: [
      [
        " ! Vous êtes mon Héros ! Pour ce qui est de votre récompense, je n'ai pas d'argent sur moi, mais je possède quelque chose de bien mieux pour vous. Cette bague est un bijou de famille ",
        " ! Vous êtes mon héros !\nPour ce qui est de votre récompense, je n'ai pas d'argent sur moi, mais je possède quelque chose de bien mieux pour vous. Cet anneau est un bijou de famille ",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Imp.reward': {
    from: ['shattered', 'windows.wndimpold.reward'],
    edits: [['a bague', "'anneau"]],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ImpShopkeeper.greetings': {
    from: ['remixed', 'ImpShopkeeper_Greetings'],
    edits: [['i ', 'i ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': ['remixed', 'ImpShopkeeper_Desc'],
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [['frissonn', 'tremblot']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': {
    from: ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
    edits: [['mais pas ', 's pas ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RatKing.nonsense': {
    from: ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
    edits: [
      [
        " ? Je n'ai pas le temps pour ces bêtises. Mon royaume ne va pas se gouverner tout seul ",
        " ? Je n'ai pas le temps pour ces bêtises. Mon royaume ne va pas se gouverner tout seul ",
      ],
    ],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [['t ', 't marsupial ']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': ['remixed', 'WandMaker_Defense'],
  'Wandmaker.desc': ['remixed', 'WandMaker_Desc'],
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [
      [
        " ! J'espère ne pas vous avoir trop dérangé. Comme promis, vous pouvez prendre l'un de mes meilleurs sceptr",
        " ! J'espère ne pas vous avoir trop dérangé. Comme promis, vous pouvez prendre l'une de mes meilleures baguett",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.battle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['Sceptre pour l', 'Baguette d']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Wandmaker.nonBattle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.farewell': {
    from: ['shattered', 'windows.wndwandmaker.farewell'],
    edits: [['%s ', '{hero} ']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        " ! Je suis venu ici pour un ingrédient rare, la _graine rougebaie_. Etant un magicien, je peux me défendre contre les monstres d'ici, mais je me perds très facilement, c'est très embarrassant. Vous pourriez peut-être m'aider ? Je serai heureux de payer vos services avec l'un de mes meilleurs sceptr",
        " ! Je suis venu ici pour un ingrédient rare, la _graine de rancebaie_. Étant un magicien, je peux me défendre contre les monstres d'ici, mais je me perds très facilement, c'est très embarrassant. Vous pourriez peut-être m'aider ? Je serai heureux de payer vos services avec l'une de mes meilleures baguett",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.berry2': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        " ! Je suis venu ici pour un ingrédient rare, la _poussière de mort_. Elle peut être récoltée sur les restes des squelettes, et il y en a beaucoup dans le coin. Etant un magicien, je peux me défendre contre les monstres d'ici, mais je me perds très facilement, c'est très embarrassant. Vous pourriez peut-être m'aider ? Je serai heureux de payer vos services avec l'un de mes meilleurs sceptr",
        " ! Je suis venu ici pour un ingrédient rare, la _poussière d'os_. Elle peut être récoltée sur les restes des squelettes, et il y en a beaucoup dans ce donjon. Étant un magicien, je peux me défendre contre les monstres d'ici, mais je me perds très facilement, c'est très embarrassant. Vous pourriez peut-être m'aider ? Je serai heureux de payer vos services avec l'une de mes meilleures baguett",
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.dust2': {
    from: ['remixed', 'WandMaker_Dust2'],
    edits: [
      [
        "Vous avez la poussière des morts , %s ? Les piles d'ossements sont les endroits à vérifi",
        "Avez-vous trouvé la _poussière d'os_, {hero} ? Les tas d'ossements sont les endroits les plus évidents où cherch",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一；按评审意见订正拼写、标点、语法和误译',
  },
  'Wandmaker.fish1': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.fish2': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
