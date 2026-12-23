// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Brak miejsca w plecaku. Nie zmieści się: {item}',
    throwPrompt: 'Wybierz kierunek rzutu',
    broken: 'Od częstego używania przedmiot się psuje: {item}.',
    goingToBreak: 'Od częstego używania przedmiot wkrótce się zepsuje: {item}.',
  },
  Amulet: {
    name: 'Amulet Yendoru',
    info: 'Amulet Yendoru to najpotężniejszy znany artefakt nieznanego pochodzenia. Mówi się, że potrafi spełnić każde życzenie, o ile siła woli właściciela wystarczy, by go do tego „przekonać”.',
  },
  Ankh: {
    name: 'ankh',
    info: 'Ten starożytny symbol nieśmiertelności pozwala wrócić do życia po śmierci. Przy wskrzeszeniu przepadają wszystkie przedmioty, których nie masz na sobie.',
  },
  ArmorKit: {
    selectArmor: 'Wybierz pancerz do ulepszenia',
    upgraded: '{item}: ulepszono za pomocą zestawu płatnerskiego',
    name: 'zestaw narzędzi płatnerskich',
    info: 'Za pomocą tego zestawu drobnych narzędzi i materiałów każdy może przerobić dowolną zbroję na „epicką zbroję”, która zachowa wszystkie właściwości pierwotnej, a dodatkowo da noszącemu specjalną zdolność zależną od klasy. Nie trzeba znać się na krawiectwie, garbarstwie ani kowalstwie.',
  },
  Bomb: {
    name: 'bomba',
    killed: 'Zabija cię własna bomba...',
    info: 'To dość mała bomba wypełniona czarnym prochem. Wygodne, że lont zapala się sam, gdy nią rzucisz.',
  },
  DewVial: {
    autoDrink: 'Opróżniono fiolkę z rosą, aby uleczyć twoje rany.',
    collected: 'Zebrano kroplę rosy do fiolki.',
    full: 'Fiolka na rosę jest pełna!',
    empty: 'Fiolka na rosę jest pusta!',
    name: 'fiolka na rosę',
    info: 'W tym maleńkim naczyniu możesz przechować nadmiar rosy, by wypić ją później. Jeśli fiolka jest pełna, w chwili śmiertelnego zagrożenia rosa zostanie zużyta sama.',
  },
  Dewdrop: {
    name: 'kropla rosy',
    info: 'Krystalicznie czysta kropla rosy.',
  },
  EquipableItem: {
    unequipCursed: 'Ciąży na tym klątwa, nie da się tego zdjąć: {item}!',
  },
  Gold: {
    name: 'złoto',
    collect: 'Zbieraj złote monety, by później wydać je w sklepie.',
    pile: 'Stos złotych monet: {amount}. {hint}',
    one: 'Jedna złota moneta. {hint}',
  },
  Heap: {
    mimic: 'To mimik!',
  },
  Honeypot: {
    name: 'dzban miodu',
    info: 'W tym małym garnku nie ma zbyt wiele miodu, ale siedzi w nim złota pszczoła i nie chce go opuścić.',
  },
  KindOfWeapon: {
    equipCursed: 'wzdrygasz się, bo dłoń mimowolnie zaciska ci się na przedmiocie: {item}',
  },
  LloydsBeacon: {
    preventing: 'Silna magiczna aura tego miejsca nie pozwala użyć latarni Lloyda!',
    creatures: 'Psychiczna aura pobliskich stworzeń nie pozwala teraz użyć latarni Lloyda.',
    set: 'Latarnia Lloyda wskazuje teraz to miejsce, możesz tu wrócić w każdej chwili.',
    info: 'Latarnia Lloyda to misterne magiczne urządzenie, które pozwala wrócić do miejsca, w którym już się było.',
    setAt: '\n\nTę latarnię ustawiono gdzieś na piętrze {depth} Pixel Dungeon.',
    name: 'latarnia Lloyda',
  },
  TomeOfMastery: {
    blinded: 'Nie można czytać, gdy nic nie widać',
    mastery: 'Którą drogą pójdziesz?',
    decideLater: 'Zdecyduję później',
    remastery: 'Zmienić specjalizację? Nowa ścieżka: {way}',
    ok: 'Tak, chcę zmienić',
    maybeLater: 'Może później',
    remasteryName: 'Księga Przemiany',
    name: 'Księga Mistrzostwa',
    info: 'Ta wysłużona, oprawna w skórę księga nie jest zbyt gruba, ale czujesz, że można z niej wiele wynieść. Pamiętaj jednak, że lektura może zająć trochę czasu.',
    chosen: 'Wybrana ścieżka: {way}!',
  },
  Torch: {
    name: 'pochodnia',
    info: 'Niezbędna rzecz w Demonicznych Komnatach, które słyną z kiepskiego oświetlenia.',
  },
  Weightstone: {
    selectWeapon: 'Wybierz broń do wyważenia',
    fast: '{item}: po wyważeniu działa szybciej',
    accurate: '{item}: po wyważeniu trafia celniej',
    choice: 'Jak wyważyć tę broń ({item})?',
    forSpeed: 'Szybkość',
    forAccuracy: 'Celność',
    cancel: 'Nieważne',
    name: 'kamień do wyważania',
    info: 'Kamieniem do wyważania można wyważyć broń białą, zwiększając jej szybkość lub celność.',
  },
  Trade: {
    sale: 'NA SPRZEDAŻ: {item} - {price} złota',
    buy: 'Kup za {price} złota',
    sell: 'Sprzedaj za {price} złota',
    sellOne: 'Sprzedaj 1 za {price} złota',
    sellAll: 'Sprzedaj całość za {price} złota',
    cancel: 'Nieważne',
    sold: 'Sprzedano: {item} za {price} złota',
    bought: 'Kupiono: {item} za {price} złota',
    selectItem: 'Wybierz przedmiot do sprzedaży',
  },
} satisfies Translation<typeof en, 'pl'>;
