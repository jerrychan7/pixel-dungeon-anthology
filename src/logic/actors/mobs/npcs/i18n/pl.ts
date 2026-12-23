// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'złota pszczoła',
    desc: 'Mimo niewielkich rozmiarów złote pszczoły zawzięcie bronią swojego pana. Nie żyją jednak długo.',
  },
  Blacksmith: {
    name: 'troll kowal',
    gold1:
      'Hej, człeku! Chcesz się przydać, co? Bierz ten kilof i nakop mi _rudy ciemnego złota_, _15 kawałków_ starczy. Jak to, czym zapłacę? Ty chciwcu...\nDobra, dobra, forsy nie mam, ale mogę ci coś wykuć. Masz farta, jestem jedynym kowalem w okolicy.',
    blood1:
      'Hej, człeku! Chcesz się przydać, co? Bierz ten kilof i _zabij nim nietoperza_, muszę mieć na ostrzu jego krew. Jak to, czym zapłacę? Ty chciwcu...\nDobra, dobra, forsy nie mam, ale mogę ci coś wykuć. Masz farta, jestem jedynym kowalem w okolicy.',
    noPickaxe: 'Jaja se robisz? Gdzie mój kilof?',
    gold2: 'Ruda ciemnego złota. 15 kawałków. Serio, to aż takie trudne?',
    blood2: 'Mówiłem, że chcę krew nietoperza na kilofie! Migiem!',
    completed: 'O, wracasz... Lepiej późno niż wcale.',
    getLost: 'Jestem zajęty. Spadaj!',
    looksBetter: '{item}: teraz to wygląda o wiele lepiej',
    differentItems: 'Wybierz 2 różne przedmioty, nie dwa razy ten sam!',
    sameType: 'Wybierz 2 przedmioty tego samego rodzaju!',
    identify: 'Muszę wiedzieć, na czym pracuję, najpierw je zidentyfikuj!',
    cursed: 'Nie biorę się za przeklęte przedmioty!',
    junk: 'To szmelc, jakość za słaba!',
    cannotReforge: 'Nie mogę przekuć tych rzeczy!',
    desc: 'Ten troll kowal wygląda jak każdy troll: jest wysoki i chudy, a jego skóra barwą i fakturą przypomina kamień. Majstruje nieproporcjonalnie małymi narzędziami.',
  },
  Ghost: {
    name: 'smutny duch',
    defenseVerb: 'unik',
    desc: 'Ducha ledwo widać. Wygląda jak bezkształtna plama bladego światła o smutnej twarzy.',
    rose1:
      'Witaj, śmiałku... Kiedyś byłem taki jak ty - silny i pewny siebie... A teraz jestem martwy... Lecz nie mogę opuścić tego miejsca... Nie, dopóki nie odzyskam mojej _uschniętej róży_... Jest dla mnie bardzo ważna... Jakiś potwór ukradł ją z mojego ciała...',
    rose2: 'Proszę... Pomóż mi... _Znajdź różę_...',
    rose3:
      'Tak! Tak!!! To ona! Proszę, daj mi ją! A ty weź jeden z tych przedmiotów, może przydadzą ci się w podróży...',
    rat1: 'Witaj, śmiałku... Kiedyś byłem taki jak ty - silny i pewny siebie... A teraz jestem martwy... Lecz nie mogę opuścić tego miejsca... Nie, dopóki nie dopełni się moja zemsta... Zabij _cuchnącego szczura_, który odebrał mi życie...',
    rat2: 'Proszę... Pomóż mi... _Zabij tę poczwarę_...',
    rat3: 'Tak! Paskudne stworzenie zabite i mogę wreszcie odpocząć... Proszę, weź jeden z tych przedmiotów, może przydadzą ci się w podróży...',
    curse1:
      'Witaj, śmiałku... Kiedyś byłem taki jak ty - silny i pewny siebie... A teraz jestem martwy... Lecz nie mogę opuścić tego miejsca, bo pęta mnie straszliwa klątwa... Proszę... Pomóż mi... _Zniszcz klątwę_...',
    curse2:
      '{hero}! Dziękuję! Klątwa złamana i mogę wreszcie odpocząć... Proszę, weź jeden z tych przedmiotów, może przydadzą ci się w podróży...',
    yes: 'Tak, zrobię to dla ciebie',
    no: 'Nie, nie mogę ci pomóc',
    weapon: 'Broń Ducha',
    armor: 'Zbroja Ducha',
    farewell: 'Bywaj, śmiałku!',
  },
  Imp: {
    name: 'ambitny diablik',
    defenseVerb: 'unik',
    desc: 'Diabliki to pomniejsze demony. Nie wyróżniają się ani siłą, ani talentem magicznym, ale są dość bystre i towarzyskie. Wiele z nich woli żyć wśród istot, które nie są demonami.',
    golems1:
      'Szukasz przygód? Uwielbiam poszukiwaczy przygód! Zawsze można na was liczyć, gdy trzeba kogoś ubić. Mam rację? Za nagrodę, rzecz jasna ;)\nW moim przypadku ubić trzeba _golemy_. Widzisz, chcę tu rozkręcić mały interes, a te głupie golemy mu szkodzą! Z łażącymi bryłami granitu trudno się dogadać, a niech je! Więc zabij, proszę... powiedzmy _6 z nich_, a nagroda jest twoja.',
    monks1:
      'Szukasz przygód? Uwielbiam poszukiwaczy przygód! Zawsze można na was liczyć, gdy trzeba kogoś ubić. Mam rację? Za nagrodę, rzecz jasna ;)\nW moim przypadku ubić trzeba _mnichów_. Widzisz, chcę tu rozkręcić mały interes, a ci wariaci sami nic nie kupują, a jeszcze odstraszają innych klientów. Więc zabij, proszę... powiedzmy _8 z nich_, a nagroda jest twoja.',
    golems2: 'Jak tam idzie twoje safari z golemami?',
    monks2:
      'O, ty jeszcze żyjesz! Wiedziałem, że twoje kung-fu jest silniejsze ;) Tylko nie zapomnij zabrać żetonów po mnichach.',
    cya: '{hero}! Do zobaczenia!',
    hey: '{hero}! Psst!',
    message:
      'O tak! Mój bohater!\nCo do nagrody, nie mam teraz przy sobie gotówki, ale mam dla ciebie coś lepszego. To mój rodzinny pierścień: dziadek zdjął go z palca martwego paladyna.',
    reward: 'Weź pierścień',
  },
  ImpShopkeeper: {
    greetings: 'Witaj, przyjacielu!',
    name: 'ambitny diablik',
    desc: 'Diabliki to pomniejsze demony. Nie wyróżniają się ani siłą, ani talentem magicznym. Są jednak dość bystre i towarzyskie, więc wiele z nich woli żyć i prowadzić interesy wśród istot, które nie są demonami.',
  },
  MirrorImage: {
    name: 'lustrzane odbicie',
    desc: 'Ta iluzja bardzo cię przypomina, ale jest bledsza i lekko drga.',
  },
  RatKing: {
    name: 'szczurzy król',
    notSleeping: 'Wcale nie śpię!',
    nonsense:
      'O co chodzi? Nie mam czasu na takie nonsensy. Moje królestwo nie będzie rządzić się samo!',
    desc: 'Ten szczur jest trochę większy od zwykłego szczura workowatego i nosi na głowie maleńką koronę.',
  },
  Shopkeeper: {
    name: 'kupiec',
    desc: 'Ten tęgi jegomość bardziej pasowałby do dzielnicy handlowej jakiegoś dużego miasta niż do lochów. Jego ceny tłumaczą, czemu woli handlować tutaj.',
  },
  Wandmaker: {
    name: 'stary różdżkarz',
    defenseVerb: 'pochłonięcie',
    desc: 'Ten stary, lecz krzepki jegomość ma lekko zdezorientowaną minę. Chroni go magiczna tarcza.',
    message:
      'O, widzę, że się udało! Mam nadzieję, że nie sprawiło ci to zbyt wiele kłopotu. Zgodnie z obietnicą możesz wybrać jedną z moich przednich różdżek.',
    battle: 'Różdżka bojowa',
    nonBattle: 'Różdżka niebojowa',
    farewell: '{hero}! Powodzenia w wyprawie!',
    berry1:
      'Och, cóż za miła niespodzianka spotkać porządnego człowieka w takim miejscu! Przybywam po rzadki składnik - _nasiono gnilojagody_. Władam magią, więc potrafię obronić się przed tutejszymi potworami, ale w okamgnieniu się gubię, to bardzo krępujące. Może pomożesz? Chętnie odpłacę za przysługę jedną z moich najlepszych różdżek.',
    berry2: '{hero}! Znalazło się _nasiono gnilojagody_? Nie? Nic nie szkodzi, nie spieszy mi się.',
    dust1:
      'Och, cóż za miła niespodzianka spotkać porządnego człowieka w takim miejscu! Przybywam po rzadki składnik - _trupi pył_. Można go zebrać ze szczątków szkieletów, a tych w lochach nie brakuje. Władam magią, więc potrafię obronić się przed tutejszymi potworami, ale w okamgnieniu się gubię, to bardzo krępujące. Może pomożesz? Chętnie odpłacę za przysługę jedną z moich najlepszych różdżek.',
    dust2: '{hero}! Znalazł się _trupi pył_? Najlepiej szukać w stertach kości.',
    fish1:
      'Och, cóż za miła niespodzianka spotkać porządnego człowieka w takim miejscu! Przybywam po rzadki składnik: _widmową rybę_. Można ją złapać gołymi rękami, ale bardzo trudno dostrzec ją w wodzie. Władam magią, więc potrafię obronić się przed tutejszymi potworami, ale w okamgnieniu się gubię, to bardzo krępujące. Może pomożesz? Chętnie odpłacę za przysługę jedną z moich najlepszych różdżek.',
    fish2: '{hero}! Znalazła się _widmowa ryba_? Warto poszukać w którejś z tutejszych sadzawek.',
  },
} satisfies Translation<typeof en, 'pl'>;
