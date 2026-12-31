import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Kio estas ĉiu aĵo sur la ekrano, kaj kio okazas, kiam vi tuŝas ĝin.',
    alt: 'La ekrano de la labirinto kun numeritaj partoj. La suba listo klarigas ĉiun numeron.',
  },
  head: {
    parts: 'La partoj de la ekrano',
    more: 'Montrataj nur kelkfoje',
    icons: 'Trovi laŭ piktogramo',
    marks: 'Markoj sur la mapo',
    numbers: 'Koloroj de ŝvebanta teksto',
    messageColors: 'Koloroj de mesaĝoj',
    tap: 'Tuŝado de la mapo',
    gestures: 'Tuŝekrano',
    mouse: 'Muso',
    keyboard: 'Klavaro',
    aiming: 'Ĵetado kaj pafado el la rapidingo',
    stopping: 'Halto, ripozo kaj daŭrigo',
    camera: 'Movado kaj zomado de la vido',
    notAvailable: 'Mankas en Pixel Dungeon',
    bag: 'Dorsosako',
    itemSlot: 'Nombroj kaj koloroj sur aĵo',
    item: 'Fenestro de aĵo',
    wikiLink: 'La butono “Wiki” en fenestroj',
    gameMenu: 'Menuo de la ludo',
    settings: 'Agordoj',
    title: 'Titola ekrano',
    chooseHero: 'Elekto de heroo',
    rankings: 'Ranglisto',
    badges: 'Ordenoj',
  },
  next: {
    controls: 'Sekva paĝo: {page}',
  },
  name: {
    hero: 'Portreto',
    compass: 'Kompaso',
    level: 'Nivelo',
    experience: 'Spertostrio',
    statusIcons: 'Piktogramoj de efikoj',
    depth: 'Numero de la keletaĝo',
    keys: 'Ŝlosiloj',
    menu: 'Menuo',
    enemies: 'Videblaj malamikoj',
    pickup: 'Kolekti',
    resume: 'Daŭrigi',
    attack: 'Ataki',
    messages: 'Mesaĝoj',
    wait: 'Atendi',
    search: 'Priserĉi',
    examine: 'Ekzameni',
    backpack: 'Dorsosako',
    secondQuickslot: 'Dua rapidingo',
    quickslot: 'Rapidingo',
    busy: 'Okupata',
    prompt: 'Instrukcia strio',
    cancel: 'Nuligi',
    gold: 'Oro',
    banners: 'Grandaj surskriboj kaj avizoj',
    crosshair: 'Celkruco',
    asleep: 'Dormanta',
    alert: 'Rimarkis vin',
    targetHealth: 'Sanostrio super kapo',
    searched: 'Priserĉita ĉelo',
    fog: 'Nigraj kaj malheligitaj ĉeloj',
    'tab-backpack': 'Langeto de la dorsosako',
    'tab-seeds': 'Langeto de la semosaketo',
    'tab-scrolls': 'Langeto de la skribrulaĵujo',
    'tab-wands': 'Langeto de la vergujo',
    'tab-keys': 'Langeto de la ŝlosilringo',
    'journal-depth': 'Keletaĝo en la taglibro',
    'title-settings': 'Agordoj en la titola ekrano',
    exit: 'Reiro aŭ eliro',
    'challenges-off': 'Defioj, neniu ŝaltita',
    'challenges-on': 'Defioj, iuj ŝaltitaj',
    starving: 'Malsatega',
  },
  part: {
    hero: 'La nuna aspekto de via heroo; ĝi ŝanĝiĝas laŭ la defendaĵo. La portreto ruĝiĝas kaj gutas, kiam la sano estas tre malalta. Tuŝu la portreton por malfermi la fenestron de la heroo.',
    compass:
      'Montras de la mezo de la vido al la ŝtuparo malsupren. Ĝi aperas, post kiam vi vidis la ŝtuparon aŭ skribrulaĵo de magia mapado malkaŝis ĝin.',
    level: 'La nivelo de via heroo.',
    experience: 'La maldika linio laŭ la supra rando. Kiam ĝi estas plena, vi pliniveliĝas.',
    health: 'Via sano. Ĝi ne havas nombron; la nombro estas en la fenestro de la heroo.',
    statusIcons:
      'Kio nun efikas al via heroo. Ne estas montrate, kiom da tempo restas. La nomojn vi trovas en la paĝo “{tab}” de la fenestro de la heroo.',
    depth: 'La keletaĝo, en kiu vi estas.',
    keys: 'Kiom da feraj ŝlosiloj por ĉi tiu keletaĝo vi portas. Aliaj ŝlosiloj ne estas kalkulataj ĉi tie; rigardu en la dorsosakon.',
    menu: 'Malfermas la menuon de la ludo.',
    enemies:
      'Kiom da malamikoj vi vidas, ankaŭ dormantajn. Ĉiu tuŝo movas la vidon al la sekva malamiko kaj metas sanostrion super ĝi; tuŝo, kiam ĝi jam havas la strion, forigas la strion.',
    pickup: 'Io estas sub viaj piedoj. Tuŝu por kolekti aŭ malfermi ĝin.',
    resume:
      'Aperas, kiam la ludo haltigis vian heroon, ekzemple ĉar nova malamiko aperis en via vidkampo. Tuŝu por daŭrigi. Se vi mem haltigis la heroon per tuŝo, la butono ne aperas.',
    attack:
      'Atakas la montratan monstron, kiu staras apud via heroo. Se pluraj staras apud vi, unu estas elektata hazarde; ĝi restas, ĝis ĝi foriras de via flanko aŭ vi trafas alian.',
    messages:
      'Kio ĵus okazis. Novaj linioj elpuŝas la malnovajn, kaj vi ne povas rulumi reen. La bildo montras neniun mesaĝon.',
    wait: 'Tuŝu por lasi pasi unu temperon. Tenu premata por ripozi, ĝis via sano estas plena, vi estas malsatega, vi estas vundita aŭ nova malamiko aperas en via vidkampo.',
    search: {
      one: 'Priserĉas la ĉirkaŭaĵon de via heroo por trovi kaŝitajn pordojn, kaptilojn kaj objektojn. Kio estas en la atingo kaj en via vidkampo, tion vi ĉiam trovas. Tio daŭras almenaŭ {n} temperon.',
      other:
        'Priserĉas la ĉirkaŭaĵon de via heroo por trovi kaŝitajn pordojn, kaptilojn kaj objektojn. Kio estas en la atingo kaj en via vidkampo, tion vi ĉiam trovas. Tio daŭras almenaŭ {n} temperojn.',
    },
    examine: 'Tuŝu ĝin, poste ĉelon, por legi, kio estas tie. Tio daŭras neniun temperon.',
    backpack:
      'Tuŝu por malfermi la dorsosakon. Tenu premata por malfermi la katalogon de eliksiroj kaj skribrulaĵoj.',
    secondQuickslot:
      'Ŝaltu ĝin en la agordoj ene de la ludo. Se ĝi restas malplena, ĝi estas denove malŝaltita, post kiam vi forlasas la ludon kaj daŭrigas ĝin.',
    quickslot:
      'Uzas la aĵon en ĝi. Kiam ĝi estas malplena aŭ elĉerpita, tuŝo lasas vin elekti aĵon. Tenu premata por ŝanĝi ĝin.',
    busy: 'Turniĝantaj punktoj sub la portreto signifas, ke via heroo estas okupata; la ilobreto estas malheligita kaj ne reagas.',
    prompt: 'Aperas, kiam vi devas elekti ĉelon, kaj diras, por kio. La kruco nuligas.',
    gold: 'Kiam via oro ŝanĝiĝas, la kvanto aperas por momento super la butono de la dorsosako. La aĵoj, kiujn vi kolektas, flugas en tiun butonon.',
    banners:
      'Grandaj surskriboj anoncas venkitan ĉefmonstron kaj la finon de la ludo, kaj sub la surskribo pri la fino estas butono por komenci novan ludon. Surskribo aperas ankaŭ, kiam vi gajnas ordenon. Malsukcesa konservado estas anoncata sub la statostrio.',
  },
  mark: {
    asleep: 'Super monstro: ĝi dormas. Super via heroo: ripozo.',
    alert:
      'La monstro ĵus rimarkis ion: ĝi vidis vian heroon aŭ estis allogita de bruo. La marko malaperas, kiam la monstro agas.',
    targetHealth:
      'La verda parto estas la restanta sano. La strio aperas sur la monstro, kiun vi trafis de proksime, al kiu vi ĵetis aŭ pafis, aŭ kiun vi elektis per la butono de malamikoj. Nur unu monstro havas ĝin samtempe.',
    crosshair: 'La rapidingo celas ĉi tiun monstron.',
    searched: 'La ĉeloj, kiujn vi ĵus priserĉis, ekbrilas blue.',
    fog: 'Nigra: ne vizitita kaj nekonata. Malheligita: vizitita, sed ekster via vidkampo, kaj la monstroj tie ne estas montrataj. Malheligita kaj blueta: ne vizitita, sed malkaŝita de skribrulaĵo de magia mapado.',
    noLost:
      'Ne ekzistas marko por monstro, kiu perdis vian spuron. Uzu la butonon {button} por vidi, kion ĝi faras.',
  },
  numbers: {
    intro: 'Teksto, kiu leviĝas super kapo:',
  },
  floating: {
    default: 'Blanka: atendado kaj priserĉado.',
    positive: 'Verda: resaniĝo, sperto, nova nivelo kaj bonaj efikoj.',
    neutral: 'Flava: evitita aŭ sorbita atako, kaj kolektita oro.',
    warning:
      'Oranĝa: damaĝo, post kiu restas pli ol duono de la sano. La koloro diras, kiom restas, ne kiom forta estis la bato.',
    negative: 'Ruĝa: damaĝo, post kiu restas duono de la sano aŭ malpli, kaj malbonaj efikoj.',
  },
  log: {
    info: 'Blanka: ordinara evento.',
    positive: 'Verda: io bona.',
    warning: 'Oranĝa: averto.',
    negative: 'Ruĝa: io malbona.',
    highlight: 'Flava: io atentinda.',
  },
  controls: {
    intro: 'Kiel fari aferojn per tuŝado, per muso kaj per klavaro.',
  },
  tap: {
    intro: 'Tuŝu aŭ klaku ĉelon. La unua taŭga linio decidas, kion faras via heroo:',
    pot: 'Alĥemia kuirpoto: se vi vidas ĝin, tuj elektu semon por kuiri; alie la heroo unue iras al ĝi.',
    char: 'Kreaĵo, kiun vi vidas: la heroo atakas monstron, aŭ aliras kaj alparolas taskodonanton aŭ komerciston.',
    heap: 'Aĵo, kiun vi vidas: la heroo iras tien kaj kolektas, aĉetas aŭ malfermas ĝin, eĉ se ĝi estas sub viaj piedoj.',
    door: 'Ŝlosita pordo: la heroo iras tien kaj malŝlosas ĝin.',
    stairs:
      'Ŝtuparo: la heroo iras tien kaj supreniras aŭ malsupreniras sen plia demando. La ŝtuparo supren en la unua keletaĝo ellasas vin nur, se vi portas la amuleton.',
    else: 'Ĉio alia: la heroo iras tien. Vi ne povas atingi nigrajn, nekonatajn ĉelojn. Ĉe apuda abismo vi unue ricevas la demandon, ĉu vi volas salti.',
    busy: 'Dum via heroo jam faras ion, tuŝo ie ajn nur haltigas la heroon.',
  },
  col: {
    want: 'Celo',
    how: 'Maniero',
  },
  want: {
    walk: 'Marŝi, ataki, kolekti, malfermi',
    pan: 'Movi la vidon',
    zoom: 'Zomi la mapon',
    hold: 'Longe premi butonon',
    stop: 'Haltigi vian heroon',
    close: 'Fermi fenestron',
    menu: 'Malfermi la menuon',
    bag: 'Malfermi la dorsosakon',
    focus: 'Moviĝi inter butonoj',
  },
  how: {
    tapCell: 'Tuŝu la ĉelon',
    clickCell: 'Klaku la ĉelon',
    noKeys: 'Ne eblas; funkcias nur la ilobreto kaj la flankaj butonoj',
    dragFinger: 'Trenu per unu fingro',
    dragMouse: 'Trenu kun la musbutono premata',
    pinch: 'Pinĉu per du fingroj',
    zoomButtons: 'Uzu la zomajn butonojn en la agordoj',
    holdFinger: {
      one: 'Tenu premata dum {n} sekundo',
      other: 'Tenu premata dum {n} sekundoj',
    },
    holdMouse: {
      one: 'Tenu premata dum {n} sekundo, aŭ dekstre klaku',
      other: 'Tenu premata dum {n} sekundoj, aŭ dekstre klaku',
    },
    shiftEnter: 'Kun la fokuso sur la butono, premu Shift kaj Enter',
    tapAnywhere: 'Tuŝu ie ajn sur la mapo',
    clickAnywhere: 'Klaku ie ajn sur la mapo',
    esc: 'Premu Esc',
    tapOutside: 'Tuŝu ekster ĝi',
    clickOutside: 'Klaku ekster ĝi',
    menuButton: 'Tuŝu la butonon de la menuo',
    clickMenuButton: 'Klaku la butonon de la menuo',
    escMenu: 'Premu Esc, kiam estas nenio por nuligi',
    bagButton: 'Tuŝu la butonon de la dorsosako',
    clickBagButton: 'Klaku la butonon de la dorsosako',
    menuKey:
      'Premu la klavon de kunteksta menuo; ĝi malfermas la sakon, kiun vi rigardis laste, kaj nova premo fermas ĝin',
    tab: 'Tab kaj Shift kun Tab; Enter aŭ spacoklavo premas. En langetoj uzu la sagoklavojn, Home kaj End',
  },
  android:
    'La reira gesto aŭ butono de Android funkcias kiel Esc, se la retumilo subtenas tion. Sur iPhone la reira ŝovo per fingro forlasas la paĝon.',
  closableWhere:
    'Kelkaj demandoj postulas respondon: tuŝo ekster ili aŭ premo de Esc ne fermas ilin.',
  longPressWhere:
    'Longan premon havas nur la butonoj de atendado, dorsosako kaj rapidingo, kaj la aĵoj en la dorsosako.',
  aiming: {
    first:
      'Kun ĵetarmilo aŭ vergo en la rapidingo, tuŝu ĝin unufoje por celi. Se videbla malamiko estas trafebla, celkruco aperas sur la ingo kaj sur tiu malamiko.',
    second:
      'Tuŝu la ingon denove por ĵeti aŭ pafi al ĝi, aŭ mem tuŝu ĉelon. Sen celkruco vi devas elekti ĉelon.',
    which:
      'La lasta celo estas konservata, dum ĝi ankoraŭ estas trafebla; alie la celo estas la unua trafebla malamiko, ne ĉiam la plej proksima.',
    cancel: 'La kruco sur la instrukcia strio, aŭ Esc, nuligas la celadon.',
  },
  stopping: {
    text: 'Via heroo mem haltas, kiam nova malamiko aperas en via vidkampo; la butono {button} tiam daŭrigas la agon. Ankaŭ tuŝo aŭ Esc haltigas la heroon.',
    rest: 'Por ripozi, tenu la butonon {button} premata. Dume “Zz” videblas super via heroo.',
    windows:
      'La ludo ne paŭzas, dum fenestro estas malfermita. Heroo, kiu marŝas longan vojon, plu iras, eĉ malsupren laŭ la ŝtuparo, kaj la fenestro montras la aferojn tiaj, kiaj ili estis, kiam ĝi malfermiĝis.',
  },
  camera: {
    text: 'Post kiam vi trenis la vidon aŭ zomis per du fingroj, la vido ĉesas sekvi vian heroon; unu paŝo igas ĝin denove sekvi. Vi povas zomi la mapon per du fingroj aŭ per la butonoj en la agordoj.',
  },
  no: {
    bossBar:
      'Ĉefmonstroj ne havas propran sanostrion; ilia strio estas super la kapo, kiel ĉe ĉiu monstro.',
    turns: 'La efikoj ne montras, kiom da temperoj restas.',
    minimap: 'Ne ekzistas mapeto; trenu la vidon por ĉirkaŭrigardi.',
    keys: 'Per la klavaro vi ne povas marŝigi vian heroon, kaj neniu litera klavo priserĉas aŭ atendas. La musrado ne zomas. Ludregiloj ne estas subtenataj.',
    tooltips: 'Ŝvebo de la muso super butono ne montras klarigon.',
    scrollback: 'Vi ne povas rulumi reen al malnovaj mesaĝoj.',
  },
  windows: {
    intro: 'Kion signifas la nombroj en la dorsosako, kaj kion enhavas ĉiu fenestro kaj menuo.',
  },
  bag: {
    text: 'La unuaj kvar lokoj estas por armilo, defendaĵo kaj du ringoj; malplenaj lokoj montras sian formon. La lasta loko estas via oro. La saketoj, ujoj kaj ŝlosilringoj, kiujn vi posedas, aldonas langetojn.',
    hold: 'Tenu premata aĵon, kiun oni povas meti en la rapidingon, por meti ĝin en la unuan ingon; la dorsosako fermiĝas.',
  },
  slot: {
    alt: 'Aĵo kun numero ĉe ĉiu el kvar lokoj.',
    quantity:
      'Kvanto; restantaj kaj maksimumaj ŝargoj de vergo (demandosigno, se ili estas nekonataj); kiom plena estas la rosflakono; la keletaĝo, al kiu apartenas ŝlosilo.',
    strength:
      'La povo-postulo de armilo aŭ defendaĵo. Post dupunkto ĝi estas preciza, kaj ruĝa, kiam vi estas tro malforta; oranĝa kun demandosigno, ĝi estas nur la kutima por tiu speco.',
    level:
      'Nivelo de plibonigo: verda super nulo, ruĝa sub nulo, oranĝa, kiam la aĵo estas rompita. Ĉe nulo nenio estas montrata, krom se oni scias, ke la aĵo estas malbenita.',
    durability:
      'Tri kvadratetoj montras la fortikecon: ju malpli da verdaj, des pli eluzita. Ili ne estas desegnataj, dum la nivelo estas nekonata.',
    equipped: 'Pli hela fono: vi portas ĝin.',
    unidentified: 'Purpura: ne identigita.',
    cursed: 'Ruĝa: oni scias, ke ĝi estas malbenita.',
    faded: 'Palaj piktogramo kaj nombroj: ĝi ne estas elektebla nun.',
  },
  item: {
    text: 'La nomo havas la koloron de la nivelo de plibonigo, kaj la strio sub ĝi estas la fortikeco. La butonoj estas tio, kion vi povas fari; la flava estas tio, kion la rapidingo faras per la aĵo.',
  },
  hero: {
    text: 'Povo, sano, sperto, kolektita oro kaj plej profunda keletaĝo; dua paĝo listigas viajn efikojn. De ĉi tie vi malfermas la fenestrojn “{catalogue}” kaj “{journal}”.',
  },
  catalogue: {
    text: 'Ĉiuj eliksiroj kaj skribrulaĵoj. La konataj montras sian aspekton kaj malfermiĝas per tuŝo; tiuj, kiujn vi portas, montras la kvanton, kaj vi povas uzi ilin de ĉi tie. La nekonataj montras demandosignon kun sia nomo, kaj vi ne povas malfermi ilin.',
    busy: 'Dum via heroo estas okupata, la butonoj de agoj en fenestroj, kiujn vi malfermis el la katalogo, faras nenion.',
  },
  journal: {
    text: 'En kiu keletaĝo estas la putoj, alĥemiaj kuirpotoj, ĝardenoj, statuoj, oferaj fajroj kaj taskodonantoj, kiujn vi trovis; la nuna keletaĝo estas emfazita. Ero malaperas, kiam ĝi estas elĉerpita aŭ finita. Vendejoj ne estas listigitaj.',
  },
  examine: {
    text: 'Monstro montras sian priskribon, sanon, efikojn kaj tion, kion ĝi faras nun. Via propra heroo malfermas la fenestron de la heroo. Aliloke vi legas pri la aĵo, planto aŭ tero. Pri loko ekster via vidkampo estas priskribata nur la tero, kaj nevizititaj lokoj estas nekonataj.',
  },
  wikiLink: {
    text: 'La fenestroj pri aĵo, monstro, planto aŭ iuj specoj de tero, ankaŭ tiuj, kiujn vi malfermas el la katalogo, havas malgrandan grizan butonon “Wiki” ĉe la dekstra fino de la titola linio, kiam la Vikio priskribas tiun aferon. Ĝi malfermas la koncernan artikolon en nova langeto; via ludo restas, kie ĝi estas.',
    unknown:
      'Por eliksiro, skribrulaĵo, vergo aŭ ringo, kiun vi ne identigis, ĝi nur malfermas la paĝon pri tiu speco. Kofroj, tomboj, skeletaj restaĵoj, kaj kaptiloj aŭ pordoj, kiujn vi ne trovis, ne havas butonon. Ankaŭ la fenestroj de aĉeto kaj vendo en vendejo ne havas ĝin; ekzameno de vendataj varoj ja montras ĝin.',
  },
  menu: {
    settings: 'Malfermas la agordojn.',
    challenges: 'Montras la defiojn de ĉi tiu ludo; ĝi estas tie nur, kiam iuj estas ŝaltitaj.',
    wiki: 'Malfermas ĉi tiun Vikion en nova langeto.',
    start: 'Ekigas novan ludon; nur post la morto de via heroo.',
    rankings: 'Malfermas la rangliston; nur post la morto de via heroo.',
    mainMenu: 'Eliras al la titola ekrano. La ludo estas konservata.',
    return: 'Fermas la menuon.',
  },
  settings: {
    inGame: 'Ene de la ludo:',
    title: 'En la titola ekrano:',
  },
  set: {
    zoomOut: 'Malgrandigas la mapon.',
    defaultZoom: 'Revenas al la kutima grandeco.',
    zoomIn: 'Pligrandigas la mapon.',
    scaleUp: 'Pligrandigas la interfacon je unu grado.',
    immersive: 'Plena ekrano. Ne listigita, kiam la retumilo ne povas fari tion.',
    music: 'Ŝaltas aŭ malŝaltas la muzikon.',
    sound: 'Ŝaltas aŭ malŝaltas la sonefektojn.',
    brightness: 'Heligas la labirinton.',
    quickslot: 'Montras la duan rapidingon.',
    language: 'Ŝanĝas la lingvon de la ludo.',
    agent: 'Ĉu AI en via retumilo rajtas vidi kaj ludi la ludon. Ŝaltita, ĝis vi malŝaltos ĝin.',
  },
  title: {
    text: 'Kvar eroj: {play}, {rankings}, {badges} kaj {about}. La butono {settings}, la lingva butono kaj la butono {wiki}, kiu malfermas ĉi tiun Vikion en nova langeto, estas en unu supra angulo, kaj la sago en la alia revenigas vin al la hejmpaĝo de la retejo.',
  },
  choose: {
    text: 'Tuŝu klason por elekti ĝin, kaj tuŝu ĝin denove por legi pri ĝi. Ĉiu klaso havas sian propran konservitan ludon, kaj komenco de nova ludo forviŝas ĝin. La butono de defioj funkcias, post kiam vi venkis en ludo. Kelkajn klasojn vi devas unue malŝlosi. Kiam vi la unuan fojon komencas novan ludon, rakonto aperas sur nigra fono; fermu ĝin por eniri la labirinton.',
  },
  rankings: {
    text: 'La plej bonaj ludoj laŭ poentaro, po unu linio, kun brilo malantaŭ la plej nova. Tuŝu linion por vidi ĝiajn nombrojn, ekipaĵon kaj la ordenojn gajnitajn en ĝi.',
  },
  badges: {
    text: 'La ordenoj, kiujn vi havas, estas unue; tuŝu unu por legi, kiel vi gajnis ĝin. La aliaj estas grizaj, kaj vi ne povas malfermi ilin.',
  },
  pages: {
    back: 'En ĉi tiuj ekranoj la sago en la angulo kondukas vin reen, kaj same Esc. En la titola ekrano Esc nur fermas fenestrojn.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Pli: {page}',
} satisfies WikiTranslation<typeof en>;
