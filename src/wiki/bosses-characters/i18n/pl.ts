import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Ta strona pokazuje, jak walczy każdy boss, jakie ma liczby i co zostawia.',
  generalRules: 'Zasady ogólne',
  resistNote:
    'Częściowa odporność: obrażenia z tego źródła są losowe, od zera do pełnej wartości. Całkowita odporność: źródło w ogóle nie działa.',
  bossHitNote:
    'Szanse trafienia na tej stronie dotyczą wojownika na poziomie równym numerowi piętra, bez wyposażenia.',
  wipeNote: 'Zwój zagłady nie zabija pięciu bossów ani dwóch pięści.',
  resists: 'Częściowa odporność',
  immune: 'Całkowita odporność',
  toxicGas: 'toksyczny gaz',
  sleep: 'magiczny sen',
  special: 'Zachowanie',
  quest: 'Zadanie',
  reward: 'Nagroda',
  oneOf: 'Jedno z',
  army: 'Nieumarłe krasnoludy',
  fistsAlive: 'Żywe pięści',
  damageTaken: 'Otrzymywane obrażenia',
  lifeDamage: 'Piętro rozbicia dzbana',
  onHit: 'gdy jego atak trafi',
  rockCondition: 'przy każdym jego ruchu, jeśli stoisz obok',
  tomeCondition:
    'Nie wypada, jeśli ta klasa ma już odznakę mistrzostwa, a specjalizacja nie jest jeszcze wybrana: wtedy zaczynasz grę z tą księgą.',
  thornsCondition: 'zawsze +{level}',
  ghostWeaponCondition: 'jeśli wybierzesz broń',
  ghostArmorCondition: 'jeśli wybierzesz zbroję',
  wandCondition: 'jedna z dwóch oferowanych różdżek; bierzesz jedną',
  pickaxeCondition: 'pożyczony na czas zadania, potem go oddajesz',
  gooArena: 'Gdy się ruszy, schody w górę zalewa woda aż do jego śmierci.',
  gooWater: 'Stojąc w wodzie, odzyskuje {healing} pkt zdrowia co turę.',
  gooOoze: 'Każde trafienie z szansą {chance} nakłada na ciebie efekt {effect}.',
  gooPump: 'Gdy może zaatakować, z szansą {chance} zamiast tego wzdyma się na czas {turns} tur.',
  gooBlow:
    'Wzmocniony atak zadaje {damage} pkt obrażeń. Z sąsiedniego pola trafia z szansą {adjacent}; z miejsca o jedno pole dalej doskakuje i trafia z szansą {leap}.',
  gooCancel: 'Jeśli wyjdziesz poza jego zasięg, wzmocniony atak przepada.',
  tenguArena:
    'Pojawia się, gdy wejdziesz do jego komnaty; drzwi pozostają zamknięte na klucz aż do jego śmierci.',
  tenguRange: 'Rzuca z dowolnej odległości, jeśli nic nie stoi na linii.',
  tenguJump:
    'Gdy widzi cel, ale nie może go zaatakować, teleportuje się zamiast iść. Od swojego ataku nr {n}, jeśli stoisz obok, zamiast atakować teleportuje się gdzie indziej i zaczyna liczyć od nowa.',
  tenguTraps:
    'Każda teleportacja może zmienić kilka nieaktywnych pułapek w widoczne strzałkowe pułapki z trucizną. Pierścień pól przy ścianach nigdy się nie zmienia.',
  dmArena:
    'Pojawia się, gdy opuścisz pierwsze pomieszczenie, a droga powrotna jest zamknięta aż do jego śmierci.',
  dmGas: 'Wydziela toksyczny gaz tam, gdzie stoi, i ma na niego całkowitą odporność.',
  dmRocks:
    'Każdy jego krok strąca skały na jedno z pól wokół niego. Dane pole obrywa z szansą {chance}; kto na nim stoi, dostaje paraliż na czas {turns} tur.',
  dmStay: 'Dopóki stoi obok ciebie, nie chodzi.',
  dmRepair:
    'Gdy nadepnie na nieaktywną pułapkę, naprawia się o losową wartość, mniejszą niż brakujące mu zdrowie.',
  kingArena:
    'Pojawia się, gdy opuścisz pierwszą komnatę; drzwi pozostają zamknięte na klucz aż do jego śmierci.',
  kingSummon:
    'Dopóki ma mniej nieumarłych krasnoludów, niż może mieć, idzie do piedestału i przyzywa ich zamiast atakować. Korzysta z dwóch piedestałów na zmianę.',
  kingBlock:
    'Nie może przyzywać, gdy na wybranym piedestale stoi ktoś inny. Jeśli jednak zaatakuje przeciwnika, który tam stoi, przechodzi do drugiego piedestału i może tam przyzywać, jeśli jest on wolny.',
  kingArmy: 'Im mniej ma zdrowia, tym więcej nieumarłych krasnoludów utrzymuje:',
  kingAfter: 'Jego słudzy zostają po jego śmierci.',
  undeadStun:
    'Każde trafienie z szansą {chance} nakłada na ciebie paraliż. Czas trwania w turach: {turns}.',
  yogArena:
    'Pojawia się razem z dwiema pięściami, gdy zejdziesz ze schodów; schody w górę znikają aż do jego śmierci.',
  yogStill:
    'Nie porusza się i nie atakuje. Gdy otrzymuje obrażenia, pięści do niego idą. Jego śmierć zabija też pięści.',
  yogShare: 'Pięści go chronią:',
  yogReload:
    'Błąd zachowany z oryginału: po wczytaniu gry liczba pięści nie jest zerowana. Jeśli w trakcie walki wyjdziesz do menu głównego i wczytasz grę bez jej ponownego uruchamiania, Yog-Dzewa otrzymuje {reloaded} obrażeń; po śmierci obu pięści nadal otrzymuje {after}, aż do ponownego uruchomienia gry.',
  yogAssassin:
    'Działają na niego dodatkowe obrażenia z ataku z zaskoczenia, które zadaje {assassin} (więcej na stronie {page}).',
  yogLarva:
    'Po każdym trafieniu go atakiem wręcz lub bronią miotaną obok niego pojawia się {larva}, jeśli jest miejsce.',
  fistWater: 'Stojąc w wodzie, odzyskuje {healing} pkt zdrowia co turę, nawet ponad maksimum.',
  fistFire: 'Utrzymuje ogień na polach wokół siebie.',
  fistRanged:
    'Atakuje też z dystansu, jeśli nic nie stoi na linii, z szansą trafienia {chance}. Trwa to dwa razy dłużej.',
  larvaBorn: 'Rodzi się z potwora {yog}, gdy trafi go atak wręcz lub broń miotana.',
  noArmorReduce: 'Zbroja nie zmniejsza obrażeń od ataku z dystansu.',
  floorsOnce: 'Maks. raz w grze, na jednym z tych pięter (każde z szansą {chance}): ',
  ghostKinds:
    'Jedna z trzech próśb, każda z szansą {chance}. Liczą się tylko zabicia na piętrze, na którym jest duch.',
  ghostRose:
    '{item}: zabijaj szczury, gnolle lub kraby, aż któryś zostawi ten przedmiot. Przy pierwszym zabiciu szansa wynosi {chance}, a potrzebna liczba zabić to maks. {max}.',
  ghostRat:
    '{item}: gdy przyjmiesz zadanie, przy następnym takim zabiciu pojawia się {rat} z tym przedmiotem.',
  ghostCurse:
    'Albo duch prosi o uwolnienie: gdy się zgodzisz, zmienia się w potwora {curse}. Pokonaj go, a potem porozmawiaj z duchem.',
  ghostReward:
    'Wybierz broń albo zbroję. Jedna i druga są ustalone w chwili pojawienia się ducha i dostajesz je zidentyfikowane.',
  ghostEnchant: 'Broń jest zaklęta z szansą około {weapon}, a zbroja ma glif z szansą {armor}.',
  ghostNoArmor: 'Przy wyzwaniu „{challenge}” oferowaną zbroją jest zdegradowana płócienna zbroja.',
  ghostLevels: 'Poziom ulepszenia, te same szanse dla broni i zbroi:',
  ghostOdds:
    'To, który przedmiot dostajesz, zależy od liczby mikstur ({potion}), które gra dotąd wygenerowała: im ich więcej, tym większa szansa na wyposażenie wymagające więcej siły. Udziały z {runs} wygenerowanych gier:',
  wmKinds: 'Jedna z trzech próśb. Najpierw każda jest losowana z szansą {chance}:',
  wmBerry: '{item}: roślina rośnie gdzieś na tym piętrze.',
  wmDust: '{item}: w szczątkach na tym piętrze.',
  wmFish:
    '{item}: do znalezienia w wodzie. Jeśli na piętrze jest więcej niż {limit} pól wody, tę prośbę zastępuje jedna z dwóch pozostałych.',
  wmShares: 'W całych grach prośby rozłożyły się tak:',
  wmReward:
    'Przynieś przedmiot i wybierz jedną z dwóch różdżek: bojową albo użytkową. Przed wyborem nie widzisz, które to różdżki. Różdżka jest zidentyfikowana.',
  wandLevels: 'Poziom ulepszenia różdżki:',
  wmBattle: 'Różdżka bojowa, jedna z tych',
  wmOther: 'Różdżka użytkowa, jedna z tych',
  bsKinds:
    'Jedno z dwóch zadań, każde z szansą {chance}. Kowal pożycza ci przedmiot {pickaxe}, a potem go zabiera.',
  bsGold:
    'Do przyniesienia: {item} ×{n}. Surowiec wydobywasz kilofem z żył na piętrach jaskiń. Kowal zabiera wszystko, co masz.',
  bsMine:
    'Czas wydobycia z jednej żyły (razem z podniesieniem) w turach: {turns}. Głód rośnie o {hunger}, chyba że trwa już wygłodzenie (więcej na stronie {page}).',
  bsBlood: 'Albo splam kilof krwią: załóż go i zadaj ostatni cios potworowi {bat}.',
  bsReward:
    'Po wykonaniu zadania, jeden raz: przekucie dwóch przedmiotów tego samego rodzaju, czas w turach: {turns}. Przedmiot o wyższym poziomie ulepszenia (przy równych pierwszy) zyskuje jeden poziom, a drugi zostaje zniszczony. Oba muszą być zidentyfikowane, bez klątwy, niezdegradowane i możliwe do ulepszenia.',
  impKinds:
    'Jedno z dwóch zadań, każde z szansą {chance}. Żetony wypadają dopiero, gdy przyjmiesz zadanie.',
  impGolems: 'Na golemy: do przyniesienia {item} ×{n}. Każdy golem zostawia jeden żeton.',
  impMonks: 'Na mnichów: do przyniesienia {item} ×{n}. Każdy mnich zostawia jeden żeton.',
  impTake: {
    one: 'Diablik bierze tylko {n} żeton. Reszta zostaje w plecaku i można ją sprzedać po {price} złota za sztukę.',
    few: 'Diablik bierze tylko {n} żetony. Reszta zostaje w plecaku i można ją sprzedać po {price} złota za sztukę.',
    many: 'Diablik bierze tylko {n} żetonów. Reszta zostaje w plecaku i można ją sprzedać po {price} złota za sztukę.',
    other:
      'Diablik bierze tylko {n} żetonu. Reszta zostaje w plecaku i można ją sprzedać po {price} złota za sztukę.',
  },
  impReward: 'Przeklęty pierścień, zidentyfikowany. Jeden z tych, każdy z szansą {chance}:',
  ringLevels: 'Poziom ulepszenia pierścienia:',
  impShop: 'Towary z tego sklepu wymienia {shop}.',
  shopLink: 'strona piętra',
  shopFloors:
    'Co jest na sprzedaż i ile kosztuje, podaje strona każdego piętra. Sklepy są na piętrach: ',
  shopBuy:
    'Niektóre ceny zależą od tego, czy znasz już daną miksturę lub dany zwój. Gdy nosisz {ring}, ceny w sklepach spadają o połowę.',
  shopChallenge:
    'Przy niektórych włączonych wyzwaniach te towary zamieniają się na półce w stertę złota. Jej cena to {price} złota, więc możesz ją po prostu wziąć:',
  shopSell:
    'Sprzedajesz u dowolnego kupca. Cena, którą dostajesz, nie zależy od piętra. Rzeczy bez wartości nie da się sprzedać.',
  shopFlee:
    'Gdy zaatakujesz kupca lub nałożysz na niego jakikolwiek efekt, kupiec odchodzi i wszystkie towary na sprzedaż znikają.',
  shopWipe: '{scroll} usuwa kupca, a towary można brać za darmo.',
  ratWhere:
    'Śpi w ukrytym pomieszczeniu na piętrze {floor}, obok pomieszczenia z zejściem. Jest tam w {chance} z {runs} wygenerowanych gier.',
  ratTalk: 'Rozmowa go budzi. Nie da się go zranić.',
  ratChests:
    'W pomieszczeniu stoją skrzynie: w każdej jest z szansą {gold} złoto (od {min} do {max}), z szansą {weapon} broń, z szansą {armor} zbroja. Jedna ze skrzyń to potwór {mimic}.',
  beeFrom: 'Wylatuje z rozbitego przedmiotu {pot}.',
  beeAct:
    'Atakuje potwory, które sama widzi (zasięg wzroku w polach: {view}, bez względu na to, co widzisz ty), a te, które trafi, zwracają się przeciw niej. Przy każdej swojej akcji traci {n} pkt zdrowia.',
  swap: 'Jeśli wejdziesz na tę istotę, zamieniacie się miejscami.',
  beeStats:
    'Jej siła zależy od piętra, na którym rozbito dzban: każde piętro głębiej dodaje {step} pkt zdrowia, a obrażenia rosną wraz ze zdrowiem.',
  mirrorFrom: 'Źródła: {scroll} (maks. {n}, jeśli jest miejsce) lub {glyph}.',
  mirrorCopy:
    'Celność i obrażenia kopiuje od ciebie w chwili pojawienia się; każdy atak zadaje te same obrażenia.',
  mirrorFrail:
    'Ma {health} pkt zdrowia, każdy atak w nie trafia, a po jednym własnym trafieniu znika.',
  bsRoom:
    'Potrzebuje dość dużego zwykłego pomieszczenia; jeśli na piętrze takiego nie ma, może jeszcze pojawić się na którymś z dalszych pięter z tej listy.',
  beeImmune: 'Całkowita odporność na: {poison}.',
  mirrorImmune: 'Całkowita odporność na toksyczny gaz i efekt {burning}.',
  charactersWipe: '{scroll} usuwa wszystkie te postacie, które są na twoim piętrze.',
} satisfies WikiTranslation<typeof en>;
