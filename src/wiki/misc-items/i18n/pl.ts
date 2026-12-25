import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Głód jest sprawdzany na początku gry, a potem w odstępach {interval} tur ({rogue}: {rogueInterval}); każde sprawdzenie dodaje {step}. Głód zaczyna się przy {hungry}, a wygłodzenie przy {starving}. Podczas wygłodzenia przy każdym sprawdzeniu z szansą {chance} tracisz {damage} pkt zdrowia.',
  eating: 'Czas jedzenia dowolnego pokarmu w turach: {eat}.',
  seeds: {
    title: 'Nasiona i ich rośliny',
    use: 'Rzuć nasiono albo zasadź je pod swoimi nogami (czas sadzenia w turach: {turns}), aby wyrosła z niego roślina. Nowa roślina nie działa od razu, nawet gdy stoi na niej istota lub ty: coś musi potem nadepnąć na to pole albo na nie spaść. Roślina działa raz, gdy dotknie jej istota chodząca po ziemi lub przedmiot, a potem więdnie. Lewitujące i latające istoty przelatują nad nią.',
    alchemy:
      '{pot}: wrzuć co najmniej trzy nasiona, aby otrzymać miksturę. Szansa na losową miksturę to jeden do liczby nasion (przy trzech: {random}); w przeciwnym razie rodzaj jest losowany proporcjonalnie do liczby wrzuconych nasion każdego rodzaju.',
    grass:
      'Jeśli nie masz na sobie przedmiotu {ring}, po podeptaniu pola „{grass}” z szansą {chance} wypada losowe nasiono. Ulepszony pierścień zwiększa tę szansę; przy zdegradowanym pierścieniu nie wypadają ani nasiona, ani rosa. W wyzwaniu „{noHerbalism}” nic nie wypada.',
    warden:
      '{warden}: nadepnięcie na roślinę daje efekt {barkskin} o sile równej jednej trzeciej maksymalnego zdrowia (zaokrąglonej w dół), a po więdnącej roślinie może zostać nasiono ({seed}) lub kropla rosy ({dew}). Podeptanie pola „{grass}” też daje efekt {barkskin} o tej samej sile.',
    common:
      'Nasiono sprzedasz za {price} złota. Losowe nasiono jest danego rodzaju z szansą {chance} (nigdy nie jest to {rotberry}), a na zwykłym piętrze znajdujesz dany rodzaj z szansą około {found}.',
    shop: 'Jeśli ogień, mróz lub gaz z rośliny dosięgnie postaci {shopkeeper}, ta postać odchodzi, a towary znikają.',
  },
  restores: 'Zaspokajany głód',
  points: '{points} pkt',
  warriorMage:
    'Zjedzenie dowolnego z wymienionych tu pokarmów daje też dodatkowy efekt. {warrior}: odzyskujesz {heal} pkt zdrowia. {mage}: każda twoja różdżka odzyskuje jeden ładunek.',
  perFloor:
    'Na każdym zwykłym piętrze pojawia się jedna porcja jedzenia i z szansą {chance} jest ona tego rodzaju. Podana wyżej szansa znalezienia jest policzona z wielu wygenerowanych gier, więc może się nieznacznie różnić. W wyzwaniu „{noFood}” to jedzenie zamienia się w złoto.',
  alchemy: '{pot}: z trzech takich nasion z szansą {chance} powstaje {potion}.',
  alchemyRotberry:
    '{pot}: z jednego takiego nasiona i dwóch innych z szansą {chance} powstaje {potion}. To przedmiot do zadania: jeśli uwarzysz z niego miksturę, nie ukończysz zadania.',
  startsWith: 'Każdy bohater zaczyna grę z jedną sztuką.',
  unsellable: 'Nie można sprzedać: {list}.',
  kept: 'Gdy {ankh} przywróci cię do życia, zostają: {list}.',
  poisonByDepth: 'Obrażenia od trucizny według piętra:',
  poisonByHealth: 'Obrażenia od trucizny według twojego maksymalnego zdrowia:',
  head: {
    effect: 'Co się dzieje',
    maxHealth: 'Maks. zdrowie',
    pile: 'Złoto na stercie',
    healed: 'Przywrócone zdrowie',
    drops: 'Krople w fiolce',
    healedShare: 'Leczenie (część maks. zdrowia)',
    class: 'Klasa',
    ways: 'Do wyboru jedno z',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Nic więcej',
    upTo: '{buff}, maks. {turns}',
    heal: 'Przywraca {percent} maksymalnego zdrowia',
    cure: 'Usuwa efekty: {list}',
    barkskin: '{buff} (siła: {percent} maks. zdrowia, słabnie co turę)',
  },
  rules: 'Zasady ogólne',
  found: {
    normal: 'zwykłe piętra',
    depth: 'piętro {list}',
    depths: 'piętra {list}',
    others: 'pozostałe piętra',
    about: '{where}: około {chance}',
    sure: '{where}: zawsze',
  },
  bagSlot: 'Sama torba zajmuje jedno miejsce w twoim plecaku.',
  slots: 'Miejsca',
  holds: 'Mieści: {list}.',
  byHealthPoison: 'tym dłużej, im wyższe maks. zdrowie',
  byHealthBarkskin: 'siła zależy od maks. zdrowia',
  byDepth: 'dłużej na głębszych piętrach',
  bombSurvivor: 'jeśli istota przeżyje wybuch',
  tomeFury: 'wybór specjalizacji berserk, gdy masz bardzo mało zdrowia',
  untilMoved: 'dopóki trwa bezruch',
  wardenAnyPlant: 'nadepnięcie strażniczki na dowolną roślinę',
  ChargrilledMeat: {
    '1': 'Powstaje, gdy przypieczesz przedmiot {meat}: mięso leżące w ogniu zawsze się piecze. Dopóki masz efekt {burning}, w każdej turze losowany jest jeden przedmiot z twojego plecaka (nie z wnętrza torby), a mięso piecze się tylko wtedy, gdy los padnie na nie.',
  },
  OverpricedRation: {
    '1': 'W wyzwaniu „{noFood}” sklep oferuje zamiast niej złoto.',
  },
  FrozenCarpaccio: {
    '1': 'Powstaje, gdy zamrozisz przedmiot {meat}: mięso leżące w mrozie zawsze zamarza. Gdy dostajesz efekt {frost}, losowany jest jeden przedmiot z twojego plecaka (nie z wnętrza torby), a mięso zamarza tylko wtedy, gdy los padnie na nie.',
  },
  MysteryMeat: {
    '1': 'Zjedzone na surowo może ci zaszkodzić. Po przypaleniu powstaje {grilled}, a po zamrożeniu {carpaccio}; żaden z tych pokarmów nie szkodzi.',
  },
  Firebloom: {
    Seed: {
      '1': 'Podpala swoje pole, przez co istota na nim dostaje efekt {burning} na czas maks. {burnTurns} tur. Ogień rozprzestrzenia się na to, co może się palić.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Zamraża swoje pole i te pola wokół, które nie zasłaniają widoku (maks. {cells} pól): istoty na nich dostają efekt {frost} na czas {frostTurns} tur lub do chwili otrzymania obrażeń. Gasi też ogień, a z przedmiotu {meat} leżącego na ziemi powstaje {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Istota, która na nią nadepnie, dostaje efekt {poisoned}. Od przedmiotu roślina tylko więdnie.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Gdy istota na nią nadepnie, uwalnia rozprzestrzeniającą się chmurę; każdy w jej wnętrzu dostaje efekt {vertigo} na czas {vertigoTurns} tur. Przedmiot nie uruchamia chmury.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Istota, która na nią nadepnie, dostaje efekt {herbal}: odzyskuje {healPercent} maks. zdrowia w odstępach {every} tur, aż się ruszy lub będzie mieć pełne zdrowie.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Istota, która na nią nadepnie, dostaje efekt {herbalArmor}, który trwa, dopóki ta istota się nie ruszy. U bohatera pochłania obrażenia od ataków, łącznie do {blockPercent} maks. zdrowia; nie zatrzymuje trucizny ani ognia, a potworom nic nie daje.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teleportuje istotę, która na nią nadepnie, w losowe miejsce na tym samym piętrze. Działa też na potwory.',
      '2': 'Teleportacja nie działa na ostatnim piętrze ani na tych piętrach: {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25}.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Przedmiot do zadania, które zleca {wandmaker}: za to nasiono dostajesz różdżkę. Gdy je podniesiesz, wszystkie potwory na piętrze ruszają w twoją stronę.',
      '2': 'Wyrośnięta roślina wypuszcza toksyczny gaz i znów upuszcza nasiono, a istota, która jej dotknęła, dostaje efekt {roots} na czas {rootsTurns} tur.',
    },
  },
  IronKey: {
    '1': 'Otwiera zamknięte na klucz drzwi na piętrze, na którym go znaleziono. Leży na tym samym piętrze co drzwi jednego z tych pomieszczeń: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue}, {armory}. Klucz z pomieszczenia {pit} jest w szczątkach i pozwala stamtąd wyjść.',
    '2': 'Drzwi areny bossa na piętrze z bossem ({floor10}) też są zamknięte; klucz do nich leży w skrzyni w pomieszczeniu przed areną.',
  },
  GoldenKey: {
    '1': 'Otwiera zamkniętą skrzynię lub kryształową skrzynię na tym samym piętrze. Pojawia się tylko wtedy, gdy w pomieszczeniu {vault} stoi zamknięta skrzynia lub kryształowe skrzynie; czasem nagroda leży po prostu na piedestale. Przy dwóch kryształowych skrzyniach klucz nadal jest tylko jeden, więc dostajesz zawartość jednej z nich.',
  },
  SkeletonKey: {
    '1': 'Upuszcza go boss; otwiera zamknięte zejście na piętrze z bossem.',
  },
  Keyring: {
    '1': 'Klucze trafiają na nie same.',
    '2': 'Gdy {ankh} przywróci cię do życia, tracisz kółko na klucze i wszystkie klucze na nim.',
  },
  ScrollHolder: {
    '1': 'Gdy płoniesz, zwoje w środku nie mogą się spalić.',
    '2': 'W wyzwaniu „{noScrolls}” sklep oferuje zamiast niej złoto.',
  },
  SeedPouch: {
    '1': 'Po zakupie trafiają do niej nasiona, które już masz przy sobie, a nowe wpadają do niej same.',
    '2': 'W wyzwaniu „{noHerbalism}” sklep oferuje zamiast niej złoto.',
  },
  WandHolster: {
    '1': 'Różdżki w środku nadal się ładują.',
  },
  CorpseDust: {
    '1': 'Chce go {wandmaker} i daje za niego jedną z dwóch różdżek. Leży w szczątkach szkieletu na piętrze.',
    '2': 'Ciąży na nim klątwa: gdy otworzysz szczątki, w których leży, pojawia się {wraith}. Jeśli nie ma na to wolnego miejsca, tracisz {curseDamage} obecnego zdrowia.',
  },
  PhantomFish: {
    '1': 'Chce jej {wandmaker} i daje za nią jedną z dwóch różdżek. Ryba ukrywa się w wodzie na piętrze.',
    '2': 'Możesz ją zamiast tego zjeść: dostajesz efekt {invisibility} na czas {invisibilityTurns} tur, ale ryba przepada.',
  },
  DriedRose: {
    '1': 'Chce jej {ghost} i daje za nią broń albo zbroję. Gdy przyjmiesz zadanie, róża wypada z jednego z zabitych na tym piętrze potworów ({rat}, {gnoll}, {crab}), najpóźniej po {maxKills} zabitych.',
  },
  RatSkull: {
    '1': 'Chce jej {ghost} i daje za nią broń albo zbroję. Gdy przyjmiesz zadanie, zabicie na tym piętrze potwora ({rat}, {gnoll} lub {crab}) sprawia, że pojawia się {fetidRat}, który upuszcza tę czaszkę.',
  },
  Pickaxe: {
    '1': '{blacksmith} pożycza go na czas swojego zadania, a potem odbiera. Kilofem wydobywasz ciemne złoto z żył w ścianach jaskiń; czas wydobycia w turach (razem z podniesieniem): {mineTurns}, koszt: {mineHunger} pkt głodu.',
    '2': 'Jako broń zadaje {damage} pkt obrażeń i wymaga {strength} pkt siły. W drugiej wersji zadania trzeba splamić kilof krwią, zabijając nim potwora: {bat}.',
  },
  DarkGold: {
    '1': 'Gdy {blacksmith} prosi o ciemne złoto, przynieś {wanted} szt. rudy oraz przedmiot {pickaxe}. Zabierane są wszystkie sztuki, także nadmiarowe. W zamian {blacksmith} raz przekuwa przedmioty: wybierasz dwa przedmioty tego samego rodzaju, ten o wyższym poziomie zostaje ulepszony, a drugi znika. Oba muszą być zidentyfikowane, bez klątwy i niezdegradowane.',
  },
  DwarfToken: {
    '1': 'Gdy przyjmiesz zadanie, które zleca {imp}, żetony wypadają ze wskazanych w nim potworów ({golem} lub {monk}). Liczba żetonów w zadaniu na potwora {golem}: {golems}; w zadaniu na potwora {monk}: {monks}.',
    '2': 'Nagrodą jest przeklęty pierścień +{rewardLow} lub +{rewardHigh}. Zabierany jest tylko jeden żeton; reszta zostaje u ciebie.',
  },
  Amulet: {
    '1': 'Leży tutaj: {lastFloor}. Po podniesieniu możesz zakończyć grę za pomocą samego przedmiotu albo wspiąć się z powrotem i wyjść schodami na pierwszym piętrze.',
  },
  Ankh: {
    '1': 'Gdy masz zaraz zginąć, najpierw wypijana jest pełna fiolka ({vial}); w innym razie gra pyta, czy użyć przedmiotu {ankh}. Wracasz z pełnym zdrowiem i głodem liczonym od zera. Zachowujesz założone wyposażenie, przedmioty do zadań i inne przedmioty specjalne (z wyjątkiem: {rotberry}). Cała reszta przepada: całe złoto, postęp do następnego poziomu oraz torby z całą zawartością, więc także klucze, które trzyma {keyring}. Klątwy na założonych przedmiotach znikają.',
    '2': 'Na zwykłym piętrze wracasz przy wejściu, a potwory są tworzone od nowa. Klucze utracone razem z przedmiotem {keyring} nie pojawiają się ponownie, więc drzwi i skrzynie na tym piętrze, które ich wymagały, pozostają zamknięte. Piętro z bossem powstaje całe od nowa i zaczynasz przy wejściu.',
  },
  ArmorKit: {
    '1': 'Upuszcza go {king}. Czas użycia w turach: {useTurns}. Nowa zbroja klasowa zachowuje wymaganą siłę, wartość pancerza i glif starej zbroi oraz pozwala używać zdolności twojej klasy.',
    '2': 'Wartość pancerza przechodzi w takim stanie, w jakim jest w tej chwili: jeśli użyjesz zestawu na zepsutej zbroi, zbroja klasowa na zawsze zachowa obniżoną wartość. Najpierw napraw zbroję.',
  },
  Bomb: {
    '1': 'Wybucha tam, gdzie spadnie, rani to, co jest na tym polu i polach wokół, także ciebie, i niszczy to, co może się palić. Ranne, lecz niezabite istoty dostają efekt {paralysis} na czas {paralysisTurns} tur. Zbroja zmniejsza obrażenia, a zablokowanie ich w całości chroni też przed efektem {paralysis}. Jeśli wybuch dosięgnie postaci {shopkeeper}, ta postać odchodzi, a towary znikają.',
    '2': 'Liczba sztuk w jednym znalezisku: {quantity}.',
    '3': 'Znajdziesz ją w pomieszczeniu {armory}, trafia się też wśród losowych przedmiotów na zwykłych piętrach (na ziemi lub w skrzyniach). Obrażenia poniżej dotyczą istoty bez pancerza.',
  },
  Dewdrop: {
    '1': 'Podnosisz ją, przechodząc po niej, i od razu działa: przywraca ci zdrowie. Jeśli masz pełne zdrowie, a przedmiot {vial} ma wolne miejsce, kropla trafia do fiolki.',
  },
  DewVial: {
    '1': 'W każdej grze pojawia się dokładnie jedna i leży na ziemi na jednym z pięter ({firstFloor} – {vialFloor}). Mieści maks. {size} kropli; czas picia w turach: {useTurns}. Picie opróżnia fiolkę, a im więcej w niej kropli, tym nieproporcjonalnie więcej przywraca zdrowia. Pełna zostaje wypita sama, gdy masz zaraz zginąć.',
    '2': 'Ilość przywracanego zdrowia jest zaokrąglana w górę.',
  },
  Gold: {
    '1': 'Po podniesieniu trafia do twojej sakiewki. Wydajesz je w sklepach.',
  },
  Honeypot: {
    '1': 'Rzuć go lub rozbij, aby wypuścić istotę {bee}, która walczy za ciebie z potworami. Przy każdym swoim działaniu traci jeden punkt zdrowia, więc nie żyje długo.',
    '2': 'W pomieszczeniu {garden} leży z szansą {inGarden}. Trafia się też wśród losowych przedmiotów na zwykłych piętrach (na ziemi lub w skrzyniach).',
  },
  LloydsBeacon: {
    '1': 'Najpierw ustaw ją, aby zapamiętać miejsce, w którym stoisz (czas ustawiania w turach: {useTurns}); później możesz tam wrócić, nawet z innego piętra. Powrót kasuje zapamiętane miejsce i latarnię można ustawić ponownie.',
    '2': 'Nie działa na piętrach z bossem ani gdy obok ciebie jest istota.',
  },
  TomeOfMastery: {
    '1': 'Przeczytanie księgi daje bohaterowi specjalizację; czas czytania w turach: {turns}. Nie można czytać podczas oślepienia. Druga księga pozwala zmienić specjalizację na tę drugą.',
    '2': 'Bohater, który ma już odznakę mistrzostwa swojej klasy, zaczyna grę z jedną księgą. {tengu} też ją upuszcza, chyba że masz tę odznakę i nie masz jeszcze wybranej specjalizacji.',
    '3': 'Jeśli wybierzesz specjalizację {berserker}, mając nie więcej niż {furyBelow} zdrowia, od razu wpadasz w furię.',
  },
  Torch: {
    '1': 'Zapalenie (czas w turach: {useTurns}) daje efekt {light} na czas {lightTurns} tur: zasięg wzroku wynosi co najmniej {viewDistance} pól. Przydaje się w Demonicznych Komnatach, gdzie im głębiej, tym mniej widać. Na każdym tamtejszym piętrze leży jedna, z wyjątkiem piętra ze sklepem i piętra z bossem.',
  },
  Weightstone: {
    '1': 'Użyj go na broni białej lub bumerangu (czas w turach: {useTurns}) i wybierz: celność większa o {accuracy} albo czas ataku krótszy o {delay}. Przywraca też trwałość broni, a nowy wybór zastępuje poprzedni.',
  },
  grassDew:
    'Jeśli nie masz na sobie przedmiotu {ring}, po podeptaniu pola „{grass}” z szansą {chance} wypada kropla rosy. Ulepszony pierścień zwiększa tę szansę; przy zdegradowanym nic nie wypada. W wyzwaniu „{noHerbalism}” też nic nie wypada.',
} satisfies WikiTranslation<typeof en>;
