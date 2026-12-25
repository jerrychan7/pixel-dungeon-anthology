import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Zaklęcia są na broni i mogą zadziałać, gdy trafiasz. Glify są na zbroi i mogą zadziałać, gdy coś cię trafi. Przedmiot ma naraz tylko jedno z nich.',
  sources:
    'Źródła: {scroll} po przeczytaniu nakłada zaklęcie lub glif na broń białą, przedmiot {boomerang} albo zbroję, zastępując obecne innym; zdejmuje też klątwę i w pełni naprawia przedmiot. Znaleziona broń biała lub zbroja może już je mieć (broń: {weapon}, zbroja: {armor}). Broń, którą trzyma {statue}, jest zawsze zaklęta.',
  price:
    'Zaklęta broń biała oraz zbroja z glifem inna niż zbroja klasowa mają cenę wyższą o {percent}.',
  broken: 'Dla szans i efektów poziom poniżej zera liczy się jak zero; tak samo zepsuty przedmiot.',
  blockTitle: 'Zbroja z glifem pochłania więcej',
  block:
    'Niezależnie od glifu zbroja z glifem może pochłonąć więcej obrażeń. Zbroja klasowa zachowuje wartość pancerza z chwili, gdy powstała: dodany później glif jej nie zwiększa.',
  classGold: 'Zbroja klasowa kosztuje {gold} złota za każde otrzymane trafienie.',
  extraBlock: 'Dodatkowe pochłaniane obrażenia (maksimum)',
  weaponList: 'Zaklęcia broni',
  glyphList: 'Glify zbroi',
  glow: 'Kolor poświaty',
  share: 'Udział przy losowaniu',
  harmsYou: 'Ma koszt lub ryzyko dla noszącego',
  yes: 'Tak',
  fast: ' (miga szybciej)',
  statuses: 'Efekty:',
  immune: 'Nie działa na:',
  partly: 'Działa tylko częściowo na:',
  extraDamage: 'Dodatkowe obrażenia',
  setOnFire: 'Szansa na podpalenie',
  poisonTotal: 'Łączne obrażenia od trucizny',
  healUpTo: 'Leczy maks. (z zadanych obrażeń)',
  hitDamage: 'Obrażenia od trafienia',
  picked: 'Działa jak',
  averageExtra: 'Średnie dodatkowe obrażenia',
  rooted: '{roots} (w turach)',
  shield: 'Pochłaniane obrażenia',
  attackerCharmed: 'Napastnik: {charm}, czas trwania',
  youCharmed: 'Ty: {charm}, czas trwania',
  attackerFrozen: 'Napastnik: {freeze}, czas trwania',
  youBurn: 'Ty: {burn}, czas trwania',
  upTo: 'maks. {turns}',
  armorColumn: 'Zbroje',
  goldPerHit: 'Złoto za każde otrzymane trafienie',
  onAttacker: 'Na napastniku',
  onWearer: 'Na noszącym',
  whenHeroHit: 'Gdy {statue} używa go przeciw tobie',
  fire: 'Zadaje dodatkowe obrażenia od ognia i może nałożyć na cel efekt {burn}.',
  poison:
    'Nakłada na cel efekt {poison}. Cel otrzymuje obrażenia co turę. Ponowne nałożenie liczy czas od nowa; efekt się nie sumuje.',
  death:
    'Próbuje od razu zabić cel. Wrogowie z częściową odpornością otrzymują zamiast tego losowe obrażenia, od zera do ich obecnego zdrowia; całkowicie odporni nie otrzymują żadnych. Gdy {statue} używa go przeciw tobie, też może cię od razu zabić.',
  paralysis: 'Nakłada na cel efekt {paralysis}. Otrzymane obrażenia mogą go zakończyć wcześniej.',
  slowness: 'Nakłada na cel efekt {slow}. Im więcej czasu mu zostało, tym wolniejszy cel.',
  leech:
    'Każde trafienie przywraca ci losową ilość zdrowia, od zera do udziału podanego niżej. Zdrowie nie przekroczy maksymalnego.',
  shock:
    'Piorun zadaje celowi dodatkowe obrażenia, mniejsze niż połowa trafienia (co najmniej jeden punkt). Potem przeskakuje na istoty obok, sojuszników i wrogów. Każdy przeskok to co najmniej połowa poprzedniego, ale mniej niż on, więc łańcuch w końcu się urywa. Nigdy nie wraca do atakującego. W wodzie obrażenia są podwojone.',
  instability:
    'Każde trafienie działa jak jedno z pozostałych zaklęć, wybrane losowo. Szansa poniżej to szansa, że wylosowane zaklęcie zadziała.',
  horror:
    'Nakłada efekt {fear}, więc cel ucieka; każde zadziałanie dodaje do czasu trwania liczbę tur: {terror}. Obrażenia zadane celowi, gdy do końca zostało mniej tur niż {terror}, zawsze kończą efekt; gdy zostało ich co najmniej tyle, efekt trwa. Gdy {statue} używa go przeciw tobie, nakłada zamiast tego efekt {dizzy}, za każdym razem na czas {vertigo} tur.',
  luck: 'Losuje twoje obrażenia jeszcze raz, o jeden raz więcej, niż wynosi poziom ulepszenia. Każde dodatkowe losowanie jest obniżone o swój numer (pierwsze o jeden, drugie o dwa i tak dalej) i liczy się najlepszy wynik. Pancerz celu nie zmniejsza dodatkowych losowań, więc cele z pancerzem dają większy zysk, a lepsza broń zyskuje więcej.',
  tempering:
    'Każde trafienie przywraca trwałość ({restored} pkt), więc broń, która jeszcze działa, nie zużyje się na tyle, by się zepsuć. Zepsutej nie naprawia.',
  affection:
    'Napastnik obok może dostać efekt {charm}, a wtedy ty też go od niego dostajesz. Dopóki efekt trwa, nie możesz atakować tego wroga wręcz; broń miotana i różdżki działają normalnie. Ponowne nałożenie wydłuża pozostały czas. Od poziomu {level} szansa już nie rośnie.',
  antiEntropy:
    'Może nałożyć efekt {freeze} na napastnika obok i efekt {burn} na ciebie. Obrażenia zadane zamrożonemu napastnikowi go rozmrażają.',
  autoRepair:
    'Każde otrzymane trafienie kosztuje złoto i przywraca jeden punkt trwałości; to samo trafienie potem zużywa zbroję jak zwykle, więc w praktyce zbroja przestaje się zużywać. Zepsutej nie naprawia. Płacisz też, gdy zbroja nie jest uszkodzona, oraz za zbroję nigdy nieulepszoną lub zdegradowaną, która w ogóle się nie zużywa. Jeśli masz za mało złota, nic się nie dzieje.',
  bounce:
    'Może odepchnąć napastnika obok o jedno pole, jeśli pole za nim jest wolne. Pułapki i przepaści liczą się jako wolne, więc napastnik może uruchomić pułapkę lub spaść (latający nie spadają).',
  displacement:
    'Może przenieść cię na losowe wolne pole w zasięgu wzroku. Im więcej wolnej podłogi widzisz, tym większa szansa, że zadziała. Nie działa na piętrach z bossem.',
  entanglement:
    'Może nałożyć na ciebie efekt {roots} i dać ci efekt {shield}, który pochłania obrażenia od zwykłych ataków, dopóki się nie poruszysz. Nie zatrzymuje gazu, ognia, magii ani trafienia, które go uruchomiło. Na wyższych poziomach unieruchomienie trwa krócej. Gdy latasz, ukorzenienie ci nie grozi.',
  metabolism:
    'Może zamienić sytość w zdrowie: przywraca mniej niż {share} maks. zdrowia i kosztuje tyle sytości, ile upływ {turns} tur. Nie działa przy wygłodzeniu ani przy pełnym zdrowiu.',
  multiplicity:
    'Jeśli jest miejsce, obok ciebie może się pojawić {image}, kosztem maks. {share} twojego maks. zdrowia. To może cię zabić.',
  potential:
    'Gdy wróg obok cię trafi, piorun może uderzyć was oboje. Wróg otrzymuje maks. tyle obrażeń, ile zadało to trafienie, a ty maks. tyle, ile on.',
  stench:
    'Może uwolnić toksyczny gaz pod napastnikiem obok. Gaz się rozprzestrzenia i może zranić też ciebie.',
  viscosity:
    'Może wstrzymać obrażenia od trafienia i zadać ci je później, po {n} pkt na turę. Sumują się.',
  orange: 'pomarańczowy',
  indigo: 'ciemnofioletowy',
  black: 'czarny',
  gold: 'żółty',
  darkRed: 'ciemnoczerwony',
  blue: 'niebieski',
  darkGrey: 'ciemnoszary',
  brightGreen: 'jaskrawozielony',
  dustyPink: 'brudnoróżowy',
  white: 'biały',
  pink: 'różowy',
  deepBlue: 'intensywnie niebieski',
  beige: 'beżowy',
  skyBlue: 'błękitny',
  red: 'czerwony',
  green: 'zielony',
  purple: 'fioletowy',
  lightBlue: 'jasnoniebieski',
  darkGreen: 'ciemnozielony',
  rulesTitle: 'Zasady ogólne',
  higher: 'Na poziomie {level}:',
  glyphTrigger:
    'Glify reagują tylko na zwykły atak wroga, który trafi. Pułapki, gaz, ogień i magia, np. pociski i promienie, ich nie uruchamiają.',
  weaponSelf:
    'Zaklęcie na twojej broni nie rani cię bezpośrednio. Cel podpalony na czymś łatwopalnym może jednak wzniecić ogień, który cię poparzy.',
  instabilityScene:
    'Obliczenia dla broni {sword} przy dokładnie wystarczającej sile, celu bez pancerza i niepełnym zdrowiu: od obrażeń, które może zadać {sword}, zależy, jak często działają niektóre wylosowane zaklęcia, a przy pełnym zdrowiu wylosowane zaklęcie wampira nigdy nie działa.',
  luckStrength: 'Tabele zakładają siłę dokładnie wystarczającą dla broni.',
  luckBare: '{sword} przeciw celowi bez pancerza:',
  luckArmored:
    '{sword} przeciw celowi z takim pancerzem, jaki ma {foe} (pochłania maks. {n} pkt obrażeń):',
  frozenElemental: 'Gdy {elemental} zamarza, otrzymuje też obrażenia: {damage} pkt.',
  openCells: 'Wolne pola: {cells}',
  transmutation:
    'Studnia transmutacji zmienia zaklętą broń białą (z wyjątkiem: {sword}) w inną, z nowym losowym zaklęciem.',
  classLevel:
    'Zbroja klasowa nie zachowuje poziomu zbroi, z której powstała, i nie można jej ulepszyć, więc jej glif zawsze działa jak w kolumnie {level}.',
  glyphShare: 'Przy losowaniu każdy glif ma taki sam udział: {share}.',
  immuneAttacker: 'Nie działa na tych napastników (na ciebie nadal może):',
  durationTurns: 'Czas trwania (w turach)',
  loss: 'Ulepszenie może usunąć zaklęcie lub glif; szanse podaje strona {page}.',
  ignoresCharm: 'Ci wrogowie atakują cię nawet pod wpływem zauroczenia:',
  always: 'Szansa na każdym poziomie wynosi {chance}.',
  sameExtra: 'Średnie dodatkowe obrażenia na każdym poziomie: {n}.',
  pumped: 'Gdy {goo} wzdyma się przed atakiem, też ignoruje zauroczenie.',
} satisfies WikiTranslation<typeof en>;
