import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: 'Zabite potwory powoli zastępują nowe, nocą szybciej. Więcej na stronie {page}.',
  introHit:
    'Szanse trafienia dotyczą wojownika bez wyposażenia, na poziomie równym podanemu piętru. Potwór, który cię jeszcze nie zauważył, nie może zrobić uniku.',
  introResist:
    'Źródło, na które potwór ma częściową odporność, zadaje losowe obrażenia: od zera do pełnej wartości. Źródło, na które ma całkowitą odporność, nie zadaje mu obrażeń i nie nakłada na niego swojego efektu.',
  introLevel: {
    one: 'Poziom podany po doświadczeniu to najwyższy poziom bohatera, na którym potwór jeszcze je daje. Gdy bohater przekroczy ten poziom o więcej niż {n} poziom, przestają wypadać także zwykłe łupy.',
    few: 'Poziom podany po doświadczeniu to najwyższy poziom bohatera, na którym potwór jeszcze je daje. Gdy bohater przekroczy ten poziom o więcej niż {n} poziomy, przestają wypadać także zwykłe łupy.',
    many: 'Poziom podany po doświadczeniu to najwyższy poziom bohatera, na którym potwór jeszcze je daje. Gdy bohater przekroczy ten poziom o więcej niż {n} poziomów, przestają wypadać także zwykłe łupy.',
    other:
      'Poziom podany po doświadczeniu to najwyższy poziom bohatera, na którym potwór jeszcze je daje. Gdy bohater przekroczy ten poziom o więcej niż {n} poziomu, przestają wypadać także zwykłe łupy.',
  },
  monster: 'Potwór',
  variantTag: 'Rzadka odmiana',
  rangedTag: 'Z dystansu',
  byWeapon: 'Zależnie od broni',
  notSpawned:
    'Poza zwykłymi potworami pojawiającymi się na piętrach. Przy każdym wpisie opisano, jak je spotkać.',
  hitAgainst:
    'Szanse trafienia dotyczą wojownika bez wyposażenia, na poziomie równym piętru, od którego potwór pojawia się często. Każdy wpis podaje to piętro.',
  meleeDamage: 'Obrażenia wręcz',
  attackTime: 'Tury na atak',
  speed: 'Szybkość ruchu',
  speedValue: '{n}× szybkość bohatera',
  flying: 'Latanie',
  yes: 'Tak',
  resists: 'Częściowa odporność',
  immune: 'Całkowita odporność',
  experienceValue: '{n}, do poziomu bohatera {level}',
  none: 'Brak',
  byDepth: 'Według piętra',
  weapon: 'Broń',
  accuracy: 'Celność',
  anyScroll: 'Losowy zwój',
  anyPotion: 'Losowa mikstura',
  anyWeapon: 'Losowa broń',
  gold: '{n} złota',
  variant:
    'Rzadka odmiana potwora {base}. Pojawia się tylko wśród potworów, które przybywają już po wejściu na piętro: za każdym razem, gdy ma przybyć {base}, z szansą {chance} przychodzi zamiast tego ta odmiana.',
  hasVariant: 'Rzadka odmiana: {variant}.',
  bleed:
    'Każde trafienie z szansą {chance} nakłada efekt {effect} o sile równej obrażeniom tego trafienia.',
  steal:
    'Dopóki nic nie niesie, trafieniem kradnie coś, czego nie masz na sobie, i ucieka. Zabiera całą stertę albo całą torbę z zawartością. Po śmierci zostawia łup.',
  fleeGold: 'Gdy ucieka, po każdym trafieniu bronią gubi {n} złota.',
  blind: 'Udana kradzież nakłada też na ciebie efekt {effect} na czas {turns} tur.',
  batHeal: 'Odzyskuje tyle zdrowia, ile zadaje obrażeń, maks. do pełnego zdrowia.',
  enraged:
    'Gdy zdrowie spadnie poniżej {health} pkt, wpada we wściekłość i zadaje {damage} pkt obrażeń. Wpadnięcie we wściekłość kosztuje go turę.',
  poison:
    'Każde trafienie z szansą {chance} nakłada efekt {effect} na czas {turns} tur. Potem potwór wycofuje się i snuje za sobą pajęczyny, aż efekt minie albo zabraknie mu drogi ucieczki.',
  burn: 'Każde trafienie z szansą {chance} nakłada efekt {effect} na czas maks. {burn} tur. Efekt może minąć wcześniej, tym łatwiej, im mniej masz zdrowia, a woda go gasi.',
  frost: 'Zamrożenie zadaje mu {damage} pkt obrażeń.',
  disarm:
    'Każde trafienie z szansą {chance} wytrąca ci broń na podłogę pod nogami. {knuckles} i przeklęta broń zostają w twoich rękach.',
  paralyse: 'Każde trafienie z szansą {chance} nakłada efekt {effect} na czas {turns} tur.',
  charm:
    'Każde trafienie z szansą {chance} nakłada efekt {effect} na czas {turns} tur. Dopóki trwa, nie możesz atakować tego potwora wręcz; broń miotana i różdżki działają jak zwykle.',
  blink: {
    one: 'Jeśli widzi miejsce, do którego zmierza, i dzieli go od niego więcej niż {n} pole, teleportuje się tam zamiast iść. Nie zajmuje to czasu, więc może od razu atakować. Przed następną teleportacją musi przejść drogę o długości {steps} pól.',
    few: 'Jeśli widzi miejsce, do którego zmierza, i dzieli go od niego więcej niż {n} pola, teleportuje się tam zamiast iść. Nie zajmuje to czasu, więc może od razu atakować. Przed następną teleportacją musi przejść drogę o długości {steps} pól.',
    many: 'Jeśli widzi miejsce, do którego zmierza, i dzieli go od niego więcej niż {n} pól, teleportuje się tam zamiast iść. Nie zajmuje to czasu, więc może od razu atakować. Przed następną teleportacją musi przejść drogę o długości {steps} pól.',
    other:
      'Jeśli widzi miejsce, do którego zmierza, i dzieli go od niego więcej niż {n} pola, teleportuje się tam zamiast iść. Nie zajmuje to czasu, więc może od razu atakować. Przed następną teleportacją musi przejść drogę o długości {steps} pól.',
  },
  keepAway: 'Nie może atakować sąsiedniego pola: strzela z dystansu i cofa się przed tobą.',
  cripple: 'Każde trafienie z szansą {chance} nakłada efekt {effect} na czas {turns} tur.',
  splash:
    'Gdy trafisz go bronią, kwas pryska z powrotem na ciebie i zadaje obrażenia od zera do pełnej wartości obrażeń twojego trafienia.',
  gas: 'Po każdym trafieniu bronią wydziela paraliżujący gaz.',
  explosion:
    'Po śmierci wybucha i zadaje {damage} pkt obrażeń wszystkim obok, także tobie. Zbroja pochłania część tych obrażeń.',
  split:
    'Trafienie bronią, które go nie zabija ani nie zostawia ledwo żywego, dzieli go na dwa potwory, które dzielą między siebie pozostałe zdrowie, jeśli obok jest wolne pole. Na nowego potwora przechodzą też efekty: {burning}, {poison}.',
  shamanZap:
    'Z dystansu rzuca błyskawicę, która zadaje {damage} pkt obrażeń ({wet} pkt, jeśli stoisz w wodzie) i omija pancerz. Czas jednego rzutu w turach: {time}. Szansa trafienia: {hit}. Z sąsiedniego pola nie rzuca błyskawic, atakuje tylko wręcz.',
  warlockZap:
    'Z dystansu wystrzeliwuje cienisty pocisk, który zadaje {damage} pkt obrażeń i omija pancerz. Czas jednego strzału w turach: {time}. Szansa trafienia: {hit}. Z sąsiedniego pola atakuje tylko wręcz.',
  weaken: 'Pocisk, który trafi, z szansą {chance} nakłada efekt {effect} na czas {turns} tur.',
  gaze: 'Atakuje tylko śmiercionośnym spojrzeniem: {damage} pkt obrażeń z pominięciem pancerza. Czas jednego użycia w turach: {time}. Szansa trafienia: {hit}. Promień może trafić wszystkich na swojej linii, także potwory i inne istoty.',
  curse:
    'Przy każdej swojej akcji odzyskuje {n} pkt zdrowia: co turę, gdy atakuje lub stoi, ale gdy idzie, tylko w odstępach {turns} tur. Jego trafienia odpychają cię o jedno pole, jeśli jest wolne. Po jego śmierci w tym miejscu wraca {ghost}.',
  mimicGold: 'Każde trafienie z szansą {chance} wytrąca na podłogę {share} twojego złota.',
  statueHit:
    'Stoi bez ruchu, dopóki nie otrzyma obrażeń, nie zadziała na nią efekt {terror} lub {amok} albo nie uśpi jej {lullaby}. Jej obrażenia, szybkość i celność zależą od broni, którą trzyma; ta broń jest zaklęta.',
  whereStatue: 'Stoi w pomieszczeniu {room}.',
  wherePiranha: 'Żyje w wodzie w pomieszczeniu {room}, a poza wodą ginie.',
  whereWraith:
    'Gdy otworzysz grób, na każdym wolnym polu nad tobą, pod tobą i po bokach pojawia się upiór. Szczątki z przeklętym przedmiotem wypuszczają jednego tam, gdzie leżą.',
  whereMimic:
    'Niektóre skrzynie to mimiki: zwykłe skrzynie od piętra {from} w dół, czasem skrzynie w pomieszczeniu {treasury} (nawet na piętrze {first}) i jedna w pomieszczeniu {ratKing} na piętrze {king}. Mimik zostawia to, co było w skrzyni.',
  whereFetid:
    'Gdy przyjmiesz zadanie, które zleca {ghost} (przedmiot do przyniesienia: {skull}), pojawia się przy następnym zabiciu na tym piętrze któregoś z tych potworów: {rat}, {gnoll}, {crab}.',
  whereCurse:
    'Gdy zgodzisz się pomóc w sprawie klątwy, pojawia się w miejscu, które zajmuje {ghost}.',
  ifLevel: 'do poziomu bohatera {level}',
  ifSkeletonWeapon: 'do poziomu bohatera {level}',
  ifStatueWeapon: 'broń, którą trzymała',
  ifRose:
    'tylko podczas zadania, które zleca {ghost} (przedmiot do przyniesienia: {rose}); to szansa przy pierwszym zabiciu, która potem rośnie aż do pewności',
  ifImp: 'tylko podczas zadania na ten rodzaj potwora, które zleca {imp}',
  onHit: 'po trafieniu',
  source: {
    Electricity: 'błyskawica (źródła: {wand}, {shock}, {potential}, {trap})',
    ToxicGas: 'toksyczny gaz',
    Sleep: 'magiczny sen',
  },
  aboutFigures: 'O tych liczbach',
  introDuration: 'Czasy trwania nie uwzględniają przedmiotu {ring}, który skraca niektóre z nich.',
  statueDrop: 'Zostawia broń, którą trzymała (szanse w tabeli powyżej).',
  ifSkull:
    'tylko podczas zadania, które zleca {ghost} (przedmiot do przyniesienia: {skull}); tylko wtedy ten potwór się pojawia',
  statueTable:
    'Tabela pokazuje broń bez ulepszeń; z szansą {chance} rzeźba trzyma ulepszoną i zadaje wtedy więcej obrażeń. Przyjęto, że liczba mikstur, które dotąd się pojawiły, wynosi {count} ({potion}).',
  betweenRows:
    'Pokazano tylko część pięter; na pozostałych wartości są zbliżone do tych w sąsiednich wierszach. ',
  healthStep: 'Z każdym piętrem zdrowie rośnie o {n} pkt.',
  pieces: '{n} szt.',
  enchantEffect: 'działanie zaklęcia ({name})',
  hitRow: 'Szanse trafienia',
  hitValue: 'piętro {depth}: potwór trafia cię z szansą {hitsYou}; ty trafiasz z szansą {youHit}',
  floors: 'Piętra',
  sameAsBase: 'Wartości niepodane tutaj są takie same jak u potwora {base}.',
  sameDrops: 'Łupy takie same jak u potwora {base}.',
  skeletonWeapon:
    'Z kilku losowań zostaje broń o najniższym poziomie ulepszenia; częściej trafia się taka, której wymagana siła jest bliska twojej. Przyjęto, że liczba mikstur, które dotąd się pojawiły, wynosi {count} ({potion}).',
  splitChance:
    'Szansa na przedmiot {potion} z roju, zależnie od liczby podziałów ({times}): {list}.',
} satisfies WikiTranslation<typeof en>;
