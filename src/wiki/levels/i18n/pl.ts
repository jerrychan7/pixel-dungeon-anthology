import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Dane o pomieszczeniach i całej grze pochodzą z {runs} wygenerowanych gier; szansa na piętrze to szansa na co najmniej jedną sztukę. Liczone są przedmioty w pomieszczeniach, na ziemi i w sklepach, bez łupów z potworów, znalezisk w wysokiej trawie i broni trzymanej przez ożywioną rzeźbę.',
  region: {
    '5': 'Kanały',
    '10': 'Więzienie',
    '15': 'Jaskinie',
    '20': 'Krasnoludzka Metropolia',
    '26': 'Demoniczne Komnaty',
  },
  bossFloor: 'Piętro z bossem: {boss}',
  shopFloor: 'Na tym piętrze jest sklep.',
  lastFloor: 'Ostatnie piętro. Bez potworów.',
  monsters: 'Potwory',
  startCount: 'Liczba potworów',
  variant:
    'Gdy w miejsce zabitego pojawia się nowy potwór, z szansą {chance} jest to rzadka odmiana.',
  always: 'Zawsze na tym piętrze:',
  maybe: 'Przydział według zasad generowania. Losowe łupy z potworów i sklepy nie są wliczone.',
  food: 'Na tym piętrze powstaje racja żywnościowa albo pasztecik (w wyzwaniu „Na diecie” zamiast tego złoto).',
  people: 'Postacie:',
  feeling: {
    CHASM: 'Piętro z przepaściami',
    WATER: 'Zalane piętro',
    GRASS: 'Zarośnięte piętro',
  },
  feelings:
    'Poza pierwszym piętrem i piętrami z bossem piętro ma {chance} szans na każdy z poniższych układów (tuż przed bossem nigdy nie ma przepaści; na piętrze {depth} działają tylko przepaści):',
  view: 'Zasięg wzroku',
  viewCells: { one: '{n} pole', few: '{n} pola', many: '{n} pól', other: '{n} pola' },
  sale: 'Na sprzedaż',
  item: 'Przedmiot',
  saleRandom:
    'Do tego losowe mikstury ×{potions} i losowe zwoje ×{scrolls}. Przed identyfikacją: mikstura {potion}, zwój {scroll}. Po identyfikacji cena zależy od rodzaju: mikstury {potionKnown}, zwoje {scrollKnown}.',
  traps: 'Pułapki i teren',
  trapsIntro:
    'Większość pułapek jest z początku ukryta. Pułapka działa tylko raz. Latające istoty nie uruchamiają pułapek, a potwory nie uruchamiają ukrytych. Przedmiot rzucony na pułapkę ją uruchamia.',
  trap: {
    ToxicTrap:
      'Uwalnia toksyczny gaz, który się rozchodzi i co turę rani w chmurze wszystkich bez całkowitej odporności. Obrażenia rosną z maksymalnym zdrowiem i numerem piętra. Zamknięte drzwi zatrzymują gaz.',
    FireTrap: 'Wznieca ogień. Kto w nim jest, płonie przez maks. {turns} tur.',
    ParalyticTrap:
      'Uwalnia paraliżujący gaz. Kto jest w gazie i nie ma całkowitej odporności, zostaje sparaliżowany; każda tura w gazie odnawia paraliż na czas {turns} tur.',
    PoisonTrap: 'Zatruwa tego, kto na nią nadepnie.',
    AlarmTrap:
      'Budzi potwory na piętrze i ściąga je do pułapki. Ożywione rzeźby zostają na miejscu.',
    LightningTrap:
      'Zabiera {share} twojego obecnego zdrowia. Każda twoja różdżka, która nie jest w pełni naładowana, zyskuje ładunek.',
    GrippingTrap:
      'Powoduje krwawienie i okaleczenie na czas {turns} tur. Zbroja zmniejsza krwawienie.',
    SummoningTrap: 'Przyzywa potwory wokół pułapki: {counts}. Nie działa na piętrach z bossem.',
  },
  gasNote:
    'Według piętra: obrażenia od toksycznego gazu na turę (dla wojownika z poziomem równym numerowi piętra), czas zatrucia w turach i krwawienie bez zbroi.',
  chasm:
    'Bohater, który spadnie, ląduje na następnym piętrze, traci {share} maksymalnego zdrowia i doznaje okaleczenia. Potwory, które spadną, po prostu znikają.',
  highGrass:
    'Zmienia się w trawę, gdy ktoś po niej przejdzie albo spadnie na nią przedmiot. Szansa na nasiono: {seed}; na kroplę rosy: {dew}. {ring} zwiększa obie; przy ujemnym poziomie nic nie wypada, tak samo w wyzwaniu „Ziemia jałowa”. Strażniczka dostaje tu też efekt dębowa skóra.',
  roomsNote:
    'To pomieszczenia specjalne. Na piętrze może być ich kilka; każdy rodzaj występuje na piętrze najwyżej raz.',
  room: {
    SHOP: 'Kupiec sprzedaje towary rozłożone na podłodze i kupuje twoje przedmioty.',
    BLACKSMITH: 'Kuźnia kowala otoczona pułapkami ognistymi, z leżącą bronią lub zbrojami.',
    TREASURY:
      'Złoto wokół posągu. W {chest} skarbców leży ono w skrzyniach, a wtedy jedna z nich to zawsze mimik.',
    ARMORY: 'Broń, zbroje lub bomby.',
    LIBRARY: 'Biblioteczki, posągi i zwoje.',
    LABORATORY: 'Tygiel alchemiczny i mikstury.',
    VAULT:
      'Różdżka lub pierścień. Na piedestale, w zamkniętej skrzyni albo do wyboru z dwóch kryształowych skrzyń: po {each} na każdy wariant.',
    TRAPS:
      'Od nagrody dzielą cię: pułapki z toksycznym gazem ({toxic}), pułapki z gazem paraliżującym ({paralytic}) albo przepaść ({chasm}); na piętrze przed bossem zamiast przepaści są pułapki przyzywające. Z szansą {chest} nagroda leży w skrzyni.',
    STORAGE: 'Różne zapasy.',
    MAGIC_WELL: 'Studnia z jedną z trzech magicznych wód. Działa tylko raz.',
    GARDEN:
      'Wysoka trawa. W {jar} ogrodów jest przedmiot {honeypot}, w pozostałych rosną rośliny ({sungrass}).',
    CRYPT: 'Grób ze zbroją. Jego otwarcie uwalnia: {wraith} (jeden lub kilka).',
    STATUE: 'Rząd posągów i ożywiona rzeźba strzegąca swojej broni. Zabij ją, aby zdobyć tę broń.',
    POOL: 'Zalane pomieszczenie z piraniami i nagrodą na piedestale po drugiej stronie; z szansą {chest} nagroda jest w skrzyni.',
    RAT_KING: 'Skarbnica szczurzego króla pełna skrzyń. Jedna z nich to mimik.',
    WEAK_FLOOR:
      'Mniej więcej w połowie przepaść. Po skoku lub upadku tutaj zwykle lądujesz w jamie na następnym piętrze.',
    PIT: 'Tu lądujesz po upadku przez kruchą podłogę. W szczątkach jest klucz i trochę łupów; jeśli coś z nich jest przeklęte, wychodzi upiór.',
    ALTAR:
      'Ogień ofiarny na platformie otoczonej przepaścią (na piętrze przed bossem – wysoką trawą). Istota, która wejdzie w ogień, dostaje piętno; śmierć z piętnem to ofiara. Za odpowiednią liczbę ofiar jest nagroda.',
  },
  door: {
    LOCKED: 'Drzwi zamknięte na klucz.',
    BARRICADE: 'Zabarykadowane drzwi.',
    HIDDEN: 'Ukryte drzwi; szukaj, by je znaleźć.',
    PLAIN: 'Zwykłe drzwi, czasem ukryte.',
    OPEN: 'Zwykłe drzwi, nigdy ukryte.',
    ALTAR: 'Drzwi są tylko wtedy, gdy obok jest zwykłe pomieszczenie ({chance}); mogą być ukryte.',
    PIT: 'Zamknięte od zewnątrz. W szczątkach w środku jest przedmiot {key}, by po upadku dało się wyjść.',
  },
  provided: 'Na tym piętrze jest też przedmiot {item}.',
  vaultKey: 'Do skrzyń potrzebujesz jeszcze przedmiotu {key}, który jest na tym piętrze.',
  floorsSeen: 'Piętra: {floors}, szansa na każdym: {chance}; co najmniej raz w grze: {game}.',
  contents: 'Zawartość',
  kindColumn: 'Rodzaj',
  inRoom: 'Szansa w pomieszczeniu',
  kind: {
    weapons: 'Broń',
    armor: 'Zbroje',
    potions: 'Mikstury',
    scrolls: 'Zwoje',
    wands: 'Różdżki',
    rings: 'Pierścienie',
    food: 'Jedzenie',
  },
  piles: 'Sterty przedmiotów: {count}.',
  creatures: 'W środku:',
  count: 'Liczba: {count}.',
  containers: 'Pojemniki:',
  heap: {
    CHEST: 'Skrzynia',
    MIMIC: 'Mimik',
    TOMB: 'Grób',
    SKELETON: 'Szczątki szkieletu',
    LOCKED_CHEST: 'Zamknięta skrzynia',
    CRYSTAL_CHEST: 'Kryształowe skrzynie',
  },
  water: {
    health:
      'Po wypiciu: pełne zdrowie, znikają zatrucie, okaleczenie, osłabienie i krwawienie, klątwy z noszonych przedmiotów zostają zdjęte, a głód mija. Przedmiot {vial} po wrzuceniu zostaje napełniony.',
    awareness:
      'Po wypiciu: noszone broń, zbroja i pierścienie zostają zidentyfikowane, dowiadujesz się, które niesione przedmioty są przeklęte, ukryte sekrety na piętrze wychodzą na jaw i na czas {turns} tur wyczuwasz przedmioty. Wrzucony przedmiot zostaje zidentyfikowany.',
    transmutation:
      'Po wypiciu: bohater ma inny wygląd na czas {turns} tur. Po wrzuceniu broni, zwoju, mikstury, pierścienia, różdżki lub nasiona dostajesz inny przedmiot tego samego rodzaju. Ulepszenia zostają (różdżka traci ujemny poziom).',
  },
  swapColumn: 'Wrzucasz',
  resultColumn: 'Dostajesz',
  swapNote:
    'Nie zmieniają się: {sword} i broń miotana. {upgrade} i {enchant} zamieniają się w siebie nawzajem; {strength} zamienia się w przedmiot {might}.',
  altarNeed: 'Potrzebne doświadczenie z ofiar',
  altarWorth:
    'Każdy potwór złożony w ofierze liczy się jako jego doświadczenie ×{times}. Gdy masz za wysoki poziom, by dostawać z niego doświadczenie, nie liczy się wcale. Czas trwania piętna w turach: {turns}; dopóki stoisz w ogniu, piętno się odnawia, a dopóki coś stoi w ogniu, inne potwory podchodzą. Bohater też się liczy.',
  altarReward: 'Nagroda: {item}.',
  altarMark:
    'Piętno dostajesz, stając w ogniu, a bohater z piętnem przenosi je na istotę, którą trafi atakiem wręcz (także gołymi rękami) lub bronią miotaną, ale nie strzałem z różdżki. Zobacz: {mark}.',
  altarAfter:
    'Po przyznaniu nagrody ogień gaśnie i nie nakłada nowych piętn. Trwające piętna działają dalej: za każdego naznaczonego potwora, który zginie i wciąż daje ci doświadczenie, dostajesz jeszcze jedną nagrodę: {item}. Jeśli po nagrodzie wczytasz zapis albo opuścisz piętro, kolejny zwój nie spadnie już tutaj i zwykle nie da się go zdobyć.',
  respawnTitle: 'Nowe potwory i noc',
  respawn:
    'W odstępach {day} tur gra sprawdza piętro: jeśli jest na nim mniej potworów, niż wynosi limit, w zwykłym pomieszczeniu, poza zasięgiem twojego wzroku, pojawia się jeszcze jeden i wędruje. Limit przy każdym sprawdzeniu losuje się od nowa z tego samego zakresu co liczba potworów na piętrze. Wliczają się do niego potwory z pomieszczeń specjalnych i postacie.',
  respawnNone: 'Nowe potwory nie pojawiają się na piętrach: {floors}.',
  night:
    'To, czy jest noc, ustala się przy każdym wejściu na piętro, także po wczytaniu zapisanej gry: noc jest wtedy, gdy zegar twojego urządzenia pokazuje czas przed godziną {hour} rano, i trwa, dopóki jesteś na tym piętrze. Nocą gra sprawdza piętro w odstępach {night} tur, po wejściu na piętro bez bossa dostajesz ostrzeżenie, zabite potwory liczą się też do jednej z odznak, a na powierzchni, na którą wracasz, widać noc.',
  respawnAmulet:
    'Gdy już masz przedmiot {amulet}, nocny odstęp obowiązuje o każdej porze, a nowe potwory ruszają tam, gdzie jesteś.',
  torch: 'Zapalona pochodnia zwiększa zasięg wzroku do co najmniej {cells} pól.',
  usualView:
    'Bez wyzwania „{challenge}” zasięg wzroku na większości pięter sięga {cells} pól; piętra, na których jest krótszy, mają to zaznaczone.',
  questSure: '{npc} pojawia się raz na grę, na jednym z pięter {floors}.',
  questMostly:
    '{npc} pojawia się najwyżej na jednym z pięter {floors}; dzieje się tak w {chance} gier.',
  noSpawn:
    'Na tym piętrze nie pojawiają się jedzenie i inne przedmioty, które dostaje zwykłe piętro. Te, które przypadają tutaj, przepadają.',
  floorsMostly: 'Znacznie częściej (piętra: {floors}): {chance}.',
  goods: 'Towary i ceny podano przy każdym piętrze ze sklepem: {floors}.',
  dewVial: '{item}: dokładnie raz na grę, na jednym z pięter {floors}.',
  bossExit: 'Wyjście jest zamknięte; boss zostawia klucz, który je otwiera: {key}.',
  priceHead: 'Cena (przed / po identyfikacji)',
  mustHave:
    'W magazynach, jamach, komnatach pułapek i sadzawkach mogą leżeć rzeczy, które piętro musi gdzieś umieścić (klucze, jedzenie, mikstury siły, zwoje ulepszenia itd.); w bibliotekach tylko jego zwoje, a w laboratoriach tylko jego mikstury.',
  shopPeople: 'W środku: {keeper}; na piętrze {depth}: {imp}.',
  gardenShadows: 'Gdy w zasięgu wzroku nie ma wroga, stanie w świetle daje efekt {shadows}.',
  rulesTitle: 'Zasady dla wszystkich',
  floorsColumn: 'Piętra',
  regionColumn: 'Region',
  totalsNote:
    'Średnia liczba zwojów zaklinania w każdym regionie, na podstawie wygenerowanych gier.',
  startNote:
    'Liczba potworów to stan w chwili twojego przybycia, bez pomieszczeń specjalnych. W miejsce zabitych powoli pojawiają się nowe.',
  variantNames: 'Rzadkie odmiany: {names}',
  trapFloors: 'Piętra: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Drzwi zamknięte na klucz otworzysz kluczem z tego samego piętra: {key}.',
    door: 'Szansa na ukryte drzwi: na piętrze {first} żadna, na piętrach {rising} rośnie od {early} do {last}, od piętra {fixed} wynosi {later}. Sklep na piętrze {depth} nigdy nie ma ukrytych drzwi.',
    barricade: 'Barykady i biblioteczki można spalić: na tym samym piętrze leży przedmiot {item}.',
  },
  usualFloors:
    'Jeśli przy pomieszczeniu nie podano inaczej, może się pojawić na piętrach {floors}.',
  floorsUsual: 'Szansa na piętrze: {chance}; co najmniej raz w grze: {game}.',
  quantity: 'Liczba',
  from: {
    fireTrap: 'Pułapka ognista',
    paralyticTrap: 'Pułapka z gazem paraliżującym',
    fire: 'Ogień',
    paralyticGas: 'Paraliżujący gaz',
    confusionGas: 'Dezorientujący gaz',
    freezing: 'Mróz',
    web: 'Pajęczyna',
    regrowth: 'Odradzająca się roślinność',
    foliage: 'Światło ogrodu',
    sacrificialFire: 'Ogień ofiarny',
    poisonTrap: 'Strzałkowa pułapka z trucizną',
    grippingTrap: 'Chwytająca pułapka',
    chasm: 'Upadek w przepaść',
    highGrass: 'Deptanie wysokiej trawy',
    wardenOnly: 'Tylko strażniczki',
    transmutationWell: 'Studnia transmutacji',
  },
} satisfies WikiTranslation<typeof en>;
