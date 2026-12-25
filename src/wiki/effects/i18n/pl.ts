import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Potwór atakuje inne potwory, które widzi; gdy żadnego nie widzi, nadal rusza na ciebie.',
    Barkskin: 'Dodatkowy pancerz, który stopniowo zanika.',
    Bleeding: 'Co turę tracisz zdrowie, coraz mniej.',
    Blindness: 'Widzisz tylko sąsiednie pola i nie możesz czytać zwojów.',
    Burning: 'Otrzymujesz obrażenia od ognia.',
    Charm:
      'Nie możesz atakować wręcz tego, kto cię zauroczył; broń miotana i różdżki działają jak zwykle.',
    Combo: 'Trafienia gladiatora następujące szybko po sobie zadają dodatkowe obrażenia.',
    Cripple: 'Poruszasz się wolniej.',
    Disguise: 'Wyglądasz jak inna klasa. Zmienia się tylko wygląd.',
    Frost: 'Lód skuwa cię na kość: nie możesz działać.',
    Hunger: 'Musisz coś zjeść.',
    Invisibility: 'Potwory cię nie widzą.',
    Levitation: 'Unosisz się nad pułapkami, przepaściami i wodą.',
    Light: 'W ciemnych miejscach widzisz dalej.',
    MindVision: 'Wyczuwasz wszystkie potwory na piętrze.',
    Ooze: 'Żrący szlam przeżera cię, dopóki go nie zmyjesz.',
    Paralysis: 'Nie możesz działać.',
    Poison: 'Co turę tracisz zdrowie; im więcej czasu zostało, tym większe obrażenia.',
    Rage: 'Potwór pędzi w stronę hałasu i przechodzi nawet przez pola, które zwykle omija, np. pułapki.',
    Roots: 'Nie możesz się ruszać, ale nadal możesz atakować.',
    Shadows: 'Potwory cię nie widzą, a ty ledwo je widzisz.',
    Terror: 'Potwór ucieka przed tym, kto go przestraszył.',
    Vertigo:
      'Każdy krok idzie w losowym kierunku; jeśli tamta droga jest zablokowana, zostajesz w miejscu.',
    Slow: 'Wszystko, co robisz, trwa dłużej.',
    Health: 'Dopóki stoisz w miejscu, zioła powoli cię leczą.',
    HerbalArmor: 'Dopóki stoisz w miejscu, korzenie wokół ciebie pochłaniają obrażenia.',
    Marked: 'Naznaczenie na ofiarę dla ognia ofiarnego.',
    DeferedDamage: 'Obrażenia wstrzymane przez glif, spłacane po trochu.',
  },
  does: {
    barkskin:
      'Co turę natężenie spada o jeden. Na przykład przy natężeniu {level} zwiększa maksymalne pochłaniane obrażenia o {armor} i utrzymuje się przez czas {turns} tur.',
    barkskinFrom:
      'Strażniczka, która wejdzie w wysoką trawę lub nadepnie na roślinę, dostaje natężenie równe jednej trzeciej maksymalnego zdrowia (zaokrąglone w dół). Czasem ten efekt daje też jedzenie ({carpaccio}), z natężeniem równym jednej czwartej (zaokrąglone w dół). Ponowne otrzymanie efektu podnosi natężenie do nowej wartości tylko wtedy, gdy jest wyższa; wartości się nie sumują.',
    bleeding:
      'Co turę natężenie spada do losowej wartości od połowy do nieco poniżej obecnej i tracisz tyle samo zdrowia.',
    burning:
      'Może spalić zwój z plecaka albo upiec tajemnicze mięso i podpala łatwopalne podłoże. Im więcej zdrowia ci brakuje, tym większa szansa, że ogień zgaśnie wcześniej; przy pełnym zdrowiu nigdy nie gaśnie przed czasem.',
    charm:
      'Zauroczony potwór zwykle nie może atakować tego, kto go zauroczył, ale niektóre potwory nadal to robią. Ich listę znajdziesz na stronie {glyph}.',
    combo:
      'Seria się kończy, jeśli następne trafienie nadejdzie za późno. Tabelę znajdziesz na stronie {page}.',
    cripple: 'Nie wpływa na atakowanie.',
    disguise:
      '{well}: gdy napijesz się tam ponownie, dochodzą dodatkowe tury ({again}) i dostajesz inne przebranie, nigdy własnej klasy.',
    fury: 'Ten efekt dostaje tylko berserk, przy zdrowiu na poziomie {health} lub niższym.',
    gases:
      'Toksyczny gaz nie zadaje ci obrażeń i nie dostajesz żadnego z tych efektów: {list}. Te, które już masz, zostają.',
    hunger:
      'Głód jest sprawdzany na początku gry, a potem w odstępach podanych niżej. Podczas wygłodzenia zdrowie przestaje się regenerować, a przy każdym sprawdzeniu z szansą {chance} otrzymujesz {damage} pkt obrażeń. Dopóki działa efekt {shadows}, odstęp jest dłuższy.',
    paralysis:
      'Podczas paraliżu lub zamrożenia twój unik to {evasion} zwykłego; sparaliżowany potwór w ogóle nie może unikać. Obrażenia mogą przerwać paraliż: im są większe w stosunku do twojego zdrowia, tym większa na to szansa.',
    shadows:
      'Pojawia się, gdy stoisz w świetle w pomieszczeniu {garden} i nie widzisz żadnego wroga; po wyjściu znika po upływie {turns} tur. Gdy się ukrywasz, głód narasta {slower} razy wolniej.',
    slowness:
      'Im więcej tur zostało, tym wolniej działasz; pod koniec efektu tempo wraca do normy.',
    sniper: 'Następny rzut bronią miotaną w oznaczonego wroga zajmuje {time} zwykłego czasu.',
    terror: 'Obrażenia kończą ten efekt, chyba że do końca zostało {turns} tur lub więcej.',
    weakness: 'Na początku działania wszystkie różdżki tracą ładunki.',
    marked:
      'Śmierć z piętnem liczy się jako ofiara dla ognia ofiarnego na piętrze. Potwór liczy się tylko wtedy, gdy nadal dałby ci doświadczenie. Bohater z piętnem przenosi je na każdego, kogo trafi atakiem wręcz lub bronią miotaną, ale nie strzałem z różdżki.',
    herbalArmor:
      'Osłona z tej rośliny może pochłonąć obrażenia równe {share} twojego maksymalnego zdrowia. Potworom nic nie daje.',
    deferred:
      'Trwa, aż wszystkie wstrzymane obrażenia zostaną spłacone. Nowe wstrzymane obrażenia się do nich dodają.',
    amok: 'Potwór w tym stanie, tak jak pod wpływem efektu {rage}, wchodzi na pola, których zwykle unika, np. pułapki.',
    blindness: 'Oślepiony potwór również widzi tylko sąsiednie pola.',
    frost: 'Tajemnicze mięso w plecaku może zamienić się w mrożone carpaccio.',
    levitation:
      'Gdy efekt minie, lądujesz i uruchamiasz to, co jest pod tobą: pułapka się włącza, a nad przepaścią spadasz.',
  },
  value: {
    upTo: 'maks. {turns}',
    ofNormal: '{speed} zwykłej',
    atLeast: 'Pola: co najmniej {distance}',
    ofMaximum: '{share} maksymalnego zdrowia',
  },
  ends: {
    reload: 'Znika po wczytaniu zapisanej gry.',
    burningWater: 'Wejście do wody, chyba że się unosisz.',
    burningFrost: 'Zamrożenie.',
    anyDamage: 'Otrzymanie jakichkolwiek obrażeń.',
    fury: 'Wzrost zdrowia powyżej progu.',
    invisibility:
      'Gdy wróg jest w zasięgu wzroku: atak wręcz, użycie różdżki, przeczytanie zwoju lub heroiczny skok w zbroi wojownika. Rzucanie nie kończy efektu.',
    ooze: 'Wejście do wody.',
    roots: 'Lewitacja. Nie da się ukorzenić nikogo, kto już się unosi.',
    shadows: 'Pojawienie się wroga w zasięgu wzroku.',
    sniper: 'Rzut bronią w dowolnego wroga zużywa ten efekt.',
    herbalHealing: 'Ruch albo pełne zdrowie.',
    herbalArmor: 'Ruch albo wyczerpanie tego, co może pochłonąć.',
  },
  ring: 'Skraca niektóre negatywne efekty (ich źródła mają znak ◆) i może zmniejszyć obrażenia od ognia, trucizny, toksycznego gazu, elektryczności i magii niektórych potworów do losowej, niższej wartości.',
  ringCursed: 'Pierścień z ujemnym poziomem niczego nie skraca.',
  stack: {
    adds: 'czas się sumuje',
    replaces: 'zastępuje starą wartość',
    larger: 'zostaje większa wartość',
  },
  from: {
    always: 'Bohater ma to zawsze',
    berserker: 'Berserk, gdy zdrowie spada do {percent}% lub niżej',
    gladiator: 'Trafienia wręcz gladiatora',
    sniper: 'Trafienie bronią miotaną jako strzelczyni lub mag bojowy',
    markedHero: 'Trafienie przez bohatera z piętnem ofiary',
    warlock: 'Zdobycie doświadczenia przez czarnoksiężnika',
  },
  condition: {
    heroOnly: 'tylko bohater',
    sniperTime: 'trwa tyle, co zwykły atak tą bronią ×{factor}',
  },
  strength: 'natężenie',
  damageOf: '{damage} pkt obrażeń przy {health} pkt zdrowia',
  hero: {
    rogue: 'Łotrzyk',
    others: 'Pozostałe klasy',
  },
  head: {
    ringDuration: 'Czas efektów',
    ringResist: 'Szansa na częściową odporność na obrażenia',
    ends: 'Kończy się wcześniej',
    immune: 'Całkowita odporność',
    level: 'Początkowe natężenie',
    total: 'Łączne obrażenia',
    average: 'Średnio',
    healthLeft: 'Pozostałe zdrowie',
    goesOut: 'Szansa zgaśnięcia co turę',
    hero: 'Bohater',
    hungry: 'Głód po',
    starving: 'Wygłodzenie po',
    damageTaken: 'Otrzymane obrażenia',
    breaks: 'Szansa przerwania',
    left: 'Pozostałe tury',
    now: 'Obrażenia w tej turze',
    actionTime: 'Czas jednej akcji',
    every: 'Sprawdzany co',
    food: 'Jedzenie',
    restores: 'Opóźnienie głodu',
  },
  rules: {
    title: 'Powtórzone efekty i {ring}',
    repeat: 'Jeśli źródło nie mówi inaczej, ponowne otrzymanie efektu, który już masz, działa tak:',
  },
  food: {
    all: 'całkowite',
  },
  hunger: {
    more: 'Więcej na stronie {page}.',
  },
  fact: {
    damagePerTurn: 'Obrażenia na turę',
    damageDealt: 'Zadawane obrażenia',
    speed: 'Szybkość ruchu',
    view: 'Zasięg wzroku',
    strength: 'Siła',
    restores: 'Przywracane zdrowie',
    restoresEvery: 'Leczy co',
  },
} satisfies WikiTranslation<typeof en>;
