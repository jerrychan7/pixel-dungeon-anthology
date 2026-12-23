// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Słyszysz, jak w oddali coś ginie',
    description: 'Prawdziwy opis już wkrótce!',
    yell: '{name}: "{line}" ',
    exp: '{exp} PD',
  },
  Sleeping: {
    status: '{name}: śpi',
  },
  Wandering: {
    status: '{name}: wędruje',
  },
  Hunting: {
    status: '{name}: poluje',
  },
  Fleeing: {
    status: '{name}: ucieka',
  },
  Passive: {
    status: '{name}: nie reaguje',
  },
  Acidic: {
    name: 'toksyczny skorpion',
  },
  Albino: {
    name: 'szczur albinos',
  },
  Bandit: {
    name: 'oszalały bandyta',
  },
  Bat: {
    name: 'wampiryczny nietoperz',
    defenseVerb: 'unik',
    desc: 'Ci żwawi i wytrwali mieszkańcy jaskiniowych sklepień potrafią pokonać znacznie większych przeciwników, bo każdym udanym atakiem odnawiają sobie zdrowie.',
  },
  Brute: {
    name: 'gnoll berserk',
    desc: 'Berserkowie to najwięksi, najsilniejsi i najtwardsi ze wszystkich gnolli. Ciężko ranni wpadają w szał i zadają wrogom jeszcze większe obrażenia.',
    enraged: '{name}: atak szału!',
    enragedStatus: 'wściekły',
  },
  Crab: {
    name: 'krab kanałowy',
    defenseVerb: 'parowanie',
    desc: 'Te ogromne kraby stoją na szczycie łańcucha pokarmowego w kanałach. Są niezwykle szybkie, a ich gruby pancerz wytrzymuje ciężkie ciosy.',
  },
  CursePersonification: {
    name: 'ucieleśnienie klątwy',
    desc: 'Ta istota przypomina smutnego ducha, ale kłębi się w niej ciemność. Na jej twarzy maluje się rozpacz.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Tę maszynę stworzyły krasnoludy kilka wieków temu. Później zaczęły zastępować maszyny golemami, żywiołakami, a nawet demonami. Ostatecznie doprowadziło to ich cywilizację do upadku. DM-300 i podobne maszyny służyły zwykle w budownictwie i górnictwie, a czasem także do obrony miasta.',
    otherName: 'DM-350',
    repairs: 'DM-300 naprawia się!',
    missionFailed: 'Misja nieudana. Wyłączanie.',
    unauthorised: 'Wykryto nieupoważniony personel.',
  },
  Elemental: {
    name: 'żywiołak ognia',
    desc: 'Błąkające się żywiołaki ognia to skutek uboczny przyzywania potężniejszych istot. Ich natura jest zbyt chaotyczna, by mógł nad nimi zapanować nawet najpotężniejszy demonolog.',
  },
  Eye: {
    name: 'złowieszcze oko',
    desc: 'Jedno z innych imion tego demona to "kula nienawiści", bo na widok wroga bez opamiętania używa swojego śmiercionośnego spojrzenia, często nie zważając na sojuszników i raniąc ich.',
    deathgaze: '{name}: śmiercionośne spojrzenie cię zabija...',
  },
  FetidRat: {
    name: 'cuchnący szczur',
    defenseVerb: 'unik',
    desc: 'Ten szczur workowaty jest znacznie większy od zwykłego. Otacza go cuchnąca chmura.',
  },
  Gnoll: {
    name: 'gnoll zwiadowca',
    desc: 'Gnolle to podobne do hien humanoidy. Mieszkają w kanałach i lochach, od czasu do czasu wyprawiając się na łupieżcze wypady na powierzchnię. Zwiadowcy to szeregowi członkowie stada, nie tak silni jak berserkowie i nie tak bystrzy jak szamani.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'blok',
    desc: 'Krasnoludy próbowały połączyć swoją wiedzę o mechanizmach ze świeżo odkrytą mocą pętania żywiołów. Duchy ziemi służyły za "duszę" mechanicznych ciał golemów, które uważano za najłatwiejsze do kontrolowania. Mimo to najmniejszy błąd w rytuale mógł wywołać wyrwanie się spod władzy.',
  },
  Goo: {
    name: 'Wielki Szlam',
    desc: 'Niewiele wiadomo o Szlamie. Całkiem możliwe, że to nawet nie stworzenie, lecz zlepek substancji z kanałów, który zyskał zalążki wolnej woli.',
    spawnName: 'pomiot Szlamu',
    pumping: 'Wielki Szlam się wzdyma!',
    glurp: 'glup, gluuup...',
    glurpGlurp: 'GLUP-GLUP!',
  },
  King: {
    name: 'Król Krasnoludów',
    defenseVerb: 'parowanie',
    desc: 'Ostatni król krasnoludów słynął z głębokiej znajomości procesów życia i śmierci. Namówił członków swojego dworu do udziału w rytuale, który miał dać im wieczną młodość. Ostatecznie otrzymał ją tylko on, a w dodatku armię nieumarłych.',
    otherName: 'nieumarły Król Krasnoludów',
    cannotKill: 'Nie możesz mnie zabić, {hero}... Ja jestem... nieśmiertelny...',
    arise: 'Powstańcie, niewolnicy!',
    howDare: 'Jak śmiesz!',
  },
  Undead: {
    name: 'nieumarły krasnolud',
    defenseVerb: 'blok',
    desc: 'Te nieumarłe krasnoludy, wskrzeszone przez wolę Króla Krasnoludów, były niegdyś członkami jego dworu. Wyglądają jak zwyczajne szkielety, tylko że ze zdumiewająco owłosioną facjatą.',
  },
  Mimic: {
    name: 'mimik',
    desc: 'Mimiki to magiczne stworzenia, które mogą przybrać dowolny kształt. W lochach prawie zawsze przybierają postać skrzyni ze skarbem, bo wiedzą, jak zwabić poszukiwacza przygód.',
  },
  Monk: {
    name: 'krasnoludzki mnich',
    defenseVerb: 'parowanie',
    desc: 'Ci mnisi to fanatycy, którzy poświęcili się strzeżeniu sekretów swojego miasta przed wszystkimi obcymi. Nie używają pancerza ani broni, polegając wyłącznie na sztuce walki wręcz.',
    disarm: '{name}: broń wytrącona z twoich dłoni ({weapon})!',
  },
  Piranha: {
    name: 'gigantyczna pirania',
    desc: 'Te mięsożerne ryby nie występują naturalnie w podziemnych zbiornikach. Wyhodowano je specjalnie do ochrony zalanych skarbców.',
  },
  Rat: {
    name: 'szczur workowaty',
    desc: 'Szczury workowate to agresywni, lecz dość słabi mieszkańcy kanałów. Groźne są tylko w dużej liczbie.',
  },
  Scorpio: {
    name: 'skorpion',
    desc: 'Te ogromne, pająkopodobne demony za wszelką cenę unikają walki w zwarciu i z daleka strzelają ząbkowanymi kolcami, które okaleczają.',
  },
  Senior: {
    name: 'starszy mnich',
  },
  Shaman: {
    name: 'gnoll szaman',
    desc: 'Najbystrzejsze gnolle potrafią opanować magię szamańską. Szamani wolą zaklęcia bojowe, by nadrobić brak krzepy, i bez wahania używają ich przeciw tym, którzy podważają ich pozycję w plemieniu.',
    lightning: '{name}: piorun cię zabija...',
  },
  Shielded: {
    name: 'gnoll berserk z tarczą',
    defenseVerb: 'blok',
  },
  Skeleton: {
    name: 'ożywiony szkielet',
    defenseVerb: 'blok',
    desc: 'Szkielety powstają z kości pechowych poszukiwaczy przygód i mieszkańców lochów, ożywionych emanacjami złej magii z głębin. Po otrzymaniu dostatecznych obrażeń rozpadają się w wybuchu kości.',
    explosion: 'Zabija cię wybuch kości...',
  },
  Spinner: {
    name: 'jaskiniowa prządka',
    desc: 'Te zielonkawe, włochate jaskiniowe pająki unikają bezpośredniej walki. Wolą czekać z dala, aż ofiara zaplątana w ich pajęczynę powoli skona od jadowitego ukąszenia.',
  },
  Statue: {
    name: 'ożywiona rzeźba',
    desc: 'Można by pomyśleć, że to kolejny brzydki posąg z tych lochów, ale zdradzają go czerwone, świecące oczy. Sam posąg jest z kamienia, lecz broń w jego dłoniach (_{weapon}_) wygląda na prawdziwą.',
  },
  Succubus: {
    name: 'sukkub',
    desc: 'Sukkuby to demony wyglądające jak uwodzicielskie (na nieco gotycki sposób) dziewczęta. Magią potrafią zauroczyć bohatera, który nie może wtedy nikogo zaatakować, dopóki urok nie minie.',
  },
  Swarm: {
    name: 'rój much',
    defenseVerb: 'unik',
    desc: 'Śmiercionośny rój much bzyczy gniewnie. Każdy niemagiczny atak rozdziela go na dwa mniejsze, lecz równie groźne roje.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu to członkowie starożytnego klanu zabójców, który również nosi nazwę Tengu. Słyną z częstego używania shurikenów i pułapek.',
    otherName: 'wspomnienie o Tengu',
    freeAtLast: 'Nareszcie wolność...',
    gotcha: 'Mam cię, {hero}!',
  },
  Thief: {
    name: 'szalony złodziej',
    desc: 'Głębsze poziomy lochów od zawsze były kryjówką wszelkiej maści przestępców. Nie wszyscy z nich zachowali zdrowe zmysły po długim życiu z dala od światła dziennego. Ci szaleni złodzieje i bandyci dawno zapomnieli, kim są i dlaczego kradną.',
    stole: '{name} okrada cię! Łup: {item}',
    carries: '\n\n{name} ma przy sobie przedmiot: _{item}_. Oczywiście kradziony.',
  },
  Warlock: {
    name: 'krasnoludzki czarnoksiężnik',
    desc: 'Gdy krasnoludy porzuciły inżynierię na rzecz sztuk tajemnych, w mieście doszli do władzy czarnoksiężnicy. Zaczynali od magii żywiołów, lecz szybko przeszli do demonologii i nekromancji.',
    shadowBolt: '{name}: cienisty pocisk cię zabija...',
  },
  Wraith: {
    name: 'upiór',
    defenseVerb: 'unik',
    desc: 'Upiór to mściwy duch grzesznika, którego grób zakłócono. Jako istotę eteryczną bardzo trudno trafić go zwykłą bronią.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'echo Yog-Dzewy',
    desc: 'Yog-Dzewa to Stary Bóg, potężna istota z krain chaosu. Sto lat temu starożytne krasnoludy z trudem wygrały wojnę z jego armią demonów, ale nie zdołały zabić samego boga. Uwięziły go więc w komnatach pod swoim miastem, wierząc, że jest zbyt słaby, by kiedykolwiek powstać.',
    hope: 'Nadzieja to złudzenie...',
  },
  RottingFist: {
    name: 'gnijąca pięść',
  },
  BurningFist: {
    name: 'płonąca pięść',
  },
  Larva: {
    name: 'larwa boga',
  },
} satisfies Translation<typeof en, 'pl'>;
