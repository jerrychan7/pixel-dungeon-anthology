import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Wszystkie pierścienie',
  looks: 'Wygląd przed identyfikacją (losowany w każdej grze)',
  charges: 'Ładunki',
  recharge: 'Tury na ładunek',
  mageRecharge: 'Tury na ładunek (mag)',
  uses: 'Użycia do zepsucia',
  wornTurns: 'Tury noszenia do zepsucia',
  never: 'Nigdy',
  melee: 'Obrażenia wręcz',
  notSold: 'Sklepy nie sprzedają różdżek ani pierścieni.',
  share: 'Udział wśród losowych różdżek',
  onTarget: 'Obrażenia',
  jump: 'Obrażenia po przeskoku',
  water: 'Obrażenia w wodzie',
  range: 'Zasięg (pola)',
  oneTarget: 'Jeden cel',
  twoTargets: 'Dwa cele',
  threeTargets: 'Trzy cele',
  burning: 'Podpalenie (tury)',
  radius: 'Promień (pola)',
  centerDamage: 'Obrażenia w środku',
  edgeDamage: 'Obrażenia na skraju',
  paralysisChance: 'Paraliż w środku',
  poisonTotal: 'Łączne obrażenia',
  effectTurns: 'Tury',
  actionTime: 'Tury na jednoturową akcję na początku',
  sheep: 'Owce',
  sheepTurns: 'Czas owiec (tury)',
  blinkDistance: 'Odległość (pola)',
  reachDistance: 'Zasięg (pola)',
  accuracy: 'Celność',
  evasion: 'Unik',
  actionCost: 'Czas każdej akcji',
  regenTurns: 'Tury na pkt zdrowia',
  hungerRate: 'Tempo głodu',
  wake: 'Śpiący wróg się budzi (co turę)',
  spot: 'Błądzący wróg cię zauważa (co turę)',
  noRingOf: '{label}, bez pierścienia: {value}',
  noRing: 'Bez pierścienia: {value}',
  powerBonus: 'Zmiana poziomu różdżek',
  resist: 'Szansa na częściową odporność',
  debuffTime: 'Czas negatywnych efektów',
  seed: 'Nasiono',
  dew: 'Kropla rosy',
  recharging:
    'Różdżki w plecaku też się ładują. U maga różdżka ładuje się tym szybciej, im ma wyższy poziom.',
  generatedWand: 'Losowo wygenerowana różdżka ma +{a} ({zero}), +{b} ({one}) lub +{c} ({two}).',
  meleeRule: 'Tylko mag może założyć różdżkę jako broń białą.',
  mergeExample: 'Na przykład +{a} i +{b} dają +{result}.',
  slowness:
    'Im więcej tur zostało, tym wolniejszy jest cel. W miarę wygasania efektu znów przyspiesza, więc „o połowę wolniej” z opisu w grze nie jest ścisłe. Kolejny strzał dodaje czas do pozostałego.',
  amok: 'Kolejny strzał dodaje czas do pozostałego.',
  flock:
    'Owiec nie da się zabić, zasłaniają widok i uruchamiają pułapki pod sobą. W ciasnych miejscach może ich być mniej.',
  ringBreak:
    'Pierścienie +{from} i wyższe zużywają się podczas noszenia. Zepsuty pierścień działa jak +{broken}.',
  stackAdd: 'Dwa takie pierścienie sumują poziomy. Dwa +{one} dają {value}.',
  stackSatiety: 'Dwa takie pierścienie sumują poziomy. Dwa +{one} dają {value}.',
  stackMending: 'Dwa takie pierścienie sumują poziomy. Dwa +{one} dają {value}.',
  haste: 'Nie przyspiesza ładowania różdżek ani narastania głodu w przeliczeniu na turę.',
  shadows:
    'Tabela dotyczy wroga w odległości {distance} pól, który cię widzi i nie lata. Bliższym wrogom łatwiej cię zauważyć.',
  elementsSources: 'Źródła, na które działa częściowa odporność:',
  fromAvalanche: 'w środku; dalej mniejsza szansa',
  missileCharges: 'Ładunki ({wand})',
  missileAt: 'Obrażenia: {wand} +{base}',
  battlemage: 'Premia: {name}',
  disenchant:
    'Odczaruj (tylko po ulepszeniu): {wand} przepada, a inna różdżka zyskuje jeden poziom. Czas: {turns}.',
  lightning:
    'Błyskawica przeskakuje na losową istotę obok trafionej i skacze dalej, dopóki jest ktoś nowy i zostały obrażenia, za każdym razem słabsza. Może trafić też ciebie. Istoty stojące w wodzie otrzymują podwójne obrażenia, chyba że latają. {ring} daje na nią częściową odporność.',
  disintegration:
    'Promień przechodzi przez wszystkich na swojej drodze w zasięgu, a każda kolejna istota wzmacnia go przeciw wszystkim. Niszczy drzwi i tabliczki i kładzie wysoką trawę. {ring} nie zmienia jego zasięgu.',
  firebolt:
    'Podpala też pole, na którym kończy lot, i łatwopalne pola po drodze. Efekt {burning} trwa maks. {turns}; może skończyć się wcześniej, a woda go gasi.',
  power:
    'Zmienia obrażenia, czas działania i zasięg różdżek (nie ładunki ani ładowanie, nie obrażenia wręcz i nie zasięg: {wand}). Efekt różdżki nigdy nie spada poniżej poziomu +{base}.',
  detection:
    'Założenie pierścienia przeszukuje okolicę jeden raz. Przy dwóch pierścieniach liczy się tylko wyższy dodatni poziom, a ujemne poziomy się sumują.',
  haggler:
    'Ceny zakupu w sklepach to {factor} zwykłych; to, co dostajesz za sprzedaż, się nie zmienia. Nie można go ulepszyć i nigdy się nie psuje.',
  elements:
    'Częściowa odporność to nie całkowita: gdy zadziała, cios za {amount} pkt obrażeń zadaje ich zamiast tego {damage}. Kolumna z czasem dotyczy tylko źródeł, które uwzględniają ten pierścień, m.in.: {list}. Stałe czasy, np. paraliżu, który powoduje {avalanche}, się nie zmieniają.',
  allWands: 'Wszystkie różdżki',
  selfCondition: 'gdy efekt trafi ciebie',
  searchRadius: 'Promień szukania w polach (szukanie i chodzenie)',
  noticeChance: 'Szansa zauważenia ukrytego pola w marszu, względem braku pierścienia',
  herbalism:
    'Szanse przy każdym podeptaniu wysokiej trawy. Pierścień z ujemnym poziomem wyłącza oba łupy, przeklęty lub nie; przeklęty pierścień z dodatnim poziomem nadal zwiększa szanse. Niektóre wyzwania całkowicie wyłączają te łupy.',
  grassWall: 'Pola wysokiej trawy: strzał w długą ścianę',
  grassTarget: 'Pola wysokiej trawy: strzał w istotę na otwartej przestrzeni',
  selfZap:
    'Jeśli celujesz tuż obok w ścianę lub w coś innego, na co nie możesz wejść (nie w zamknięte drzwi), pocisk zatrzymuje się na tobie. Skutek podano przy każdej różdżce.',
  selfHit: 'Strzał w sąsiednią ścianę: trafia ciebie.',
  selfLightning:
    'Strzał w sąsiednią ścianę: błyskawica trafia ciebie i może z ciebie przeskoczyć dalej.',
  selfAvalanche: 'Strzał w sąsiednią ścianę: kamienie spadają wokół ciebie i trafiają też ciebie.',
  selfRegrowth:
    'Strzał w sąsiednią ścianę: jeśli stoisz na podłodze lub trawie, pod tobą wyrasta wysoka trawa i dostajesz ukorzenienie.',
  selfTeleport: 'Strzał w sąsiednią ścianę: teleportujesz się w losowe miejsce.',
  selfAmok: 'Strzał w sąsiednią ścianę: dostajesz efekt {vertigo} (nie szał). Czas: {turns}.',
  selfFlock: 'Strzał w sąsiednią ścianę: owce pojawiają się wokół ciebie.',
  selfBlink: 'Strzał w sąsiednią ścianę: zostajesz w miejscu.',
  selfNothing: 'Strzał w sąsiednią ścianę: nic się nie dzieje, ale tracisz ładunek.',
  teleport: 'Ulepszenia nie zmieniają działania teleportacji.',
  wandBreak:
    'Zużywają się tylko ulepszone różdżki. Zepsuta różdżka zachowuje limit ładunków, ale jej efekty, obrażenia wręcz i szybkość ładowania u maga wracają do poziomu +{base}; nie zmienia się zasięg: {wand}.',
  zapTime:
    'Czas strzału z różdżki: {turns}, także gdy nie ma ładunków (wtedy nic się nie dzieje). Pocisk leci dalej przez puste pole, aż trafi w ścianę lub coś, co zasłania widok, np. zamknięte drzwi albo wysoką trawę. Istoty na drodze go zatrzymują; wyjątek: {through}.',
  merge:
    'Połącz: przy dwóch różdżkach tego samego rodzaju ta, którą łączysz, przepada, a wybrana dostaje wyższy z dwóch poziomów plus jeden. Ładunki zużytej różdżki przepadają. Czas: {turns}.',
  battlemageRule:
    'Gdy {name} uderza różdżką, najpierw odzyskuje ładunek (jeśli cios zadaje obrażenia, a różdżka nie jest pełna), a potem dodaje obrażenia równe liczbie ładunków. Nic więc nie dodaje, gdy pancerz pochłonie cały cios i nie ma ładunków. Przy pełnej różdżce dodatkowe obrażenia nadal działają, a różdżka trochę się zużywa. Największa premia równa się limitowi ładunków, więc wyższą daje {wand}.',
  regrowth:
    'Zwykła podłoga po drodze porasta trawą. Z pola, na którym pocisk kończy lot, rozrasta się wysoka trawa, jeśli to podłoga lub trawa, a istota w niej stojąca dostaje efekt {roots}. Ile urośnie, zależy od ścian wokół.',
  avalanche:
    'Kamienie spadają tam, gdzie pocisk kończy lot, i ranią istoty na tym obszarze, ciebie też. Kto przeżyje, może dostać paraliż (czas: {turns}); kolejne obrażenia mogą go wcześniej przerwać. Obrażenia i szansa na paraliż maleją z odległością od środka. Wszystkie pułapki na obszarze się uruchamiają, a wysoka trawa zostaje podeptana.',
  blink:
    'Przenosisz się tak daleko jak pocisk, maks. o odległość z tabeli. Jeśli na drodze jest istota, zatrzymujesz się obok niej. Lądowanie może uruchomić pułapkę albo zrzucić cię w przepaść.',
  reach:
    'Na polach po drodze uruchamiają się pułapki, wysoka trawa zostaje podeptana, a otwarte drzwi się zamykają. Pierwsza napotkana istota zamienia się z tobą miejscami. Pierwsza sterta przedmiotów zatrzymuje pocisk: luźne przedmioty trafiają do ciebie; skrzynie, groby i szczątki otwierają się z daleka; towary na sprzedaż, zamknięte skrzynie i kryształowe skrzynie pozostają nietknięte.',
  satiety:
    'Przy +{stop} głód przestaje narastać; gdy suma poziomów jest wyższa, głód się cofa. Podczas wygłodzenia pierścień nic nie daje.',
  gasElectric: 'toksyczny gaz, pułapki elektryczne',
  ringShare:
    '{haggler} i {thorns} nigdy nie pojawiają się losowo. Każdy z pozostałych pierścieni (jest ich {count}) stanowi {share} losowych pierścieni.',
  ringLevels:
    'Losowo znaleziony pierścień ma poziom {goodLevels} ({good}) albo jest przeklęty i ma poziom {badLevels} ({bad}). {haggler} i {thorns} mają zawsze +{fixed}. Nagroda za zadanie, którą daje {imp}, ma wyższy poziom, ale jest przeklęta. Przeklętego pierścienia nie zdejmiesz, dopóki działa klątwa. Żeby zdjąć klątwę, przeczytaj np. {scroll}. Czas zakładania pierścienia: {turns}.',
  wandmakerWand: 'Różdżka, którą daje {wandmaker}, ma o jeden poziom więcej niż losowa.',
  cursedPrice:
    'Ceny przy ujemnych poziomach dotyczą przeklętego pierścienia; po zdjęciu klątwy ceny sprzedaży to: {list}.',
  accuracyNote: 'Ta liczba mnoży twoją celność, a nie szansę trafienia: zobacz stronę {page}.',
  evasionNote: 'Ta liczba mnoży twój unik, a nie szansę na uniknięcie ciosu: zobacz stronę {page}.',
  thorns:
    'Odbijane są tylko zwykłe ataki: losowa część obrażeń pozostałych po odjęciu ochrony twojej zbroi, {damage} przy ciosie za {amount}. Nie odbijają się: zdalna błyskawica ({shaman}), cienisty pocisk ({warlock}), spojrzenie ({eye}) i atak z dystansu ({fist}). Nie można go ulepszyć i nigdy się nie psuje.',
  shopkeeper:
    '{shopkeeper} odchodzi przy pierwszych obrażeniach lub efekcie, więc uważaj na różdżki, które trafiają kilka istot.',
  effectNote: '{ring} zmienia siłę efektów różdżek, z wyjątkiem teleportacji.',
  poison: 'Zatrucie zadaje obrażenia co turę, pod koniec coraz mniejsze.',
  higher: 'Na poziomie +{level}:',
  tableTop: 'Tabele kończą się na +{shown}; wyższe poziomy działają według tej samej zasady.',
  onlyFirst:
    'Te pierścienie nie sumują się, gdy nosisz dwa takie same: {power}, {elements}, {herbalism}. Działa tylko jeden, zwykle ten założony wcześniej. Gdy go ulepszysz albo gdy się zepsuje, zaczyna działać drugi.',
  teleportFails: 'Teleportacja nie działa na ostatnim piętrze ani na tych: {floors}.',
  startsWith: '{hero} ma taki pierścień od początku gry.',
  startsOnly: '{hero} ma tę różdżkę od początku gry; nigdy nie pojawia się losowo.',
  foundRange: 'ok. {min}–{max}%, z czego ok. {vault}% w pomieszczeniu {room}',
  foundSame: 'ok. {max}%, z czego ok. {vault}% w pomieszczeniu {room}',
  meatOnly: 'tylko gdy źródłem jest {meat}',
} satisfies WikiTranslation<typeof en>;
