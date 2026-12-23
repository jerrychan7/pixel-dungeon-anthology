// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'abeille dorée',
  },
  Blacksmith: {
    name: 'forgeron troll',
    noPickaxe: "Tu t'fous d'moi ? L'est où ma pioche ?!",
    gold2: "Du minerai noir. 15 morceaux. Sérieusement, c'est si dur que ça ?",
    blood2: "J'ai dit que j'avais besoin de sang de chauve-souris sur la pioche. Allez allez !",
    completed: 'Ah, tu es revenu... Mieux vaut tard que jamais.',
    getLost: "Je suis occupé. Va-t'en !",
    looksBetter: "votre {item} a l'air mieux maintenant",
    differentItems: 'Prends 2 objets différents, pas le même deux fois !',
    sameType: 'Prends 2 objets du même type !',
    identify: "J'ai besoin de savoir avec quoi je travaille, identifiez moi ça avant !",
    cursed: 'Je ne travaillerai pas avec des objets maudits !',
    junk: "C'est une blague ? La qualité est trop basse !",
    cannotReforge: 'Je ne peux pas reforger ces objets !',
    desc: "Ce forgeron troll a l'air d'un troll comme un autre : il est grand et maigre, et sa peau ressemble à de la pierre, que ce soit sa couleur ou sa texture. Il est en train de travailer avec des outils trop petits pour lui.",
  },
  Ghost: {
    name: 'fantôme triste',
    defenseVerb: 'esquivé',
    desc: 'Le fantôme est à peine visible. On distingue un point lumineux informe avec un visage plein de tristesse.',
    rose1:
      "Bonjour aventurier... J'étais comme vous, un jour, fort et confiant... Je suis mort désormais... Mais je ne peux pas partir... Pas tant que je n'aurai pas retrouvé ma _rose séchée_... Elle est très importante à mes yeux... Un monstre l'a prise sur mon cadavre...",
    rose3:
      "Oui ! OUI !!! C'est ça ! Donnez la moi ! Vous pouvez prendre l'un de ces objets, ils vous seront peut-être utiles pendant votre voyage...",
    rat1: "Boujour aventurier... J'étais comme vous, un jour, fort et confiant... Et maintenant je suis décédé... Mais je ne peux pas quitter cet endroit... Pas tant que je n'aurai pas pris ma revanche... Tuez le _rat fétide_, celui qui a pris ma vie...",
    rat3: "Oui ! Cette créature infâme est vaincue et je peux enfin reposer en paix... Je vous prie d'accepter l'un de ces objets, ils vous seront peut-être utiles pendant votre voyage...",
    weapon: 'Arme du fantôme',
    armor: 'Armure du fantôme',
    farewell: 'Adieu, aventurier !',
  },
  Imp: {
    name: 'diablotin ambitieux',
    defenseVerb: 'esquivé',
    desc: 'Les diablotins sont des démons mineurs. On ne les remarque pas pour leur force ou leur aptitude à la magie, mais plutôt pour leur intelligence et leur sociabilité. Beaucoup de diablotins préfèrent vivre parmi les non-démons.',
    monks1:
      "Etes vous un aventurier ? J'adooore les aventuriers ! On peut toujours compter sur eux quand on a besoin de tuer un truc ! Pas vrai ? Avec une prime à la clé bien sûr ;)\nMoi, j'aurai besoin qu'on me débarasse des _moines_. Vous voyez, j'aimerais établir un petit commerce par ici, mais ces dingues n'achètent jamais rien et effrayent les autres clients... Alors, s'il vous plaît, tuez... disons _8_ d'entre eux, et la récompense est à vous. ",
    golems2: 'Comment se passe votre safari avec les golems ?',
    monks2:
      "Oh, vous êtes encore en vie ! Je savais que votre kung-fu était plus fort ;) Au fait, n'oubliez pas de ramasser les jetons de ces moines.",
    cya: 'À bientôt, {hero} !',
    hey: 'Par ici, {hero} !',
    message:
      "Oh oui ! Vous êtes mon Héros !\nPour ce qui est de votre récompense, je n'ai pas d'argent sur moi, mais je possède quelque chose de bien mieux pour vous. Cette bague est un bijou de famille : mon grand-père l'a ôté lui-même du doigt d'un paladin mort.",
    reward: 'Prendre la bague',
  },
  ImpShopkeeper: {
    greetings: "Salut, l'ami !",
    name: 'diablotin ambitieux',
    desc: 'Les diablotins sont des démons mineurs. On ne les remarque pas pour leur force ou leur aptitude à la magie, mais plutôt pour leur intelligence et leur sociabilité. Beaucoup de diablotins préfèrent vivre parmi les non-démons.',
  },
  MirrorImage: {
    name: 'image miroir',
    desc: 'Cette illusion possède une forte ressemblance avec vous, mais elle est plus pâle et frissonne un peu.',
  },
  RatKing: {
    name: 'roi des rats',
    notSleeping: 'Je ne dormais pas !',
    nonsense:
      "Qu'y a-t-il ? Je n'ai pas le temps pour ces bêtises. Mon royaume ne va pas se gouverner tout seul !",
    desc: 'Ce rat est un peu plus grand que les autres et porte une petite couronne sur la tête.',
  },
  Shopkeeper: {
    name: 'marchand',
    desc: "Ce gros marchand serait plus à sa place dans le centre-ville d'une grosse cité que dans un donjon. Ses prix expliquent sans doute pourquoi il préfère commercer ici.",
  },
  Wandmaker: {
    name: 'vieux faiseur de baguettes',
    defenseVerb: 'absorbé',
    desc: 'Ce gentleman, vieux mais robuste, a une expression un peu confuse. Il est protégé par un bouclier magique.',
    message:
      "Oh, je vois que vous avez réussi ! J'espère ne pas vous avoir trop dérangé. Comme promis, vous pouvez prendre l'un de mes meilleurs sceptres.",
    battle: 'Sceptre pour le combat',
    farewell: 'Bonne chance dans votre quête, {hero} !',
    berry1:
      "Oh, quelle agréable surprise de rencontrer quelqu'un à un tel endroit ! Je suis venu ici pour un ingrédient rare, la _graine rougebaie_. Etant un magicien, je peux me défendre contre les monstres d'ici, mais je me perds très facilement, c'est très embarrassant. Vous pourriez peut-être m'aider ? Je serai heureux de payer vos services avec l'un de mes meilleurs sceptres.",
    dust1:
      "Oh, quelle agréable surprise de rencontrer quelqu'un à un tel endroit ! Je suis venu ici pour un ingrédient rare, la _poussière de mort_. Elle peut être récoltée sur les restes des squelettes, et il y en a beaucoup dans le coin. Etant un magicien, je peux me défendre contre les monstres d'ici, mais je me perds très facilement, c'est très embarrassant. Vous pourriez peut-être m'aider ? Je serai heureux de payer vos services avec l'un de mes meilleurs sceptres.",
  },
} satisfies Translation<typeof en, 'fr'>;
