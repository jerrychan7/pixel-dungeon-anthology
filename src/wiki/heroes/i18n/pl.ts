import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Porównanie czterech klas',
  classColumn: 'Klasa',
  health: 'Zdrowie',
  strength: 'Siła',
  weapon: 'Broń',
  carried: 'Także w plecaku',
  quickslot: 'Szybki slot',
  known: 'Znane od początku',
  unlock: 'Odblokowanie',
  none: 'nic',
  always: 'dostępna',
  unlockShort: 'po pokonaniu: {boss}',
  quantity: '{item} × {n}',
  common:
    'Każda klasa ma też na start: {armor} (na sobie), {food} i {keyring}. Całe początkowe wyposażenie jest zidentyfikowane.',
  unlockHuntress:
    'Klasa {huntress} jest zablokowana, dopóki boss {boss} (piętro {depth}) nie zginie choć raz, w dowolnej grze i z dowolną klasą.',
  traits: 'Cechy klasy',
  quoted: '„{text}”',
  warrior1: 'Siła na start: {str}; inne klasy zaczynają z {base}.',
  warrior2: '{sword}: tę broń można przekuć. Więcej: {upgrading}.',
  warrior3:
    'Przy rzucaniu celność liczy się tak, jakby broń wymagała o {points} pkt siły więcej. Obrażenia i czas rzutu się nie zmieniają.',
  warrior4: 'Zjedzenie czegokolwiek przywraca też maks. {heal} pkt zdrowia.',
  warrior5: 'Rzecz znana od początku: {potion}.',
  mage1: '{wand}: tę różdżkę można odczarować. Więcej: {upgrading}.',
  mage2:
    'U maga szybciej ładują się tylko ulepszone różdżki: czas jednego ładunku to {base} tur podzielone przez pierwiastek kwadratowy z poziomu różdżki powiększonego o jeden. Nieulepszona różdżka, także startowa, ładuje się dokładnie tak samo jak u innych klas, choć tekst gry o tym nie mówi. Zepsuta różdżka liczy się jako nieulepszona.',
  chargeLevel: 'Poziom różdżki',
  chargeMage: 'Mag: tury na ładunek',
  chargeOther: 'Inne klasy',
  mage3:
    'Zjedzenie czegokolwiek przywraca każdej różdżce, którą masz przy sobie (założonej lub w plecaku), ładunki w liczbie: {charge}.',
  mage4:
    'Tylko mag może założyć różdżkę jako broń. Nie ma ona wtedy wymaganej siły; jej obrażenia wręcz podaje {wands}.',
  mage5: 'Od początku znasz {scroll}.',
  rogue1: 'Pierścień na start: {ring} +{level}, już na palcu.',
  rogue2: 'Założenie pierścienia nieznanego rodzaju ujawnia jego rodzaj, ale nie poziom.',
  rogue3:
    'Każdy punkt siły ponad to, czego wymaga noszona zbroja, dodaje {bonus} do uniku. Działa to z każdą zbroją; lżejsza po prostu zostawia więcej nadmiaru. Tekst gry mówi tylko o lekkim pancerzu.',
  rogue4:
    'Szansa, że w marszu zauważysz ukryte pole, jest większa: {low} na poziomie {first} i {high} od poziomu {last}, a u innych klas {otherLow} i {otherHigh}. Po wczytaniu zapisanej gry liczy się jak na poziomie {first}. Więcej: {noticing}.',
  rogue5: 'Głód rośnie w odstępach {rogue} tur zamiast {other}. Więcej: {hunger}.',
  rogue6: 'Od początku znasz {scroll}.',
  huntress1: 'Zdrowie na start: {health} zamiast {base}.',
  huntress2:
    '{boomerang} wraca po rzucie i w odróżnieniu od innej broni miotanej tę broń można ulepszać.',
  huntress3:
    'Nadmiar siły dodaje obrażenia broni miotanej, a nie białej – odwrotnie niż u innych klas. Przy rzucaniu celność i szybkość liczą się też tak, jakby broń wymagała o {points} pkt siły mniej.',
  huntress4:
    'Kropla rosy leczy o {extra} pkt zdrowia więcej: {near} pkt na piętrach {first}–{every} i {far} pkt od piętra {from}, a u innych klas {otherNear} pkt i {otherFar} pkt.',
  huntress5: 'Potwory w odległości dokładnie {distance} pól widać nawet przez ściany.',
  throwEquip:
    'Klasy {rogue} i {huntress} mogą też założyć broń miotaną w miejsce na broń; inne klasy nie mogą.',
  armorTitle: 'Zdolność zbroi klasowej',
  armorFrom: 'Tę zdolność daje zbroja: {armor}.',
  subclassTitle: 'Specjalizacje i Księga Mistrzostwa',
  tomeWhere:
    'Specjalizację zdobywasz, czytając przedmiot {tome}; każda klasa ma dwie do wyboru. {tengu}, boss piętra {depth}, upuszcza tę księgę, z wyjątkiem opisanym niżej.',
  tomeBadge: 'Pierwsze podniesienie księgi daje odznakę mistrzostwa danej klasy.',
  choices: 'Specjalizacje: {first}, {second}.',
  gladiator:
    'Liczą się tylko trafienia bronią białą (nie gołymi rękami, różdżką ani bronią miotaną). Od trafienia nr {from} w serii każde trafienie dodaje część swoich obrażeń po odjęciu pancerza: najpierw {bonus}, a z każdym kolejnym o {step} więcej. Seria się urywa, jeśli następne trafienie przyjdzie za późno. Limit czasu: {combo}.',
  berserkerFury:
    'Jeśli po utracie zdrowia zostaje ci {share} maksimum lub mniej, dostajesz efekt {fury}: obrażenia ×{factor}, zarówno bronią białą, gołymi rękami, jak i bronią miotaną, dopóki zdrowie nie wzrośnie znów powyżej {share}. Dostajesz go także wtedy, gdy wybierzesz tę specjalizację, mając {share} lub mniej, albo gdy tyle zostanie po zapłaceniu zdrowiem za heroiczny skok.',
  berserkerSpeed:
    'Gdy liczba istot na sąsiednich polach wynosi co najmniej {from} (liczą się też sojusznicy, choć tekst gry mówi o wrogach), ataki wręcz są szybsze: trwają o {two} krócej przy liczbie {from}, o dalsze {each} za każdą następną istotę, a o {eight}, gdy wszystkie osiem pól jest zajętych. Rzucanie pozostaje bez zmian. Więcej: {speed}.',
  warlock:
    'Działa za każdym razem, gdy zdobywasz doświadczenie, także z takiego źródła: {experience}. Tekst gry mówi o zabiciu wroga, ale zabójstwo, które nie daje doświadczenia, nic nie robi. Przywraca {min} pkt zdrowia na piętrach {first}–{every}, potem w odstępach {every} pięter o {step} pkt więcej, {max} pkt od piętra {from}, i cofa głód o liczbę tur: {hunger}.',
  battlemage:
    'Wymaga różdżki w miejscu na broń. Trafienie, które zadaje obrażenia, najpierw przywraca jej ładunki (liczba: {charge}), a potem dodaje do obrażeń jej bieżącą liczbę ładunków: od {empty} przy pustej różdżce do jej maksimum ładunków ({cap} dla różdżki startowej, po ulepszeniach najwyżej {most}). Pełna różdżka nie zyskuje ładunku, a jeśli jest ulepszona, traci punkt trwałości.',
  battlemageMark: 'Rzut, który trafi, także oznacza cel, tak jak u specjalizacji {sniper}.',
  assassin:
    'Ataki wręcz (także gołymi rękami) i broń miotana przeciw potworowi, który cię nie zauważył, dodają od {min} do {max} pkt obrażeń, gdy cios zadałby {damage} pkt. Strzały z różdżki nie dostają premii, a tych dodatkowych obrażeń nie otrzymują: {exempt}. Więcej: {surprise}.',
  freerunnerSpeed:
    'Dopóki nie masz wygłodzenia, a twoja siła wystarcza do noszonej zbroi, poruszasz się z szybkością ×{speed}.',
  freerunnerEvasion:
    'Przy tych samych warunkach unik rośnie ×{evasion}, gdy dokądś idziesz, także gdy podchodzisz, by zaatakować lub coś podnieść. Trafienie przerywa marsz i premia znika, dopóki znów nie ruszysz. Stojąc w miejscu lub atakując z miejsca, nie masz tej premii.',
  sniper:
    'Broń miotana ignoruje pancerz celu. Rzut, który trafi, oznacza cel na czas równy {mark} × zwykły czas ataku tą bronią; jeśli następny rzut poleci w oznaczony cel, zajmie {half} zwykłego czasu. Następny rzut w dowolną istotę zużywa stare oznaczenie. Ataki wręcz, także widmowe ostrza, nic nie zyskują.',
  wardenBark:
    'Wejście w wysoką trawę lub na roślinę daje efekt {barkskin} o wartości jednej trzeciej maksymalnego zdrowia (w dół); dodaje się on do pancerza i co turę spada o jeden.',
  wardenLoot:
    'Gdy ktokolwiek lub cokolwiek uruchomi roślinę, może ona zostawić nasiono (szansa: {seed}) i kroplę rosy (szansa: {dew}). Wysoka trawa nie daje nic dodatkowego.',
  allTitle: 'Wspólne dla wszystkich bohaterów',
  growth:
    'Każdy poziom zwiększa maksymalne zdrowie, celność i unik, ale nie siłę. Wartości i doświadczenie potrzebne na każdy poziom: {levels}.',
  cap: 'Nie ma najwyższego poziomu. Powyżej poziomu {limit} żaden potwór nie daje już doświadczenia; {experience} nadal podnosi poziom.',
  searching:
    'Przeszukiwanie sprawdza pola w odległości maks. {distance} i zawsze znajduje to, co jest tam ukryte. Czas w turach, gdy nic nie ma: {turns}; gdy coś jest, może wynieść {long}: szansa na to to {low} na poziomie {first} i {high} od poziomu {last} ({rogue}: {rogueLow} i {rogueHigh}). {ring} zmienia ten zasięg. Zauważanie w marszu: {noticing}.',
  regeneration:
    'Dopóki nie masz wygłodzenia, odzyskujesz {health} pkt zdrowia w odstępach {turns} tur. Więcej: {regen}.',
  strengthLinks: 'Siła: zwiększa ją {potion}. Jej wpływ: {short} i {damage}.',
  lowStrength: 'za mało siły',
  spareStrength: 'twoje obrażenia',
  comboLink: 'tabela serii',
  armorShared: 'Wszystkie zdolności zbroi klasowej',
  armorKit:
    'Zbroja klasowa powstaje z użyciem przedmiotu {kit}, który upuszcza {king} na piętrze {depth}.',
  upgradingSection: '„Ulepszanie przedmiotów”',
  noticingSection: '„Zauważanie ukrytych rzeczy”',
  levelsSection: '„Doświadczenie i poziomy bohatera”',
  wandsLink: 'strona o różdżkach',
} satisfies WikiTranslation<typeof en>;
