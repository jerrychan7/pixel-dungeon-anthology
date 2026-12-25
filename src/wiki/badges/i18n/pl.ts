import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Ta strona pokazuje, jak zdobyć każdą odznakę.',
  spoilerChallenges: 'Ta strona pokazuje, co zmienia każde wyzwanie i jak liczony jest wynik.',
  intro:
    'Każda zdobyta odznaka zostaje na wszystkie późniejsze gry. Liczniki większości odznak w każdej nowej grze zaczynają od zera.',
  listTitle: 'Jak lista odznak ukrywa odznaki',
  listRule:
    'Lista w grze pokazuje z każdej grupy tylko najlepszą odznakę: najwyższy stopień odznaki wielostopniowej; najpóźniejszą z odznak za bossów; odznakę za cztery przyczyny śmierci zamiast pojedynczych; odznakę za wszystkie przedmioty zamiast czterech odznak identyfikacji; dowolną inną odznakę z działu „Zwycięstwo” zamiast pierwszej odznaki za Amulet; odznakę za wszystkie specjalizacje zamiast tej za wszystkie klasy. Ukryte odznaki nadal są zdobyte.',
  unlocks: 'Co odblokowują odznaki',
  unlockNeeds: '{what}: wymaga odznaki {badge}',
  colon: ': ',
  unlockHuntress: 'klasa {name}',
  unlockTome:
    'Gdy dana klasa choć raz podniesie z podłogi przedmiot {tome} (przy pełnym plecaku też się liczy), jej późniejsze gry zaczynają się z tą księgą. Jeśli potem dojdziesz do walki z bossem {boss} bez wybranej specjalizacji, ten boss nie upuści drugiej.',
  run: 'w jednej grze',
  across: 'łącznie z wielu gier',
  groupGrowth: 'Poziom, siła, przedmioty',
  groupKills: 'Walka',
  groupBosses: 'Bossowie',
  groupCollect: 'Zbieranie i identyfikacja',
  groupDeaths: 'Śmierci',
  groupVictory: 'Zwycięstwo',
  groupGames: 'Liczba gier',
  level: 'Bohater osiąga poziom podany niżej.',
  strength:
    'Bazowa siła osiąga wartość podaną niżej po wypiciu jednej z tych mikstur: {a}, {b}. Osłabienie nie obniża jej na potrzeby tych odznak.',
  itemLevel:
    'Masz przedmiot o znanym ci poziomie, równym co najmniej wartości podanej niżej. Sprawdzane przy podniesieniu, identyfikacji i ulepszeniu.',
  monsters:
    'W jednej grze ginie tyle wrogich potworów. Śmierci od pułapek i z innych przyczyn liczą się, dopóki żyjesz.',
  piranhas: 'Liczba zabitych w jednej grze: {n} × {piranha}.',
  night:
    'Potrzebna liczba nocnych zabójstw z rzędu: {n}. Piętro liczy się jako nocne, jeśli wejdziesz na nie przed godziną {hour} czasu lokalnego; ponowne otwarcie zapisanej gry ocenia to na nowo według ówczesnej godziny. Zabójstwo na piętrze, które nie jest nocne, zeruje licznik.',
  noKill:
    'Od pierwszego dotarcia na piętro do pierwszego dotarcia na następne, głębsze, w całych lochach nie ginie żaden wrogi potwór; odznakę dostajesz, gdy schodzisz schodami. Dotarcie przez upadek albo przejście z piętra {shop} na następne nie daje jej od razu, ale dopóki nie dotrzesz na nowe, głębsze piętro, wejście na górę i ponowne zejście schodami nadal ją daje. Piętra z bossem się nie liczą. Zamknięcie i ponowne otwarcie gry kasuje zarówno zdobytą już szansę, jak i trwający odcinek.',
  combo:
    'Wykonaj serię {n} trafień bronią białą jako {gladiator}. Gołe ręce i broń miotana się nie liczą.',
  grim: 'Traf bronią z takim zaklęciem: {death}, i zabij cel natychmiastową śmiercią, którą ono wywołuje.',
  rare: 'Zabij co najmniej raz każdego z tych rzadkich potworów, w dowolnych grach. Potwór, który spadnie w przepaść, liczy się do liczby zabitych, ale nie tutaj. Są to:',
  boss: 'Pokonaj bossa: {boss} ({floor}).',
  bossClasses: 'Pokonaj bossa {boss} po razie każdą z czterech klas.',
  bossSubclasses:
    'Pokonaj bossa {boss} po razie każdą z ośmiu specjalizacji. Bohater bez specjalizacji się nie liczy.',
  gold: 'Podnieś w jednej grze łącznie tyle złota. Pieniądze ze sprzedaży też się liczą, a wydawanie nie zmniejsza sumy.',
  food: 'Zjedz coś tyle razy w jednej grze. Liczy się każdy rodzaj jedzenia.',
  cooked: 'Tyle razy w jednej grze zamień nasiona w miksturę w tyglu alchemicznym.',
  identified:
    'Poznaj w jednej grze {n} z {total} rodzajów; ostatni staje się wtedy znany automatycznie. Rodzaje znane od początku też się liczą.',
  identifiedRings:
    'Poznaj w jednej grze dowolne {n} z {total} rodzajów, choć opis mówi o wszystkich. Rodzaje znane od początku też się liczą.',
  allItems:
    'Zdobądź wszystkie cztery powyższe odznaki identyfikacji, choćby w różnych grach. Dostajesz ją w grze, w której zdobywasz jedną z nich, mając już trzy pozostałe.',
  bags: 'Zdobądź w jednej grze wszystkie te torby:',
  soldOn: 'sklep na piętrach {floors}',
  haggler:
    'Podnieś {ring}. Nie należy do losowo pojawiających się pierścieni. Mogą go też kryć szczątki wcześniejszego bohatera.',
  thorns:
    'Podnieś {ring}. Nie należy do losowo pojawiających się pierścieni. Mogą go też kryć szczątki wcześniejszego bohatera.',
  droppedBy: 'Źródło łupu',
  deathNote:
    'Śmierć liczy się tylko wtedy, gdy gra naprawdę się kończy: jeśli wskrzesi cię przedmiot {ankh}, śmierć się nie liczy, z wyjątkiem śmierci od glifu.',
  fire: 'Zgiń od obrażeń efektu {what}.',
  poison: 'Zgiń od obrażeń efektu {what}.',
  gas: 'Zgiń w toksycznym gazie. Inne gazy się nie liczą.',
  hunger: 'Umrzyj z głodu.',
  glyph: 'Zgiń od obrażeń zadanych przez glif na własnej zbroi. Dotyczy to: {list}.',
  fall: 'Zgiń od obrażeń po upadku w przepaść.',
  yasd: 'Zaznaj śmierci od ognia, trucizny, toksycznego gazu i głodu – w dowolnych grach.',
  victory: 'Podnieś {amulet}. Nie musisz wyjść z lochów z życiem.',
  victoryClasses: 'Podnieś {amulet} każdą z czterech klas.',
  happyEnd: 'Wynieś {amulet} na górę i opuść pierwsze piętro.',
  champion:
    'Wygraj z co najmniej jednym włączonym wyzwaniem: wychodząc z lochów albo kończąc grę przy Amulecie.',
  games:
    'Ukończ łącznie tyle gier: liczy się każda śmierć lub wygrana, która trafia do rankingu. Porzucone gry się nie liczą.',
  hidden: 'Ukryte zapisy',
  hiddenText:
    'Niektóre warunki są zapisywane bez własnej odznaki: które klasy zabiły pierwszego bossa, które specjalizacje zabiły trzeciego, które klasy podniosły Księgę Mistrzostwa (to „odznaka mistrzostwa” z innych stron) lub Amulet, które rzadkie potwory zginęły i które torby masz z tej gry.',
  threshold: 'Próg',
  comboTable: 'tabela serii',
  unobtainable: 'Odznaki nie do zdobycia',
  unobtainableText:
    'Ta odznaka istnieje w danych gry, ale nic jej nie przyznaje (funkcji darowizn, do której należała, w tej grze nie ma):',
  challengesIntro:
    'Wyzwania odblokowują się po zdobyciu odznaki: {badge}. Wybierasz je przed rozpoczęciem nowej gry, w dowolnym połączeniu. W trakcie tej gry nie można ich zmienić.',
  effectsOnRecords:
    'Wzór na wynik i kolejność w rankingu nie uwzględniają wyzwań, ale złoto, które zastępuje zakazane przedmioty, nadal liczy się do wyniku i do odznak za złoto. Odznaki zdobywa się jak zwykle, z wyjątkiem tych wymienionych przy każdym wyzwaniu; wygrana daje też odznakę: {badge}.',
  goldTitle: 'Co znaczy „zastąpione złotem”',
  goldRule:
    'Gdy zakazany przedmiot miałby trafić na podłogę – łup na piętrze, towar w sklepie, łup z potwora, wynik alchemii albo coś, co wyrzucisz lub rzucisz i co spadnie – zamienia się w złoto o wartości jego ceny sprzedaży (niezidentyfikowany przedmiot liczy się po cenie niezidentyfikowanego). W sklepie takie złoto można wziąć za darmo. Przedmioty, które trafiają prosto do plecaka, się nie zmieniają.',
  replaced: 'Zastąpione złotem',
  blocks: 'Uniemożliwia zdobycie odznak',
  noFood: 'Jedzenie, z którym zaczynasz, zostaje.',
  noArmor:
    'Początkowa zbroja ({cloth}) zostaje. Nagroda w postaci zbroi, którą daje {ghost}, to zawsze {cloth}, poziom {level}; przy pełnym plecaku ląduje na podłodze i zamienia się w złoto. Zbroję klasową nadal można zrobić, ale jej cena sprzedaży to zero: gdy znajdzie się na podłodze (wyrzucona, rzucona lub zdjęta przy pełnym plecaku), przepada.',
  noHealing:
    '{well} nadal może zamienić inną miksturę w tę zakazaną. Inne sposoby leczenia działają bez zmian. Nadal można zdobyć odznakę: {badge}, bo gdy znasz pozostałe rodzaje, ten staje się znany automatycznie.',
  noHerbalism:
    'Deptanie wysokiej trawy nie daje nasion ani kropel rosy. Nasiona z innych źródeł zostają. {warden} nadal dostaje od trawy dębową skórę.',
  swarm:
    'Gdy śpiący potwór zauważy swój cel (zwykle ciebie, czasem lustrzane odbicie), wszystkie inne potwory na piętrze są przyzywane tam, gdzie cel jest w tej chwili. Na wezwanie nie reagują: {statue}, {yog}, kupcy i inne niewrogie istoty.',
  darkness:
    'Na piętrach podanych niżej zasięg wzroku jest mniejszy; na pozostałych się nie zmienia, podobnie jak to, jak daleko widzą potwory. Gdy świeci {torch}, zasięg wzroku w polach nawet wtedy wynosi {n}.',
  floorsHead: 'Piętra',
  normalHead: 'Zwykle',
  darkHead: 'Z wyzwaniem',
  noScrolls:
    'Nadal można znaleźć {upgrade}, a {wipe} działa bez zmian. {well} zamienia {upgrade} w {enchant}. Zwoje znane od początku pozostają znane.',
  rankings: 'Ranking i wynik',
  scoreRule:
    'Wynik = (złoto podniesione w grze + poziom bohatera × najgłębsze osiągnięte piętro × {k}), a przy wygranej razy {win}. Pieniądze ze sprzedaży liczą się jako podniesione, a wydawanie nie zmniejsza wyniku.',
  rankingKept:
    'Liczba gier w rankingu: {n}, uporządkowanych według wyniku. Najnowsza zostaje zawsze, nawet z niskim wynikiem.',
  identifiedWands:
    'Poznaj w jednej grze {n} z {total} rodzajów; ostatni staje się wtedy znany automatycznie. Rodzaje znane od początku też się liczą. Przedmiot {wand} jest zawsze znany i nie wlicza się do tych {total}.',
} satisfies WikiTranslation<typeof en>;
