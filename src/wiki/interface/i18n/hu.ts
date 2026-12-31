import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Mi micsoda a képernyőn, és mi történik, ha rákoppintasz.',
    alt: 'A kazamata képernyője számozott részekkel. Az alatta lévő lista magyarázza a számokat.',
  },
  head: {
    parts: 'A képernyő részei',
    more: 'Csak néha látszik',
    icons: 'Keresés ikon alapján',
    marks: 'Jelek a térképen',
    numbers: 'A lebegő szövegek színei',
    messageColors: 'Az üzenetek színei',
    tap: 'Koppintás a térképen',
    gestures: 'Érintés',
    mouse: 'Egér',
    keyboard: 'Billentyűzet',
    aiming: 'Dobás és lövés a gyorsmezőből',
    stopping: 'Megállás, pihenés és továbbindulás',
    camera: 'A nézet mozgatása és nagyítása',
    notAvailable: 'Ami ebben a játékban nincs',
    bag: 'Hátizsák',
    itemSlot: 'Számok és színek a tárgyakon',
    item: 'Tárgyablak',
    wikiLink: 'Wiki gomb az ablakokban',
    gameMenu: 'Játékmenü',
    settings: 'Beállítások',
    title: 'Főmenü',
    chooseHero: 'Hősválasztás',
    rankings: 'Ranglista',
    badges: 'Medálok',
  },
  next: {
    controls: 'Következő: {page}',
  },
  name: {
    hero: 'Arckép',
    compass: 'Iránytű',
    level: 'Hősszint',
    experience: 'Tapasztalatsáv',
    statusIcons: 'Hatásikonok',
    depth: 'Emelet száma',
    keys: 'Kulcsok',
    menu: 'Menü',
    enemies: 'Látható ellenségek',
    pickup: 'Felvesz',
    resume: 'Folytatás',
    attack: 'Támadás',
    messages: 'Üzenetek',
    wait: 'Várakozás',
    search: 'Keresés',
    examine: 'Vizsgálat',
    backpack: 'Hátizsák',
    secondQuickslot: 'Második gyorsmező',
    quickslot: 'Gyorsmező',
    busy: 'Folyamatban',
    prompt: 'Utasítássáv',
    cancel: 'Mégse',
    gold: 'Arany',
    banners: 'Feliratok és értesítések',
    crosshair: 'Célkereszt',
    asleep: 'Alszik',
    alert: 'Észrevett téged',
    targetHealth: 'Életerősáv a fej felett',
    searched: 'Átkutatott mező',
    fog: 'Sötét és elhalványított mezők',
    'tab-backpack': 'Hátizsák fül',
    'tab-seeds': 'Magtarisznya fül',
    'tab-scrolls': 'Tekercstartó fül',
    'tab-wands': 'Pálcatok fül',
    'tab-keys': 'Kulcskarika fül',
    'journal-depth': 'Emelet a naplóban',
    'title-settings': 'Beállítások a főmenüben',
    exit: 'Vissza vagy kilépés',
    'challenges-off': 'Kihívások, egy sincs bekapcsolva',
    'challenges-on': 'Kihívások, van bekapcsolva',
    starving: 'Éhezés',
  },
  part: {
    hero: 'A hősöd mostani kinézete, amely a páncéllal együtt változik. Ha nagyon kevés az életerő, pirosra vált és csöpög. Koppints rá a hős ablakának megnyitásához.',
    compass:
      'A nézet közepétől a lefelé vezető lépcső felé mutat. Akkor jelenik meg, ha már láttad a lépcsőt, vagy egy varázstérképtekercs felfedte.',
    level: 'A hősöd szintje.',
    experience: 'A vékony vonal legfelül. Ha megtelik, szintet lépsz.',
    health: 'Az életerőd. Itt nincs mellette szám, a hős ablakában van.',
    statusIcons:
      'Ami most hat a hősödre. Nem mutatja, mennyi van még hátra. A nevek a hős ablakának {tab} fülén vannak.',
    depth: 'Az emelet, ahol vagy.',
    keys: 'Ennyi vaskulcs van nálad ehhez az emelethez. A többi kulcs itt nem számít bele, azokat a hátizsákban nézd meg.',
    menu: 'Megnyitja a játékmenüt.',
    enemies:
      'Ennyi ellenséget látsz, az alvókat is beleértve. Minden koppintás a következőre viszi a nézetet, és életerősávot tesz fölé. Ha már van fölötte sáv, a koppintás leveszi.',
    pickup: 'Valami van a lábad alatt. Koppints a felszedéséhez vagy kinyitásához.',
    resume:
      'Akkor jelenik meg, ha a játék megállította a hősödet, például mert új ellenség került a látótérbe. Koppints a folytatáshoz. Ha te állítottad meg koppintással, nem jelenik meg.',
    attack:
      'Megtámadja a rajta látható szörnyet, amely a hősöd mellett áll. Ha több is van melletted, véletlenszerűen választ egyet, és annál marad, amíg az el nem mozdul mellőled, vagy meg nem ütsz egy másikat.',
    messages:
      'Ami éppen történt. Az új sorok kiszorítják a régieket, és nem lehet visszagörgetni. A képen nincs üzenet.',
    wait: 'Koppints, hogy elteljen egy kör. Tartsd nyomva a pihenéshez: addig tart, amíg az életerőd tele nem lesz, éhezni nem kezdesz, meg nem sebesülsz, vagy új ellenség nem kerül a látótérbe.',
    search: {
      one: 'Rejtett ajtókat, csapdákat és tárgyakat keres a hősöd körül. Ami hatósugáron belül és a látótérben van, azt mindig megtalálja. Legalább {n} körbe telik.',
      other:
        'Rejtett ajtókat, csapdákat és tárgyakat keres a hősöd körül. Ami hatósugáron belül és a látótérben van, azt mindig megtalálja. Legalább {n} körbe telik.',
    },
    examine: 'Koppints rá, majd egy mezőre, hogy elolvasd, mi van ott. Nem telik vele kör.',
    backpack:
      'Koppints a hátizsák megnyitásához. Nyomva tartva a bájitalok és tekercsek katalógusa nyílik meg.',
    secondQuickslot:
      'A játékon belüli beállításokban kapcsolhatod be. Ha üres marad, akkor kilépés és folytatás után ismét ki lesz kapcsolva.',
    quickslot:
      'Használja a benne lévő tárgyat. Ha üres vagy elfogyott, koppintásra választhatsz egyet. Nyomva tartva lecserélheted.',
    busy: 'Az arckép alatt forgó pontok azt jelzik, hogy a hősöd el van foglalva. Az eszköztár ilyenkor elhalványul és nem reagál.',
    prompt:
      'Akkor jelenik meg, ha ki kell választanod egy mezőt, és kiírja, mire. A kereszttel megszakíthatod.',
    gold: 'Ha változik az aranyad, az összeg egy pillanatra megjelenik a hátizsák gombja fölött. A felszedett tárgyak ebbe a gombba repülnek.',
    banners:
      'Nagy feliratok jelzik a legyőzött főellenséget és a játék végét, az utóbbi alatt gombbal lehet újrakezdeni. Medál megszerzésekor is megjelenik egy felirat. A sikertelen mentésről az állapotsáv alatt kapsz értesítést.',
  },
  mark: {
    asleep: 'Szörny felett: alszik. A hősöd felett: pihen.',
    alert:
      'A szörny most figyelt fel valamire: meglátta a hősödet, vagy zaj vonzotta oda. A jel eltűnik, amikor a szörny sorra kerül.',
    targetHealth:
      'A zöld rész a megmaradt életerő. Azon a szörnyön jelenik meg, amelyet közelről eltaláltál, amelyre dobtál vagy lőttél, vagy amelyet az ellenség gombbal választottál ki. Egyszerre csak egy szörnyön látszik.',
    crosshair: 'A gyorsmező erre a szörnyre céloz.',
    searched: 'Az imént átkutatott mezők kéken felvillannak.',
    fog: 'Fekete: még nem jártál ott, és ismeretlen. Elhalványított: jártál ott, de most nem látod, és az ottani szörnyek nem látszanak. Elhalványított és kékes: nem jártál ott, de egy varázstérképtekercs felfedte.',
    noLost:
      'Nincs jele annak, ha egy szörny elvesztette a nyomodat. Hogy mit csinál, azt ezzel a gombbal nézheted meg: {button}.',
  },
  numbers: {
    intro: 'A fejek fölött felszálló szövegek:',
  },
  floating: {
    default: 'Fehér: várakozás és keresés.',
    positive: 'Zöld: gyógyulás, tapasztalat, új szint és jó hatások.',
    neutral: 'Sárga: kikerült vagy elnyelt támadás, és felszedett arany.',
    warning:
      'Narancssárga: olyan sebzés, amely után az életerő több mint fele megmarad. A szín azt mutatja, mennyi maradt, nem azt, mekkora volt az ütés.',
    negative:
      'Piros: olyan sebzés, amely után az életerő fele vagy kevesebb marad, valamint rossz hatások.',
  },
  log: {
    info: 'Fehér: hétköznapi esemény.',
    positive: 'Zöld: valami jó.',
    warning: 'Narancssárga: figyelmeztetés.',
    negative: 'Piros: valami rossz.',
    highlight: 'Sárga: valami, amire érdemes figyelni.',
  },
  controls: {
    intro: 'Mit hogyan lehet megtenni érintéssel, egérrel és billentyűzettel.',
  },
  tap: {
    intro: 'Koppints vagy kattints egy mezőre. Az első ráillő sor dönti el, mit tesz a hősöd:',
    pot: 'Alkimista üst: amint látod, rögtön választhatsz egy megfőzendő magot, különben előbb menj oda.',
    char: 'Látható lény: a szörnyet megtámadja, a küldetésadóhoz vagy a boltoshoz odamegy, és beszél vele.',
    heap: 'Látható tárgy: odamegy, és felszedi, megveszi vagy kinyitja, akkor is, ha a lába alatt van.',
    door: 'Bezárt ajtó: odamegy, és kinyitja.',
    stairs:
      'Lépcső: odamegy, és felmegy vagy lemegy, további kérdés nélkül. Az első emeleten a felfelé vezető út csak akkor enged ki, ha nálad van az amulett.',
    else: 'Bármi más: odamegy. A fekete, ismeretlen mezőket nem lehet elérni. A melletted lévő szakadéknál előbb megkérdezi, le akarsz-e ugrani.',
    busy: 'Amíg a hősöd csinál valamit, a koppintás bárhol csak megállítja.',
  },
  col: {
    want: 'Cél',
    how: 'Teendő',
  },
  want: {
    walk: 'Séta, támadás, felszedés, nyitás',
    pan: 'A nézet mozgatása',
    zoom: 'A térkép nagyítása',
    hold: 'Gomb hosszú lenyomása',
    stop: 'A hős megállítása',
    close: 'Ablak bezárása',
    menu: 'A menü megnyitása',
    bag: 'A hátizsák megnyitása',
    focus: 'Váltás a gombok között',
  },
  how: {
    tapCell: 'Koppints a mezőre',
    clickCell: 'Kattints a mezőre',
    noKeys: 'Nem lehet, csak az eszköztár és az oldalsó gombok működnek',
    dragFinger: 'Húzd egy ujjal',
    dragMouse: 'Húzd lenyomott egérgombbal',
    pinch: 'Csípd össze vagy húzd szét két ujjal',
    zoomButtons: 'Használd a nagyítás gombjait a beállításokban',
    holdFinger: {
      one: 'Tartsd nyomva {n} másodpercig',
      other: 'Tartsd nyomva {n} másodpercig',
    },
    holdMouse: {
      one: 'Tartsd nyomva {n} másodpercig, vagy kattints a jobb gombbal',
      other: 'Tartsd nyomva {n} másodpercig, vagy kattints a jobb gombbal',
    },
    shiftEnter: 'A kijelölt gombon nyomd meg a Shift és az Enter billentyűt',
    tapAnywhere: 'Koppints bárhová a térképen',
    clickAnywhere: 'Kattints bárhová a térképen',
    esc: 'Nyomd meg az Esc billentyűt',
    tapOutside: 'Koppints az ablakon kívülre',
    clickOutside: 'Kattints az ablakon kívülre',
    menuButton: 'Koppints a menügombra',
    clickMenuButton: 'Kattints a menügombra',
    escMenu: 'Nyomd meg az Esc billentyűt, amikor nincs mit megszakítani',
    bagButton: 'Koppints a hátizsák gombjára',
    clickBagButton: 'Kattints a hátizsák gombjára',
    menuKey:
      'Nyomd meg a helyi menü billentyűt: megnyitja az utoljára megnézett táskát, újabb lenyomásra bezárja',
    tab: 'Tab és Shift+Tab: váltás a gombok között, Enter vagy szóköz: lenyomás. A füleken a nyílbillentyűk, a Home és az End használható',
  },
  android:
    'Az Android vissza mozdulata vagy gombja úgy működik, mint az Esc, ha a böngésző támogatja. iPhone-on a visszahúzás elhagyja az oldalt.',
  closableWhere:
    'Néhány kérdésre válaszolni kell: ezeket sem a kívülre koppintás, sem az Esc nem zárja be.',
  longPressWhere:
    'Hosszú lenyomásra csak a várakozás, a hátizsák és a gyorsmező gombja, valamint a hátizsákban lévő tárgyak reagálnak.',
  aiming: {
    first:
      'Ha dobófegyver vagy pálca van a gyorsmezőben, koppints rá egyszer a célzáshoz. Ha egy látható ellenség eltalálható, célkereszt jelenik meg a mezőn és az ellenségen.',
    second:
      'Koppints újra a gyorsmezőre, hogy dobj vagy lőj rá, vagy koppints te magad egy mezőre. Célkereszt nélkül ki kell választanod egy mezőt.',
    which:
      'Az utolsó célpont megmarad, amíg el lehet találni. Különben az első eltalálható ellenség lesz a célpont, amely nem mindig a legközelebbi.',
    cancel: 'Az utasítássáv keresztje vagy az Esc megszakítja a célzást.',
  },
  stopping: {
    text: 'A hősöd magától megáll, ha új ellenség kerül a látótérbe, ilyenkor a {button} gombbal mehetsz tovább. A koppintás vagy az Esc is megállítja.',
    rest: 'A pihenéshez tartsd nyomva a {button} gombot. Közben „Zz” látszik a hősöd felett.',
    windows:
      'A játék nem áll meg, amíg egy ablak nyitva van. A hosszú útra indult hős tovább megy, akár le a lépcsőn is, az ablak pedig a megnyitáskori állapotot mutatja.',
  },
  camera: {
    text: 'Húzás vagy kétujjas nagyítás után a nézet nem követi tovább a hősödet, de egy lépés után ismét követi. A térképet két ujjal vagy a beállításokban lévő gombokkal lehet nagyítani.',
  },
  no: {
    bossBar:
      'A főellenségeknek nincs külön életerősávjuk, az övék is a fejük felett van, mint minden szörnyé.',
    turns: 'A hatásoknál nem látszik, hány kör van még hátra.',
    minimap: 'Nincs kistérkép, a körülnézéshez húzd a nézetet.',
    keys: 'Billentyűzettel nem lehet léptetni a hőst, a keresésnek és a várakozásnak sincs betűbillentyűje. Az egérgörgő nem nagyít. A játékvezérlők nem támogatottak.',
    tooltips: 'Ha az egérmutatót egy gomb fölé viszed, nem jelenik meg súgó.',
    scrollback: 'A régi üzenetekhez nem lehet visszagörgetni.',
  },
  windows: {
    intro:
      'Mit jelentenek a számok a hátizsákban, és mi található az egyes ablakokban és menükben.',
  },
  bag: {
    text: 'Az első négy hely a fegyveré, a páncélé és két gyűrűé, az üresek a tárgy körvonalát mutatják. Az utolsó helyen az aranyad van. A nálad lévő tarisznyák, tartók és kulcskarikák új füleket adnak hozzá.',
    hold: 'Tarts nyomva egy gyorsmezőbe tehető tárgyat, hogy az első gyorsmezőbe kerüljön. A hátizsák bezárul.',
  },
  slot: {
    alt: 'Egy tárgy, négy helyén egy-egy számmal.',
    quantity:
      'Darabszám, pálcánál a megmaradt és a legtöbb töltet (kérdőjel, ha ismeretlen), a harmatfiola telítettsége, kulcsnál az emelet, amelyikhez tartozik.',
    strength:
      'A fegyver vagy páncél erőigénye. Kettőspont után pontos érték, és piros, ha túl gyenge vagy. Narancssárgán, kérdőjellel csak az adott fajtára jellemző érték.',
    level:
      'Fejlesztési szint: nulla felett zöld, nulla alatt piros, törött tárgynál narancssárga. Nullánál nem látszik semmi, kivéve, ha tudható, hogy a tárgy átkozott.',
    durability:
      'Három kis négyzet mutatja a tartósságot: minél kevesebb a zöld, annál kopottabb. Nem látszik, amíg a szint ismeretlen.',
    equipped: 'Világosabb háttér: éppen viseled vagy kézben tartod.',
    unidentified: 'Lila: nincs azonosítva.',
    cursed: 'Piros: tudható, hogy átkozott.',
    faded: 'Halvány ikon és számok: most nem választható.',
  },
  item: {
    text: 'A név színe a fejlesztési szintet követi, az alatta lévő sáv a tartósság. A gombok azt mutatják, mit tehetsz, a sárga az, amit a gyorsmező csinál a tárggyal.',
  },
  hero: {
    text: 'Erő, élet, tapasztalat, a gyűjtött arany és a legmélyebb emelet. A második lap a rajtad lévő hatásokat sorolja fel. Innen nyílik meg: {catalogue} és {journal}.',
  },
  catalogue: {
    text: 'Az összes bájital és tekercs. Az ismerteknek látszik a kinézete, és koppintásra megnyílnak. Amelyik nálad van, annál a darabszám is látszik, és innen használható. Az ismeretleneknél kérdőjel és a nevük látszik, és nem nyithatók meg.',
    busy: 'Amíg a hősöd el van foglalva, az innen megnyitott műveletgombok nem csinálnak semmit.',
  },
  journal: {
    text: 'Melyik emeleten vannak a megtalált kutak, alkimista üstök, kertek, szobrok, áldozati tüzek és küldetésadók. Az aktuális emelet ki van emelve. Az elhasznált vagy befejezett bejegyzés eltűnik. A boltok nem szerepelnek benne.',
  },
  examine: {
    text: 'Szörnynél a leírását, az életerejét, a rajta lévő hatásokat és azt látod, mit csinál éppen. A saját hősöd a hős ablakát nyitja meg. Máshol a tárgyról, növényről vagy talajról olvashatsz. A látótéren kívül csak a talajról, a még be nem járt helyek pedig ismeretlenek.',
  },
  wikiLink: {
    text: 'A tárgyról, szörnyről, növényről vagy bizonyos talajfajtákról szóló ablakokban, a katalógusból megnyitottakban is, a címsor jobb végén egy kis szürke Wiki gomb van, ha a wiki foglalkozik az adott dologgal. Új lapon nyitja meg a bejegyzést, a játékod pedig ott marad, ahol volt.',
    unknown:
      'Nem azonosított bájitalnál, tekercsnél, pálcánál vagy gyűrűnél csak az adott fajta oldalát nyitja meg. A ládáknál, síroknál, csontmaradványoknál és a még meg nem talált csapdáknál vagy ajtóknál nincs gomb. A bolt vételi és eladási ablakaiban sincs, az árusított áru vizsgálatakor viszont van.',
  },
  menu: {
    settings: 'Megnyitja a beállításokat.',
    challenges:
      'Megmutatja ennek a játéknak a kihívásait. Csak akkor látszik, ha van bekapcsolt kihívás.',
    wiki: 'Új lapon megnyitja ezt a wikit.',
    start: 'Új játékot indít. Csak a hősöd halála után látszik.',
    rankings: 'Megnyitja a ranglistát. Csak a hősöd halála után látszik.',
    mainMenu: 'Kilép a főmenübe. A játék mentésre kerül.',
    return: 'Bezárja a menüt.',
  },
  settings: {
    inGame: 'A játékon belül:',
    title: 'A főmenüben:',
  },
  set: {
    zoomOut: 'Kisebbre veszi a térképet.',
    defaultZoom: 'Visszaáll a szokásos méretre.',
    zoomIn: 'Nagyobbra veszi a térképet.',
    scaleUp: 'Egy mérettel nagyobbra rajzolja a felületet.',
    immersive: 'Teljes képernyő. Nem szerepel a listában, ha a böngésző nem képes rá.',
    music: 'Zene be vagy ki.',
    sound: 'Hangeffektek be vagy ki.',
    brightness: 'Világosabbá teszi a kazamatát.',
    quickslot: 'Megjeleníti a második gyorsmezőt.',
    language: 'Megváltoztatja a játék nyelvét.',
    agent:
      'Megadja, hogy a böngésződben futó MI láthatja-e és játszhatja-e a játékot. Be van kapcsolva, amíg ki nem kapcsolod.',
  },
  title: {
    text: 'Négy menüpont: {play}, {rankings}, {badges} és {about}. Az egyik felső sarokban van a {settings} gomb, a nyelvválasztó gomb és a {wiki} gomb, amely új lapon nyitja meg ezt a wikit. A másik sarokban lévő nyíl visszavisz az oldal kezdőlapjára.',
  },
  choose: {
    text: 'Koppints egy kasztra a kiválasztásához, majd még egyszer, hogy olvashass róla. Minden kasztnak saját mentése van, és új játék indítása törli azt. A kihívások gombja akkor működik, ha már megnyertél egy játékot. Néhány kasztot előbb fel kell oldani. Amikor először indítasz új játékot, egy történet jelenik meg fekete lapon. Zárd be, hogy belépj a kazamatába.',
  },
  rankings: {
    text: 'A legjobb játékok pontszám szerint, soronként egy, a legutóbbi mögött ragyogással. Koppints egy sorra a számadataiért, a felszereléséért és az abban a játékban szerzett medálokért.',
  },
  badges: {
    text: 'A megszerzett medálok vannak elöl. Koppints egyre, hogy elolvasd, hogyan szerezted. A többi szürke, és nem nyitható meg.',
  },
  pages: {
    back: 'Ezeken az oldalakon a sarokban lévő nyíl és az Esc is visszalép. A főmenüben az Esc csak az ablakokat zárja be.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Bővebben: {page}',
} satisfies WikiTranslation<typeof en>;
