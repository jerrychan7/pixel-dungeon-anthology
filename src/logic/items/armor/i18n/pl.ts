// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item}: zaciska się boleśnie wokół ciebie',
    identify: 'Przedmiot „{item}” nie ma już przed tobą tajemnic. To {result}.',
    broken: '{item} (do naprawy) :{str}',
    incompatible: 'Oddziaływanie różnych typów magii wymazało glif na tej zbroi!',
    enchanted: 'Spoczywa na nim zaklęcie.',
    absorb: '\n\nTen przedmiot ({name}) pochłania do {absorb} punktów obrażeń na atak. ',
    encumberedWorn: '\n\nMasz za mało siły, więc poruszasz się wolniej i gorzej się bronisz. ',
    encumberedUnworn: '\n\nMasz za mało siły, więc ta zbroja zmniejszy twoją szybkość i obronę. ',
    typical:
      '\n\nTypowa rzecz tego rodzaju ({name}) pochłania do {absorb} punktów obrażeń na atak i wymaga {str} punktów siły. ',
    tooHeavy: 'Ta zbroja prawdopodobnie jest dla ciebie za ciężka. ',
    wearing: '\n\nMasz na sobie: {name}.',
    wearingCursed: '\n\nMasz na sobie: {name}. Ciąży na tym klątwa, więc nie da się tego zdjąć.',
    lurking: '\n\nWyczuwasz złowrogą magię czającą się w tym przedmiocie ({name}).',
  },
  ClassArmor: {
    lowHealth: 'Twoje zdrowie jest zbyt niskie!',
    notEquipped: 'Musisz nosić tę zbroję by używać jej specjalnych mocy!',
    info: 'To coś wygląda niesamowicie!',
  },
  ClothArmor: {
    name: 'płócienna zbroja',
    info: 'Ta lekka zbroja zapewnia podstawową ochronę.',
  },
  HuntressArmor: {
    noEnemies: 'Nie widać przeciwników',
    notHuntress: 'Tylko łowczynie mogą używać tej zbroi!',
    name: 'peleryna łowczyni',
    info: 'Łowczyni w takiej pelerynie potrafi stworzyć wachlarz widmowych ostrzy. Każde z nich mierzy w jednego wroga w polu widzenia łowczyni i zadaje obrażenia zależne od trzymanej broni białej.',
  },
  LeatherArmor: {
    name: 'skórzana zbroja',
    info: 'Pancerz zrobiony z wyprawionej zwierzęcej skóry. Co prawda nie jest tak lekki, jak płócienna kamizelka, ale zapewnia lepszą ochronę.',
  },
  MageArmor: {
    notMage: 'Tylko magowie mogą używać tej zbroi!',
    name: 'szata maga',
    info: 'W tej wspaniałej szacie mag może rzucić zaklęcie płynnej ziemi: wszyscy wrogowie w polu widzenia staną w ogniu i jednocześnie nie będą mogli się ruszyć.',
  },
  MailArmor: {
    name: 'kolczuga',
    info: 'Połączone metalowe kółka tworzą mocną, ale elastyczną zbroję.',
  },
  PlateArmor: {
    name: 'zbroja płytowa',
    info: 'Olbrzymie płyty stali zostały połączone w zbroję, zapewniającą niezrównaną ochronę każdemu bohaterowi zdolnemu do dźwigania jej ciężaru.',
  },
  RogueArmor: {
    fov: 'Możesz skoczyć wyłącznie na puste pole w zasięgu wzroku.',
    notRogue: 'Tylko łotrzykowie mogą nosić tę zbroję!',
    name: 'strój łotrzyka',
    prompt: 'Wybierz cel skoku',
    info: 'W tym ciemnym stroju łotrzyk może wykonać sztuczkę zwaną "bombą dymną" (choć bez prawdziwych materiałów wybuchowych): oślepia wrogów, którzy go widzą, i odskakuje w bok.',
  },
  ScaleArmor: {
    name: 'zbroja łuskowa',
    info: 'Metalowe łuski wszyte w skórzaną kamizelkę tworzą skuteczny, elastyczny pancerz.',
  },
  WarriorArmor: {
    notWarrior: 'Tylko wojownicy mogą używać tej zbroi!',
    name: 'zbroja wojownika',
    prompt: 'Wybierz kierunek skoku',
    info: 'Ta zbroja wygląda na ciężką, ale pozwala wojownikowi wykonać heroiczny skok w wybrane miejsce i uderzeniem o ziemię ogłuszyć wszystkich sąsiednich wrogów.',
  },
} satisfies Translation<typeof en, 'pl'>;
