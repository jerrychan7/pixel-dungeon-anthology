import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Co oznacza każdy element na ekranie i co robi jego dotknięcie.',
    alt: 'Ekran lochów z ponumerowanymi częściami. Poniższa lista objaśnia każdy numer.',
  },
  head: {
    parts: 'Części ekranu',
    more: 'Widoczne tylko czasami',
    icons: 'Wyszukiwanie po ikonach',
    marks: 'Znaczniki na mapie',
    numbers: 'Kolory unoszącego się tekstu',
    messageColors: 'Kolory komunikatów',
    tap: 'Dotykanie mapy',
    gestures: 'Dotyk',
    mouse: 'Mysz',
    keyboard: 'Klawiatura',
    aiming: 'Rzuty i strzały z różdżki z szybkiego slotu',
    stopping: 'Zatrzymywanie, odpoczynek i dalsza droga',
    camera: 'Przesuwanie i przybliżanie widoku',
    notAvailable: 'Czego nie ma w tej grze',
    bag: 'Plecak',
    itemSlot: 'Liczby i kolory na przedmiocie',
    item: 'Okno przedmiotu',
    wikiLink: 'Przycisk Wiki w oknach',
    gameMenu: 'Menu gry',
    settings: 'Ustawienia',
    title: 'Ekran tytułowy',
    chooseHero: 'Wybór bohatera',
    rankings: 'Ranking',
    badges: 'Odznaki',
  },
  next: {
    controls: 'Dalej: {page}',
  },
  name: {
    hero: 'Portret',
    compass: 'Kompas',
    level: 'Poziom',
    experience: 'Pasek doświadczenia',
    statusIcons: 'Ikony efektów',
    depth: 'Numer piętra',
    keys: 'Klucze',
    menu: 'Menu',
    enemies: 'Widoczni wrogowie',
    pickup: 'Podnieś',
    resume: 'Wznów',
    attack: 'Atakuj',
    messages: 'Komunikaty',
    wait: 'Czekaj',
    search: 'Szukaj',
    examine: 'Zbadaj',
    backpack: 'Plecak',
    secondQuickslot: 'Drugi szybki slot',
    quickslot: 'Szybki slot',
    busy: 'Zajęte',
    prompt: 'Pasek polecenia',
    cancel: 'Anuluj',
    gold: 'Złoto',
    banners: 'Napisy i powiadomienia',
    crosshair: 'Celownik',
    asleep: 'Sen',
    alert: 'Potwór cię zauważył',
    targetHealth: 'Pasek zdrowia nad głową',
    searched: 'Przeszukane pole',
    fog: 'Czarne i przyciemnione pola',
    'tab-backpack': 'Karta plecaka',
    'tab-seeds': 'Karta torby na nasiona',
    'tab-scrolls': 'Karta tuby na zwoje',
    'tab-wands': 'Karta futerału na różdżki',
    'tab-keys': 'Karta kółka na klucze',
    'journal-depth': 'Piętro w dzienniku',
    'title-settings': 'Ustawienia na ekranie tytułowym',
    exit: 'Powrót lub wyjście',
    'challenges-off': 'Wyzwania, brak włączonych',
    'challenges-on': 'Wyzwania, są włączone',
    starving: 'Wygłodzenie',
  },
  part: {
    hero: 'Twój bohater w obecnym wyglądzie, który zmienia się wraz ze zbroją. Gdy zdrowie jest bardzo niskie, portret robi się czerwony i kapie z niego krew. Dotknij go, aby otworzyć okno bohatera.',
    compass:
      'Wskazuje od środka widoku w stronę schodów w dół. Pojawia się, gdy zobaczysz te schody lub ujawni je zwój magicznej mapy.',
    level: 'Poziom twojego bohatera.',
    experience: 'Cienka linia wzdłuż górnej krawędzi. Gdy się zapełni, zdobywasz poziom.',
    health: 'Twoje zdrowie. Nie ma tu liczby; jest ona w oknie bohatera.',
    statusIcons:
      'Co w tej chwili działa na bohatera. Ikony nie pokazują, ile czasu zostało. Nazwy są na karcie „{tab}” w oknie bohatera.',
    depth: 'Piętro, na którym jesteś.',
    keys: 'Liczba niesionych żelaznych kluczy do tego piętra. Inne klucze nie są tu liczone; zajrzyj do plecaka.',
    menu: 'Otwiera menu gry.',
    enemies:
      'Liczba wrogów w zasięgu wzroku, także śpiących. Każde dotknięcie przesuwa widok do następnego i pokazuje nad nim pasek zdrowia; dotknięcie, gdy ten wróg ma już pasek, usuwa go.',
    pickup: 'Coś leży pod twoimi nogami. Dotknij, aby to podnieść lub otworzyć.',
    resume:
      'Pojawia się, gdy gra zatrzyma bohatera, np. dlatego, że w zasięgu wzroku pojawił się nowy wróg. Dotknij, aby kontynuować. Nie pojawia się po zatrzymaniu bohatera twoim własnym dotknięciem.',
    attack:
      'Atakuje pokazanego potwora, który stoi obok bohatera. Gdy obok jest ich kilka, jeden jest wybierany losowo; zostaje, dopóki się nie oddali albo nie uderzysz innego.',
    messages:
      'To, co przed chwilą się stało. Nowe wiersze wypierają stare i nie można przewinąć wstecz. Na obrazku nie ma żadnego komunikatu.',
    wait: 'Dotknij, aby przeczekać jedną turę. Przytrzymaj, aby odpoczywać, aż zdrowie będzie pełne, dopadnie cię wygłodzenie, coś cię zrani lub w zasięgu wzroku pojawi się nowy wróg.',
    search: {
      one: 'Szuka wokół bohatera ukrytych drzwi, pułapek i przedmiotów. To, co jest w zasięgu przeszukiwania i w zasięgu wzroku, zawsze zostaje znalezione. Trwa co najmniej {n} turę.',
      few: 'Szuka wokół bohatera ukrytych drzwi, pułapek i przedmiotów. To, co jest w zasięgu przeszukiwania i w zasięgu wzroku, zawsze zostaje znalezione. Trwa co najmniej {n} tury.',
      many: 'Szuka wokół bohatera ukrytych drzwi, pułapek i przedmiotów. To, co jest w zasięgu przeszukiwania i w zasięgu wzroku, zawsze zostaje znalezione. Trwa co najmniej {n} tur.',
      other:
        'Szuka wokół bohatera ukrytych drzwi, pułapek i przedmiotów. To, co jest w zasięgu przeszukiwania i w zasięgu wzroku, zawsze zostaje znalezione. Trwa co najmniej {n} tury.',
    },
    examine: 'Dotknij przycisku, a potem pola, aby przeczytać, co tam jest. Nie zajmuje tury.',
    backpack: 'Dotknij, aby otworzyć plecak. Przytrzymaj, aby otworzyć katalog mikstur i zwojów.',
    secondQuickslot:
      'Włącz go w ustawieniach w grze. Jeśli zostanie pusty, po wyjściu z gry i jej kontynuowaniu znów będzie wyłączony.',
    quickslot:
      'Używa przedmiotu, który w nim jest. Gdy slot jest pusty lub przedmiot się skończył, dotknięcie pozwala wybrać przedmiot. Przytrzymaj, aby go zmienić.',
    busy: 'Obracające się kropki pod portretem oznaczają, że bohater jest zajęty; pasek narzędzi jest przyciemniony i nie reaguje.',
    prompt: 'Pojawia się, gdy trzeba wskazać pole, i mówi, w jakim celu. Krzyżyk anuluje.',
    gold: 'Gdy zmienia się twoje złoto, jego ilość pojawia się na chwilę nad przyciskiem plecaka. Podnoszone rzeczy wlatują w ten przycisk.',
    banners:
      'Duże napisy oznaczają pokonanie bossa i koniec gry, a przycisk pod ostatnim z nich zaczyna od nowa. Napis pojawia się też po zdobyciu odznaki. Nieudany zapis jest zgłaszany pod paskiem stanu.',
  },
  mark: {
    asleep: 'Nad potworem: potwór śpi. Nad twoim bohaterem: odpoczynek.',
    alert:
      'Potwór właśnie coś zauważył: zobaczył bohatera albo przyciągnął go hałas. Znacznik znika, gdy potwór wykonuje swoją turę.',
    targetHealth:
      'Zielona część to pozostałe zdrowie. Pasek pojawia się nad potworem po uderzeniu go z bliska, po rzucie lub strzale z różdżki w niego albo po wybraniu go przyciskiem wrogów. Naraz ma go tylko jeden potwór.',
    crosshair: 'Szybki slot celuje w tego potwora.',
    searched: 'Przeszukane przed chwilą pola błyskają na niebiesko.',
    fog: 'Czarne: nieodwiedzone i nieznane. Przyciemnione: odwiedzone, ale poza zasięgiem wzroku, a potwory tam nie są pokazywane. Przyciemnione i niebieskawe: nieodwiedzone, ale ujawnione przez zwój magicznej mapy.',
    noLost:
      'Potwór, który stracił cię z oczu, nie ma żadnego znacznika. Użyj przycisku „{button}”, aby zobaczyć, co robi.',
  },
  numbers: {
    intro: 'Tekst unoszący się nad głową:',
  },
  floating: {
    default: 'Biały: czekanie i szukanie.',
    positive: 'Zielony: leczenie, doświadczenie, nowy poziom i dobre efekty.',
    neutral: 'Żółty: uniknięty lub zablokowany atak oraz podniesione złoto.',
    warning:
      'Pomarańczowy: obrażenia, po których zostaje więcej niż połowa zdrowia. Kolor mówi, ile zostało, a nie jak mocny był cios.',
    negative: 'Czerwony: obrażenia, po których zostaje połowa zdrowia lub mniej, oraz złe efekty.',
  },
  log: {
    info: 'Biały: zwykłe zdarzenie.',
    positive: 'Zielony: coś dobrego.',
    warning: 'Pomarańczowy: ostrzeżenie.',
    negative: 'Czerwony: coś złego.',
    highlight: 'Żółty: coś, na co warto zwrócić uwagę.',
  },
  controls: {
    intro: 'Jak wykonywać czynności dotykiem, myszą i klawiaturą.',
  },
  tap: {
    intro: 'Dotknij lub kliknij pole. Pierwszy pasujący punkt decyduje, co robi bohater:',
    pot: 'Tygiel alchemiczny: jeśli go widzisz, od razu wybierasz nasiono do uwarzenia; w przeciwnym razie bohater najpierw idzie w jego stronę.',
    char: 'Istota w zasięgu wzroku: bohater atakuje potwora albo podchodzi i rozmawia ze zleceniodawcą lub kupcem.',
    heap: 'Przedmiot w zasięgu wzroku: bohater idzie tam i go podnosi, kupuje lub otwiera, nawet jeśli przedmiot leży pod jego nogami.',
    door: 'Drzwi zamknięte na klucz: bohater idzie tam i je otwiera.',
    stairs:
      'Schody: bohater idzie tam i wchodzi lub schodzi, bez dalszych pytań. Schody w górę na pierwszym piętrze pozwalają wyjść tylko wtedy, gdy niesiesz amulet.',
    else: 'Wszystko inne: bohater tam idzie. Do czarnych, nieznanych pól nie można dojść. Przy sąsiedniej przepaści najpierw pada pytanie, czy chcesz skoczyć.',
    busy: 'Gdy bohater coś już robi, dotknięcie w dowolnym miejscu tylko go zatrzymuje.',
  },
  col: {
    want: 'Czynność',
    how: 'Jak to zrobić',
  },
  want: {
    walk: 'Chodzenie, atak, podnoszenie, otwieranie',
    pan: 'Przesuwanie widoku',
    zoom: 'Przybliżanie i oddalanie mapy',
    hold: 'Długie przytrzymanie przycisku',
    stop: 'Zatrzymanie bohatera',
    close: 'Zamknięcie okna',
    menu: 'Otwarcie menu',
    bag: 'Otwarcie plecaka',
    focus: 'Przechodzenie między przyciskami',
  },
  how: {
    tapCell: 'Dotknij pola',
    clickCell: 'Kliknij pole',
    noKeys: 'Niemożliwe; działają tylko przyciski na pasku narzędzi i z boku ekranu',
    dragFinger: 'Przeciągnij jednym palcem',
    dragMouse: 'Przeciągnij z wciśniętym przyciskiem myszy',
    pinch: 'Rozsuń lub zsuń dwa palce',
    zoomButtons: 'Użyj przycisków przybliżania w ustawieniach',
    holdFinger: {
      one: 'Przytrzymaj przez {n} sekundę',
      few: 'Przytrzymaj przez {n} sekundy',
      many: 'Przytrzymaj przez {n} sekund',
      other: 'Przytrzymaj przez {n} sekundy',
    },
    holdMouse: {
      one: 'Przytrzymaj przez {n} sekundę lub kliknij prawym przyciskiem',
      few: 'Przytrzymaj przez {n} sekundy lub kliknij prawym przyciskiem',
      many: 'Przytrzymaj przez {n} sekund lub kliknij prawym przyciskiem',
      other: 'Przytrzymaj przez {n} sekundy lub kliknij prawym przyciskiem',
    },
    shiftEnter: 'Gdy przycisk jest zaznaczony, naciśnij Shift i Enter',
    tapAnywhere: 'Dotknij dowolnego miejsca na mapie',
    clickAnywhere: 'Kliknij dowolne miejsce na mapie',
    esc: 'Naciśnij Esc',
    tapOutside: 'Dotknij miejsca poza oknem',
    clickOutside: 'Kliknij poza oknem',
    menuButton: 'Dotknij przycisku menu',
    clickMenuButton: 'Kliknij przycisk menu',
    escMenu: 'Naciśnij Esc, gdy nie ma nic do anulowania',
    bagButton: 'Dotknij przycisku plecaka',
    clickBagButton: 'Kliknij przycisk plecaka',
    menuKey:
      'Naciśnij klawisz menu kontekstowego; otwiera ostatnio oglądaną torbę, a ponowne naciśnięcie ją zamyka',
    tab: 'Tab oraz Shift i Tab; Enter lub spacja naciska przycisk. Na kartach używaj strzałek, Home i End',
  },
  android:
    'Gest lub przycisk Wstecz w systemie Android działa jak Esc, jeśli przeglądarka to obsługuje. Na telefonie iPhone przesunięcie wstecz opuszcza stronę.',
  closableWhere: 'Kilka pytań wymaga odpowiedzi: dotknięcie poza oknem ani Esc ich nie zamyka.',
  longPressWhere:
    'Długie przytrzymanie działa tylko na przyciskach czekania, plecaka i szybkiego slotu oraz na przedmiotach w plecaku.',
  aiming: {
    first:
      'Gdy w szybkim slocie jest broń miotana lub różdżka, dotknij go raz, aby wycelować. Jeśli można trafić widocznego wroga, na slocie i na tym wrogu pojawia się celownik.',
    second:
      'Dotknij slotu ponownie, aby rzucić lub strzelić z różdżki w tego wroga, albo sam wskaż pole. Bez celownika trzeba wskazać pole.',
    which:
      'Ostatni cel zostaje, dopóki można go trafić; w przeciwnym razie celem jest pierwszy wróg, którego można trafić, niekoniecznie najbliższy.',
    cancel: 'Krzyżyk na pasku polecenia lub Esc rezygnuje z celowania.',
  },
  stopping: {
    text: 'Bohater sam się zatrzymuje, gdy w zasięgu wzroku pojawia się nowy wróg; przycisk „{button}” pozwala potem iść dalej. Dotknięcie lub Esc też go zatrzymuje.',
    rest: 'Przytrzymaj przycisk „{button}”, aby odpoczywać. W tym czasie nad bohaterem widać „Zz”.',
    windows:
      'Gra nie zatrzymuje się, gdy okno jest otwarte. Bohater, który idzie daleko, idzie dalej, nawet schodami w dół, a okno pokazuje stan z chwili otwarcia.',
  },
  camera: {
    text: 'Po przeciągnięciu lub przybliżeniu dwoma palcami widok przestaje podążać za bohaterem; jeden krok sprawia, że znów za nim podąża. Mapę można przybliżać dwoma palcami lub przyciskami w ustawieniach.',
  },
  no: {
    bossBar: 'Bossowie nie mają osobnego paska zdrowia; jest on nad głową, jak u każdego potwora.',
    turns: 'Efekty nie pokazują, ile tur zostało.',
    minimap: 'Nie ma minimapy; przeciągnij widok, aby się rozejrzeć.',
    keys: 'Klawiaturą nie można prowadzić bohatera, a szukanie i czekanie nie mają przypisanych liter. Kółko myszy nie przybliża. Gamepady nie są obsługiwane.',
    tooltips: 'Najechanie na przycisk nie pokazuje podpowiedzi.',
    scrollback: 'Nie można przewinąć do starych komunikatów.',
  },
  windows: {
    intro: 'Co oznaczają liczby w plecaku i co zawiera każde okno i menu.',
  },
  bag: {
    text: 'Pierwsze cztery miejsca to broń, zbroja i dwa pierścienie; puste pokazują ich kształt. Ostatnie miejsce to twoje złoto. Posiadane torby na nasiona, tuby, futerały i kółka na klucze dodają karty.',
    hold: 'Przytrzymaj przedmiot, który można włożyć do szybkiego slotu, aby trafił do pierwszego slotu; plecak się zamyka.',
  },
  slot: {
    alt: 'Przedmiot z numerami w czterech miejscach.',
    quantity:
      'Liczba sztuk; pozostałe i maksymalne ładunki różdżki (znak zapytania, gdy nieznane); napełnienie fiolki na rosę; piętro, do którego jest klucz.',
    strength:
      'Siła wymagana przez broń lub zbroję. Liczba po dwukropku jest dokładna i czerwona, gdy masz za mało siły; pomarańczowa ze znakiem zapytania to tylko wartość typowa dla tego rodzaju.',
    level:
      'Poziom ulepszenia: zielony powyżej zera, czerwony poniżej, pomarańczowy, gdy przedmiot jest zepsuty. Przy zerze nic nie ma, chyba że wiadomo, że przedmiot jest przeklęty.',
    durability:
      'Trzy małe kwadraty pokazują trwałość: im mniej zielonych, tym większe zużycie. Nie są rysowane, gdy poziom jest nieznany.',
    equipped: 'Jaśniejsze tło: przedmiot jest założony.',
    unidentified: 'Fioletowe tło: przedmiot niezidentyfikowany.',
    cursed: 'Czerwone tło: wiadomo, że przedmiot jest przeklęty.',
    faded: 'Wyblakła ikona i liczby: teraz nie można wybrać tego przedmiotu.',
  },
  item: {
    text: 'Nazwa ma kolor poziomu ulepszenia, a pasek pod nią to trwałość. Przyciski to możliwe działania; żółty to ten, który wykonuje szybki slot.',
  },
  hero: {
    text: 'Siła, zdrowie, doświadczenie, zebrane złoto i najgłębsze osiągnięte piętro; druga karta zawiera efekty działające na bohatera. Stąd otworzysz: {catalogue} i {journal}.',
  },
  catalogue: {
    text: 'Wszystkie mikstury i zwoje. Znane pokazują swój wygląd i otwierają się po dotknięciu; niesione pokazują liczbę i można ich stąd użyć. Nieznane mają znak zapytania i nazwę, ale nie można ich otworzyć.',
    busy: 'Gdy bohater jest zajęty, przyciski działań otwarte stąd nic nie robią.',
  },
  journal: {
    text: 'Na których piętrach są znalezione studnie, tygle alchemiczne, ogrody, posągi, ognie ofiarne i zleceniodawcy; obecne piętro jest wyróżnione. Wpis znika, gdy miejsce zostanie zużyte lub zadanie wykonane. Sklepy nie są notowane.',
  },
  examine: {
    text: 'Potwór: opis, zdrowie, efekty i to, co teraz robi. Twój bohater: okno bohatera. W innym miejscu przeczytasz o przedmiocie, roślinie lub podłożu. Poza zasięgiem wzroku opisane jest tylko podłoże, a miejsca nieodwiedzone są nieznane.',
  },
  wikiLink: {
    text: 'Okna o przedmiocie, potworze, roślinie lub niektórych rodzajach podłoża, także otwierane z katalogu, mają po prawej stronie tytułu mały szary przycisk Wiki, jeśli ta Wiki opisuje daną rzecz. Otwiera on to hasło w nowej karcie, a twoja gra zostaje na miejscu.',
    unknown:
      'Dla niezidentyfikowanej mikstury, zwoju, różdżki lub pierścienia otwiera tylko stronę danego rodzaju. Skrzynie, groby, szczątki oraz nieodkryte pułapki i drzwi nie mają przycisku. Okna kupna i sprzedaży w sklepie też go nie mają; przy badaniu towarów na sprzedaż przycisk jest.',
  },
  menu: {
    settings: 'Otwiera ustawienia.',
    challenges: 'Pokazuje wyzwania tej gry; jest tylko wtedy, gdy jakieś są włączone.',
    wiki: 'Otwiera tę Wiki w nowej karcie.',
    start: 'Rozpoczyna nową grę; tylko po śmierci bohatera.',
    rankings: 'Otwiera ranking; tylko po śmierci bohatera.',
    mainMenu: 'Wraca do ekranu tytułowego. Gra zostaje zapisana.',
    return: 'Zamyka menu.',
  },
  settings: {
    inGame: 'W grze:',
    title: 'Na ekranie tytułowym:',
  },
  set: {
    zoomOut: 'Pomniejsza mapę.',
    defaultZoom: 'Przywraca zwykły rozmiar.',
    zoomIn: 'Powiększa mapę.',
    scaleUp: 'Rysuje interfejs o jeden rozmiar większy.',
    immersive: 'Pełny ekran. Tej opcji nie ma, gdy przeglądarka go nie obsługuje.',
    music: 'Włącza lub wyłącza muzykę.',
    sound: 'Włącza lub wyłącza odgłosy.',
    brightness: 'Rozjaśnia lochy.',
    quickslot: 'Pokazuje drugi szybki slot.',
    language: 'Zmienia język gry.',
    agent:
      'Czy AI w twojej przeglądarce może widzieć grę i w nią grać. Włączone, dopóki tego nie wyłączysz.',
  },
  title: {
    text: 'Cztery pozycje: {play}, {rankings}, {badges} i {about}. W jednym górnym rogu są: {settings}, przycisk języka i przycisk {wiki}, który otwiera tę Wiki w nowej karcie, a strzałka w drugim rogu wraca na stronę główną witryny.',
  },
  choose: {
    text: 'Dotknij klasy, aby ją wybrać, i dotknij ponownie, aby o niej przeczytać. Każda klasa ma osobny zapis gry, a rozpoczęcie nowej gry go usuwa. Przycisk wyzwań działa po wygraniu gry. Niektóre klasy trzeba najpierw odblokować. Przy pierwszej nowej grze na czarnej stronie pojawia się opowieść; zamknij ją, aby wejść do lochów.',
  },
  rankings: {
    text: 'Najlepsze gry według wyniku, po jednym wierszu, za najnowszą widać poświatę. Dotknij wiersza, aby zobaczyć dane, wyposażenie i odznaki zdobyte w tej grze.',
  },
  badges: {
    text: 'Zdobyte odznaki są na początku; dotknij odznaki, aby przeczytać, za co jest. Pozostałe są wyszarzone i nie można ich otworzyć.',
  },
  pages: {
    back: 'Na tych stronach strzałka w rogu cofa, tak samo jak Esc. Na ekranie tytułowym Esc tylko zamyka okna.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Więcej: {page}',
} satisfies WikiTranslation<typeof en>;
