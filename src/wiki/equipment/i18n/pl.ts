import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Broń',
  meleeTitle: 'Broń biała',
  strengthTitle: 'Wymagana siła',
  upgradeTitle: 'Ulepszenia',
  wearTitle: 'Trwałość',
  foundTitle: 'Losowe znaleziska',
  changeTitle: 'Przeróbki broni',
  thrownTitle: 'Broń miotana',
  classTitle: 'Zbroja klasowa',
  missing: 'Brakująca siła',
  accuracy: 'Celność',
  attackTime: 'Tury na atak',
  timeFactor: 'Czas ataku',
  dodge: 'Unik',
  moveSpeed: 'Szybkość ruchu',
  spare: 'Nadmiar siły',
  extraDamage: 'Dodatkowe obrażenia na trafienie',
  upTo: 'maks. {n}',
  strengthNeed: 'Wymagana siła',
  hits: 'Trafienia do zepsucia',
  blocks: 'Pochłaniane obrażenia na trafienie',
  blocksGlyph: 'Z glifem',
  quantity: 'Sztuk w stercie',
  each: 'Cena sprzedaży za sztukę',
  throwTime: 'Tury na rzut',
  onHit: 'Po trafieniu',
  getTitle: 'Skąd wziąć',
  sold: 'Sklep na piętrze {depth}: {price} złota',
  randomFind: 'Może trafić się w lochach jako losowa broń.',
  randomArmor: 'Może trafić się w lochach jako losowa zbroja.',
  rooms: 'Pomieszczenia',
  source: 'Zbroja wyjściowa',
  madeCell: 'siła {str}, pochłania {blocks}',
  weaponShort: 'Broń, która wymaga więcej siły, niż masz, rzadziej trafia i wolniej atakuje.',
  weaponSpare:
    'Nadmiar siły dodaje losowe obrażenia do trafień wręcz. Łowczyni dostaje je przy trafieniach bronią miotaną, a nie wręcz.',
  thrownNeed:
    'Przy rzucaniu wojownik potrzebuje o {warrior} pkt siły więcej niż podano, by mieć pełną celność. Łowczyni potrzebuje o {huntress} pkt mniej do celności i o {speed} pkt mniej do szybkości.',
  adjacent: 'Rzut w sąsiedniego wroga ma {factor} zwykłej celności.',
  thrownLoss:
    'Broń miotana, która trafi, przepada. Chybiona spada na podłogę i można ją podnieść. Bumerang wraca w obu przypadkach.',
  upgradeWeapon:
    'Każde ulepszenie broni białej obniża wymaganą siłę o jeden i zwiększa jej obrażenia. Zdegradowana broń wymaga więcej siły i zadaje mniej obrażeń.',
  upgradeArmorText:
    'Każde ulepszenie zbroi obniża wymaganą siłę o jeden i pozwala jej pochłonąć więcej obrażeń.',
  wear: 'Zużywa się tylko ulepszone wyposażenie. Przedmioty na poziomie zero lub niższym nigdy się nie psują. Każde trafienie zadane ulepszoną bronią i każde otrzymane w ulepszonej zbroi zużywa ją raz. Gdy znasz poziom przedmiotu, dostajesz ostrzeżenie, kiedy ma się zepsuć i kiedy się psuje; przedmiot o nieznanym poziomie nie daje żadnego ostrzeżenia.',
  brokenEffect:
    'Zepsuty przedmiot działa w walce jak przedmiot na poziomie zero. Wymagana siła się nie zmienia, a cena sprzedaży spada o połowę.',
  identifyWeapon: 'Poziom niezidentyfikowanej broni poznajesz po {hits} trafieniach.',
  identifyArmor:
    'Poziom niezidentyfikowanej zbroi poznajesz, gdy coś cię w niej trafi {hits} razy.',
  cursed:
    'Przeklętego przedmiotu nie można zdjąć, a gdy już wiesz, że jest przeklęty, sprzedaje się za połowę ceny.',
  enchantedPrice: 'Zaklęta broń i zbroja z glifem sprzedają się za {factor} ceny z tabeli.',
  shopRule: 'Ceny sprzedaży dotyczą przedmiotów bez klątwy. Im głębiej, tym drożej w sklepach.',
  stone:
    '{stone} wyważa broń na jeden z dwóch sposobów. Na szybkość: atak trwa {time} zwykłego czasu. Na celność: celność wynosi {accuracy}.',
  rogueSpare:
    'U łotrzyka każdy punkt nadmiaru siły poprawia unik tak jak zdobycie poziomów w liczbie {levels}.',
  armorShort:
    'Zbroja, która wymaga więcej siły, niż masz, sprawia, że gorzej unikasz i wolniej się poruszasz.',
  classMade:
    'Zbroja klasowa powstaje po użyciu na dowolnej zbroi przedmiotu {kit}, który zostawia {king}. Zachowuje wymaganą siłę, pochłanianie obrażeń i glif tamtej zbroi w takim stanie, w jakim są w tej chwili.',
  classFixed:
    'Potem nie można jej ulepszyć, nigdy się nie zużywa i nie ma ceny sprzedaży. Nosić ją może tylko odpowiednia klasa.',
  incendiaryFire: 'Wznieca ogień, jeśli pole może się palić.',
  bleedingFromDamage: 'Siła równa obrażeniom od trafienia.',
  thrownHeld:
    'Tylko łowczyni i łotrzyk mogą dzierżyć broń miotaną. W walce wręcz każde trafienie zużywa jedną sztukę, z wyjątkiem bumeranga.',
  foundWeapon:
    'Losowo wygenerowana broń biała może już być ulepszona lub zdegradowana; zdegradowana jest przeklęta. Zaklętych jest około {special}. Z dwóch losowych kandydatów gra zostawia ten, którego wymagana siła jest bliższa tej, jaką masz mieć na tym etapie.',
  foundArmor:
    'Losowo wygenerowana zbroja może już być ulepszona lub zdegradowana; zdegradowana jest przeklęta. Z glifem jest {special}. Z dwóch losowych kandydatów gra zostawia ten, którego wymagana siła jest bliższa tej, jaką masz mieć na tym etapie.',
  ratKing:
    'Wyjątek: w skrzyniach w komnacie, w której mieszka {king}, broń i zbroje są dodatkowo zdegradowane, ale bez nakładania klątwy. Mogą mieć nawet poziom {lowest} i nie muszą być przeklęte. Broń miotana leży tam po jednej sztuce.',
  statueWeapon:
    'Broń, którą zostawia {statue}, jest zawsze zaklęta, nigdy przeklęta ani zdegradowana.',
  equipSpeed: 'Zmiana zbroi trwa dłużej, gdy poruszasz się wolniej, np. przez zbyt ciężką zbroję.',
  equipTime: 'Tury potrzebne na założenie: {one}. Na zamianę z obecnie używanym: {swap}.',
  beforePick:
    'Szansa na każdy poziom dla jednego losowego kandydata. Wybór jednego z dwóch lekko zmienia rzeczywiste szanse.',
  repair:
    'Każde ulepszenie przywraca pełną trwałość. Na zepsutym przedmiocie {upgrade} tylko naprawia i nie dodaje poziomu.',
  repairEnchant: '{enchant} też naprawia, ale zastępuje zaklęcie lub glif innym.',
  repairStone:
    '{stone} też naprawia broń, ale musisz wybrać wyważenie, którego broń jeszcze nie ma.',
  repairTempering: '{tempering} odzyskuje jedno użycie przy każdym trafieniu.',
  repairAuto:
    '{autoRepair} odzyskuje jedno użycie za każdym razem, gdy coś cię trafi, za {gold} złota (im cięższa zbroja, tym więcej). Bez wystarczającej ilości złota nic się nie naprawia.',
  beyondHits:
    'Powyżej {top} każdy poziom to jeszcze o {step} mniej, a od poziomu {level} wartość wynosi już stale {floor}.',
  reforge:
    'Przekuć można {sword} na poziomie pierwszym lub wyższym: ten przedmiot przepada, a inna broń biała zyskuje poziom i zachowuje zaklęcie.',
  smith:
    'Gdy wykonasz zadanie, {smith} jeden raz połączy dwa przedmioty tego samego rodzaju. Oba muszą być zidentyfikowane, bez klątwy i niezdegradowane. Przedmiot o wyższym poziomie zyskuje poziom, a drugi znika. Jak przy każdym ulepszeniu, zaklęcie lub glif może przepaść.',
  classWorn:
    'Zdolność działa tylko, gdy nosisz tę zbroję. Ilość pochłanianych obrażeń ustalono przy jej tworzeniu.',
  classNpc:
    'Zdolności trafiają też istoty, które nie są wrogami. {shopkeeper} po takim trafieniu ucieka, a wszystkie towary na sprzedaż znikają.',
  healthCost:
    'Użycie zdolności kosztuje jedną trzecią obecnego zdrowia i wymaga co najmniej {minimum} pkt zdrowia.',
  warriorArmor:
    'Heroiczny skok: skaczesz na wybrane pole. Wszyscy obok miejsca lądowania dostają efekt {paralysis} na czas {turns} tur. Jeśli {berserker} ma wtedy najwyżej {share}% zdrowia, dostaje efekt {fury}.',
  mageArmor:
    'Płynna ziemia: wszyscy w zasięgu wzroku dostają efekt {burning}, a także efekt {roots} na czas {turns} tur.',
  rogueArmor:
    'Bomba dymna: przeskakujesz na wolne pole w zasięgu wzroku. Wszyscy, których było widać, dostają efekt {blindness} na czas {turns} tur, a wrogowie tracą cię z oczu.',
  huntressArmor:
    'Widmowe ostrza: atakujesz każdego w zasięgu wzroku bronią trzymaną w ręce, w czasie jednego ataku.',
  onEmptyCell: 'Rzut na puste pole',
  lasts: '{status} na czas {turns} tur',
  bleeds: '{status} o sile początkowej równej zadanym obrażeniom',
  furyCondition: 'Tylko berserk, gdy po skoku zostaje dość mało zdrowia.',
  starts: 'Przedmiot początkowy',
  labelled: '{label}: {value}',
  rulesTitle: 'Zasady ogólne',
  seeNotes: '{line} (zob. Zasady ogólne)',
  soldSometimes: 'Sklep na piętrze {depth}: {price} złota, w sprzedaży z szansą {chance}',
  beyondTable:
    'Tabele kończą się na {top}. Każdy wyższy poziom zmienia wartości o tyle, o ile różnią się dwa ostatnie wiersze.',
  losesEnchantment:
    'Ulepszenie zaklętej broni może usunąć zaklęcie; im wyższy poziom, tym większa na to szansa. Szanse: {page}.',
  losesGlyph:
    'Ulepszenie zbroi z glifem może usunąć glif; im wyższy poziom, tym większa na to szansa. Szanse: {page}.',
} satisfies WikiTranslation<typeof en>;
