import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Możliwe wyglądy',
  scrollLooks: 'Możliwe runy',
  drinking: 'Po wypiciu',
  throwing: 'Po rzuceniu',
  reading: 'Po przeczytaniu',
  where: 'Skąd wziąć',
  potionShare: 'Udział wśród losowych mikstur',
  scrollShare: 'Udział wśród losowych zwojów',
  notRandom: 'nie pojawia się losowo',
  notSold: 'nie ma w sprzedaży',
  startKnown: 'Identyfikacja od początku gry, gdy twoja klasa to: {classes}',
  region: 'Piętra',
  count: 'Liczba',
  average: 'Średnia',
  quota: 'Liczba przydzielona każdemu regionowi w ciągu całej gry:',
  lost: 'Na piętrze {depth} nigdy nie pojawia się to, co jest mu przydzielone, więc ta część przepada.',
  inShop: {
    one: 'Każdy sklep sprzedaje co najmniej {n} sztukę.',
    few: 'Każdy sklep sprzedaje co najmniej {n} sztuki.',
    many: 'Każdy sklep sprzedaje co najmniej {n} sztuk.',
    other: 'Każdy sklep sprzedaje co najmniej {n} sztuki.',
  },
  inRoom: 'Na piętrze z takim pomieszczeniem leży też jedna taka mikstura: {room}',
  brew: {
    one: '{pot}: {n} takie nasiono daje tę miksturę z szansą {chance}: {seed}',
    few: '{pot}: {n} takie nasiona dają tę miksturę z szansą {chance}: {seed}',
    many: '{pot}: {n} takich nasion daje tę miksturę z szansą {chance}: {seed}',
    other: '{pot}: {n} takiego nasiona daje tę miksturę z szansą {chance}: {seed}',
  },
  brewOne:
    '{pot}: jedno takie nasiono i inne nasiona w liczbie {others} dają tę miksturę z szansą {chance}: {seed}',
  fromWell: 'Otrzymasz to, wrzucając inny przedmiot tutaj: {well}. Trzeba wrzucić: {from}',
  fromAltar:
    'Nagroda za złożenie w ofierze wystarczającej liczby istot w tym pomieszczeniu: {room}',
  noHealing: 'Przy wyzwaniu „{challenge}” zastępuje ją złoto.',
  potionRandom:
    'To, która mikstura ma który kolor, jest losowane w każdej grze od nowa. Dopóki nie znasz mikstury, jej nazwa pochodzi od koloru.',
  potionUnknownPrice: 'Każda niezidentyfikowana mikstura jest warta tyle samo:',
  potionThrowRule:
    'Rzucona mikstura rozbija się tam, gdzie spadnie. Nie rozbija się w studni ani w przepaści. Rzucenie jej pod własne nogi działa tak samo jak wypicie.',
  potionAsk:
    'Przy znanych miksturach gra prosi o potwierdzenie. Przed wypiciem: {harmful}. Przed rzuceniem: {helpful}.',
  potionWell:
    '{well}: wrzucona tam mikstura wychodzi jako inna. Wyjątek: {strength} oraz {might} zawsze dają to samo: {might}.',
  healDrink: 'Przywraca pełne zdrowie i usuwa: {effects}',
  expDrink: {
    one: 'Zdobywasz {n} poziom.',
    few: 'Zdobywasz {n} poziomy.',
    many: 'Zdobywasz {n} poziomów.',
    other: 'Zdobywasz {n} poziomu.',
  },
  strengthDrink: 'Siła +{n} na stałe.',
  mightDrink: 'Siła +{str} i maksymalne zdrowie +{hp} na stałe.',
  buffDrink: 'Dostajesz efekt {effect} na czas {turns} tur.',
  invisibilityEnds:
    'Gdy w zasięgu wzroku jest wróg, efekt kończą: atak wręcz, użycie różdżki, przeczytanie zwoju i heroiczny skok w zbroi wojownika. Broń miotana go nie kończy.',
  noEffectThrown:
    'Rzucone gdziekolwiek poza pole, na którym stoisz, te mikstury tylko się rozbijają, na nikogo nie działają i pozostają niezidentyfikowane: {list}',
  breaksInSight: 'Te mikstury zostają zidentyfikowane, gdy zobaczysz, jak się rozbijają: {list}',
  asDrunk: 'Wypicie jednej z tych mikstur rozbija ją u twoich stóp: {list}',
  gasSpread:
    'Uwalnia chmurę, która się rozprzestrzenia. Na otwartej przestrzeni obejmuje do {tiles} pól i znika po upływie około {turns} tur; ściany zmieniają jedno i drugie.',
  toxicHurts:
    'Istoty w chmurze, także ty, otrzymują w każdej turze obrażenia, chyba że mają całkowitą odporność. Obrażenia rosną wraz z maksymalnym zdrowiem i numerem piętra:',
  maxHealth: 'Maks. zdrowie {n}',
  paralyses:
    'Istoty w chmurze, także ty, dostają efekt {effect}, chyba że mają całkowitą odporność. Po wyjściu z chmury trwa on jeszcze przez czas {turns} tur. Obrażenia mogą go przerwać wcześniej.',
  gasesCancel:
    '{toxic} i {paralytic}: gdzie ich chmury się spotykają, gaz z pierwszej usuwa rzadszy gaz z drugiej, a sam nie rzednie.',
  flameBreaks:
    'Podpala pole; jeśli nie ma tam nic do spalenia, ogień trwa przez czas {turns} tur. Ogień przenosi się na łatwopalne rzeczy obok, np. trawę i drzwi.',
  burningDoes:
    'Istota w ogniu dostaje efekt {effect}, chyba że ma całkowitą odporność: {damage} pkt obrażeń na turę, maksymalnie do {turns} tur. Woda gasi ogień, chyba że latasz. Gdy płoniesz, zwoje leżące luzem w plecaku mogą spłonąć.',
  frostBreaks:
    'Zamraża pola w promieniu {reach} kroków, ale nie przez ściany, i gasi na nich ogień.',
  frozenDoes:
    'Istoty w tym obszarze, także ty, dostają efekt {effect} na czas {turns} tur, chyba że mają całkowitą odporność, i nie mogą działać. Każde obrażenia go kończą. Efekt ten gasi też płonące istoty.',
  purityClears:
    'Usuwa gazy z tych mikstur w promieniu {reach} kroków: {toxic}, {paralytic}. Zostaje zidentyfikowana tylko wtedy, gdy było co usunąć albo jesteś w tym promieniu.',
  scrollRandom:
    'To, która runa oznacza który zwój, jest losowane w każdej grze od nowa. {wipe} zawsze wygląda tak samo.',
  scrollUnknownPrice: 'Każdy niezidentyfikowany zwój jest wart tyle samo:',
  scrollRule:
    'Czytanie zajmuje turę i identyfikuje zwój ({mirror}: tylko wtedy, gdy pojawi się co najmniej jedna istota: {image}). Przy oślepieniu nie możesz czytać.',
  scrollBurns:
    'Zwoje leżące luzem na ziemi płoną w ogniu; wyjątek: {wipe}. Gdy płoniesz, zwoje w pojemniku ({holder}) są bezpieczne.',
  scrollChallenge:
    'Przy wyzwaniu „{challenge}” zwoje zastępuje złoto; wyjątek: {upgrade} i {wipe}.',
  identifyRead: 'Wybierz jeden przedmiot, aby go zidentyfikować.',
  mappingRead: 'Odsłania całe piętro razem z ukrytymi drzwiami i pułapkami.',
  rechargeRead: 'Napełnia ładunki wszystkich różdżek, które masz przy sobie.',
  uncurseRead:
    'Zdejmuje klątwę z tego, co masz na sobie, i z tego, co leży bezpośrednio w plecaku (nie w torbach w nim), oraz kończy efekt {effect}.',
  teleportRead: 'Przenosi cię w losowe miejsce na tym piętrze.',
  teleportFails: 'Na tych piętrach nie przenosisz się, a zwój i tak przepada: {floors}',
  challengeRead:
    'Potwory na piętrze dowiadują się, gdzie jesteś, i idą w tę stronę, a {mimic} przestaje udawać skrzynię. Potwory w zasięgu wzroku dostają też efekt {effect} na tyle tur, ile kroków je od ciebie dzieli.',
  terrorRead:
    'Potwory w zasięgu wzroku dostają efekt {effect} i uciekają przed tobą przez czas {turns} tur. Obrażenia otrzymane po pierwszej turze przerywają efekt.',
  lullabyRead: 'Potwory w zasięgu wzroku zasypiają i śpią, aż coś je obudzi.',
  psionicRead:
    'Potwory w zasięgu wzroku otrzymują obrażenia i efekt {effect} na czas {target} tur. Ty też dostajesz ten efekt, na czas {hero} tur.',
  psionicDamage: 'Obrażenia zależą od maksymalnego zdrowia potwora:',
  mirrorRead:
    'Tworzy na wolnych polach obok ciebie do {images} twoich sobowtórów ({image}). Wysuwają się z ciebie jeden po drugim i walczą z potworami, które same widzą.',
  mirrorImage:
    'Każdy sobowtór ma {health} pkt zdrowia i znika po jednym własnym trafieniu. Zachowuje twoją celność i jedną wartość obrażeń, wylosowaną w chwili pojawienia się. Nie szkodzą mu toksyczny gaz ({toxic}) ani efekt {burning}.',
  upgradeRead: {
    one: 'Wybierz przedmiot: zyskuje {n} poziom i traci klątwę. Zepsuty przedmiot zostaje tylko naprawiony, bez nowego poziomu.',
    few: 'Wybierz przedmiot: zyskuje {n} poziomy i traci klątwę. Zepsuty przedmiot zostaje tylko naprawiony, bez nowych poziomów.',
    many: 'Wybierz przedmiot: zyskuje {n} poziomów i traci klątwę. Zepsuty przedmiot zostaje tylko naprawiony, bez nowych poziomów.',
    other:
      'Wybierz przedmiot: zyskuje {n} poziomu i traci klątwę. Zepsuty przedmiot zostaje tylko naprawiony, bez nowych poziomów.',
  },
  enchantRead:
    'Wybierz broń lub zbroję: zwój nakłada na nią losowe zaklęcie lub glif, zdejmuje z niej każdą klątwę i ją naprawia.',
  wipeRead:
    'Zabija istoty na piętrze z wyjątkiem bossów. Giną też zleceniodawcy i kupcy. Doświadczenie i łupy są przyznawane według zwykłych zasad.',
  wipeShop:
    'Towary na sprzedaż stają się darmowe, a każda skrzynia, którą udaje potwór ({mimic}), staje się zwykłą stertą.',
  wipeBurns:
    'Gdy leży luzem w plecaku, a ty płoniesz: jeśli ogień trafi na ten zwój, spala go z szansą {chance}.',
  wipeBag: 'Jak inne zwoje mieści się w pojemniku ({holder}), gdzie twój ogień go nie dosięgnie.',
  shopkeeper:
    'Jeśli przeczytasz jeden z tych zwojów, gdy w zasięgu wzroku jest {shopkeeper}, kupiec odchodzi, a towary znikają: {list}',
  unaffected: 'Nie działa na: {list}',
  resisted: 'Częściowa odporność (obrażenia mogą być mniejsze): {list}',
  whenDrunk: 'po wypiciu',
  inFrost: 'w zamrażanym obszarze',
  rageCondition: 'potwory w zasięgu wzroku; liczba tur równa odległości w krokach',
  onEnemies: 'potwory w zasięgu wzroku',
  onYou: 'czytający',
  shopOnFloors: 'Cena w sklepie na piętrach {floors}',
  immunityBlocks:
    'Dopóki trwa odporność, toksyczny gaz ({gas}) ci nie szkodzi i nie dostajesz efektów: {list}',
  images: 'Na twoje sobowtóry w zasięgu wzroku ({image}) też działają: {list}',
  deaf: 'Te potwory nie przychodzą: {list}',
  wipeSkeleton: '{skeleton} i tak wybucha w chwili śmierci i może cię zranić.',
  noneChance: 'Ani jednej',
  shopRandomPotions: {
    one: 'Każdy sklep sprzedaje też {n} losową miksturę.',
    few: 'Każdy sklep sprzedaje też {n} losowe mikstury.',
    many: 'Każdy sklep sprzedaje też {n} losowych mikstur.',
    other: 'Każdy sklep sprzedaje też {n} losowej mikstury.',
  },
  shopRandomScrolls: 'Każdy sklep sprzedaje też losowe zwoje: {n}',
  laboratory:
    'Liczba mikstur leżących w pomieszczeniu {room}: {n}. Niektóre mogą być tymi przydzielonymi temu piętru.',
  library:
    'Liczba zwojów leżących w pomieszczeniu {room}: {n}. Niektóre mogą być tymi przydzielonymi temu piętru.',
  brewQuest:
    '{seed} to rzecz, o którą prosi {wandmaker} w jednym ze swoich zadań: jeśli zużyjesz ją do warzenia, nie ukończysz tego zadania.',
  brewMore: {
    one: '{pot}: jeśli wrzucisz tu naraz stos większy niż {n} nasiono, wszystkie nasiona zużyją się na jedną miksturę. Szansa na losową miksturę jest równa odwrotności liczby nasion, więc im więcej nasion, tym większa szansa na miksturę pasującą do nasion.',
    few: '{pot}: jeśli wrzucisz tu naraz stos większy niż {n} nasiona, wszystkie nasiona zużyją się na jedną miksturę. Szansa na losową miksturę jest równa odwrotności liczby nasion, więc im więcej nasion, tym większa szansa na miksturę pasującą do nasion.',
    many: '{pot}: jeśli wrzucisz tu naraz stos większy niż {n} nasion, wszystkie nasiona zużyją się na jedną miksturę. Szansa na losową miksturę jest równa odwrotności liczby nasion, więc im więcej nasion, tym większa szansa na miksturę pasującą do nasion.',
    other:
      '{pot}: jeśli wrzucisz tu naraz stos większy niż {n} nasiona, wszystkie nasiona zużyją się na jedną miksturę. Szansa na losową miksturę jest równa odwrotności liczby nasion, więc im więcej nasion, tym większa szansa na miksturę pasującą do nasion.',
  },
  foundNone: 'Na piętrze {depth} nie ma ani jednej sztuki.',
  frozenElemental: '{elemental}: w chwili zamrożenia otrzymuje też {damage} pkt obrażeń.',
  pickRule:
    'Te zwoje każą wybrać przedmiot: {list}. Jeśli przy niezidentyfikowanym zwoju zrezygnujesz z wyboru i potwierdzisz, zwój przepada, a tura mija. Znany zwój wraca do plecaka i tura nie mija.',
  mindVisionRule:
    'Dopóki masz efekt {effect}, wszystkie potwory na piętrze, a także {shopkeeper}, liczą się jako będące w zasięgu wzroku dla tych zwojów: {list}',
  rageMeans:
    'Efekt {effect} nie odbiera potworom wzroku: działa tylko tak, że poruszając się, nie omijają już pułapek i innych niebezpiecznych pól.',
  labFloors: 'Piętra, na których często jest pomieszczenie {room}: {floors}.',
  foundSplit:
    'około {lab} na zwykłych piętrach, na których często jest laboratorium, około {other} na pozostałych zwykłych piętrach',
  foundEven: 'zwykłe piętra: około {chance}',
  quotaFloorTitle: 'Szansa, że na piętrze trafi się jedna z przydzielonych sztuk:',
  upgradeMayStrip: 'Ulepszenie przedmiotu z zaklęciem lub glifem może je usunąć. Szanse: {page}',
  potionRulesTitle: 'Zasady dla wszystkich mikstur',
  scrollRulesTitle: 'Zasady dla wszystkich zwojów',
  potionRiskTitle: 'Picie niezidentyfikowanej mikstury',
  scrollRiskTitle: 'Czytanie niezidentyfikowanego zwoju',
  riskWhat: 'Co się dzieje',
  riskShare: 'Udział',
  potionRiskNote:
    'Udziały liczone są wśród losowo tworzonych mikstur; przydzielone, takie jak {strength}, się nie liczą. Znany już rodzaj nie może być tym nieznanym, więc udziały się zmieniają.',
  scrollRiskNote:
    'Udziały liczone są wśród losowo tworzonych zwojów; przydzielone, takie jak {upgrade}, się nie liczą. Wiersze się nakładają. Znany już rodzaj nie może być tym nieznanym, więc udziały się zmieniają.',
  riskToxic: 'Toksyczny gaz u twoich stóp: {potion}',
  riskParalytic: 'Paraliżujący gaz u twoich stóp: {potion}',
  riskFlame: 'Stajesz w ogniu: {potion}',
  riskFrost: 'Dostajesz efekt zamrożenia: {potion}',
  riskSafe: 'Nic szkodliwego',
  riskChallenge: 'Potwory z piętra idą po ciebie: {scroll}',
  riskBlind: 'Dostajesz oślepienie (potwory w zasięgu wzroku otrzymują obrażenia): {scroll}',
  riskTeleport: 'Przenosisz się w inne miejsce piętra: {scroll}',
  riskPick: 'Trzeba wybrać przedmiot; rezygnacja i potwierdzenie marnują zwój: {scroll}',
  riskShop: 'Kupiec w zasięgu wzroku odchodzi, a towary znikają: {scroll}',
  inGas: 'w chmurze gazu',
  inFire: 'w ogniu, który wznieca',
  ordinaryFloors:
    'Zwykłe piętro to takie, które nie jest ani piętrem z bossem, ani piętrem ze sklepem.',
  potionShopkeeper:
    'Jeśli jedna z tych mikstur rozbije się tam, gdzie stoi {shopkeeper}, kupiec odchodzi, a towary znikają: {list}',
} satisfies WikiTranslation<typeof en>;
