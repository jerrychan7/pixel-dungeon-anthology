import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'La ciferoj pri ĉambroj kaj tutaj ludoj venas el {runs} generitaj ludoj; ŝanco en keletaĝo signifas la ŝancon de almenaŭ unu. Kalkulataj estas la aĵoj en ĉambroj, sur la tero kaj en vendejoj, sed ne la faligaĵoj de monstroj, la trovoj en alta herbo nek la armilo, kiun tenas vivigita statuo.',
  region: {
    '5': 'Kloakaro',
    '10': 'Malliberejo',
    '15': 'Kavernoj',
    '20': 'Gnoma Metropolo',
    '26': 'Demonaj Haloj',
  },
  bossFloor: 'Ĉefmonstra keletaĝo: {boss}',
  shopFloor: 'En ĉi tiu keletaĝo estas vendejo.',
  lastFloor: 'La lasta keletaĝo. Neniuj monstroj.',
  monsters: 'Monstroj',
  startCount: 'Nombro de monstroj',
  variant:
    'Nova monstro, kiu anstataŭas mortigitan, havas ŝancon de {chance} esti malofta varianto.',
  always: 'Ĉiam en ĉi tiu keletaĝo:',
  maybe: 'Disdonataj laŭ la reguloj de generado. Hazardaj aĵoj kaj vendejoj ne estas kalkulataj.',
  food: 'Ĉiu ordinara etaĝo ricevas porcion de manĝaĵo aŭ pasteĉon (en la defio “Je fasto” anstataŭe oron); la etaĝoj de ĉefmonstroj ne.',
  people: 'Roluloj:',
  feeling: {
    CHASM: 'Abisma keletaĝo',
    WATER: 'Inundita keletaĝo',
    GRASS: 'Herboplena keletaĝo',
  },
  feelings:
    'Krom en la unua keletaĝo kaj en la ĉefmonstraj keletaĝoj, ĉiu el la jenaj specialaj formoj havas ŝancon de {chance} aperi (la abisma neniam aperas tuj antaŭ ĉefmonstra keletaĝo; en la keletaĝo {depth} efikas nur la abisma):',
  view: 'Vidatingo',
  viewCells: { one: '{n} ĉelo', other: '{n} ĉeloj' },
  sale: 'Vendataj aĵoj',
  item: 'Aĵo',
  saleRandom:
    'Ankaŭ hazardaj eliksiroj ×{potions} kaj hazardaj skribrulaĵoj ×{scrolls}. Neidentigitaj: eliksiro {potion}, skribrulaĵo {scroll}. Post identigo la prezo dependas de la speco: eliksiroj {potionKnown}, skribrulaĵoj {scrollKnown}.',
  traps: 'Kaptiloj kaj tereno',
  trapsIntro:
    'La plimulto de la kaptiloj komence estas kaŝitaj. Kaptilo funkcias unufoje. Flugantaj kreaĵoj ne aktivigas kaptilojn, kaj monstroj ne aktivigas la kaŝitajn. Aĵo ĵetita sur kaptilon aktivigas ĝin.',
  trap: {
    ToxicTrap:
      'Ellasas toksan gason, kiu disvastiĝas kaj en ĉiu tempero damaĝas ĉiun en ĝi, kiu ne estas imuna. La damaĝo kreskas kun la maksimuma sano kaj la keletaĝo. Fermita pordo haltigas la gason.',
    FireTrap: 'Ekbruligas fajron. Ĉiu en ĝi brulas dum maksimume {turns} temperoj.',
    ParalyticTrap:
      'Ellasas paralizan gason. Ĉiu en ĝi, kiu ne estas imuna, paraliziĝas; ĉiu tempero en la gaso renovigas la paralizon por {turns} temperoj.',
    PoisonTrap: 'Venenas tiun, kiu paŝas sur ĝin.',
    AlarmTrap:
      'Vekas la monstrojn de la keletaĝo kaj altiras ilin al la kaptilo. Vivigitaj statuoj restas surloke.',
    LightningTrap: 'Forprenas {share} de via nuna sano. Ĉiu via neplena vergo ricevas unu ŝargon.',
    GrippingTrap:
      'Kaŭzas sangadon kaj kripligas por {turns} temperoj. Defendaĵo malpliigas la sangadon.',
    SummoningTrap:
      'Alvokas monstrojn ĉirkaŭ la kaptilon: {counts}. En ĉefmonstraj keletaĝoj ĝi faras nenion.',
  },
  gasNote:
    'Laŭ keletaĝo: damaĝo de toksa gaso en unu tempero (por batalisto, kies nivelo egalas al la numero de la keletaĝo), temperoj de veneno kaj sangado sen defendaĵo.',
  chasm:
    'Heroo, kiu falas, alvenas en la sekvan keletaĝon, perdas {share} de la maksimuma sano kaj estas kripligita. Falintaj monstroj simple malaperas.',
  highGrass:
    'Fariĝas herbo, kiam iu paŝas sur ĝin aŭ aĵo falas sur ĝin. Ŝanco de semo: {seed}; de rosero: {dew}. {ring} altigas ambaŭ; tia ringo kun nivelo sub nulo nuligas ilin, same kiel la defio “Senfrukta tero”. Gardistino ĉi tie ricevas ankaŭ ŝelhaŭton.',
  roomsNote:
    'Jen la specialaj ĉambroj. Keletaĝo povas havi plurajn; ĉiu speco aperas maksimume unufoje en keletaĝo.',
  room: {
    SHOP: 'La komercisto vendas varojn dismetitajn sur la planko kaj aĉetas viajn aĵojn.',
    BLACKSMITH:
      'La forĝejo, ĉirkaŭita de fajraj kaptiloj, kun armiloj aŭ defendaĵoj kuŝantaj ĉirkaŭe.',
    TREASURY:
      'Oro ĉirkaŭ statuo. En {chest} de la orĉambroj ĝi estas en kofroj, kaj tiam unu el ili ĉiam estas imitulo.',
    ARMORY: 'Armiloj, defendaĵoj aŭ bomboj.',
    LIBRARY: 'Libroŝrankoj, statuoj kaj skribrulaĵoj.',
    LABORATORY: 'Alĥemia kuirpoto kaj eliksiroj.',
    VAULT:
      'Vergo aŭ ringo. Sur piedestalo, en ŝlosita kofro aŭ kiel elekto de unu el du kristalaj kofroj: ĉiu el la tri eblecoj havas ŝancon de {each}.',
    TRAPS:
      'Inter vi kaj la premio estas toks-gasaj kaptiloj ({toxic}), paraliz-gasaj kaptiloj ({paralytic}) aŭ abismo ({chasm}); en la keletaĝo antaŭ ĉefmonstro alvokaj kaptiloj anstataŭas la abismon. La premio havas ŝancon de {chest} esti en kofro.',
    STORAGE: 'Diversaj provizoj.',
    MAGIC_WELL: 'Puto kun unu el tri magiaj akvoj. Ĝi funkcias unufoje.',
    GARDEN:
      'Alta herbo. En {jar} de la ĝardenoj troviĝas {honeypot}, en la ceteraj kreskas vegetaĵoj: {sungrass}.',
    CRYPT: 'Tombo kun defendaĵo. Kiam oni malfermas ĝin, aperas unu aŭ pluraj monstroj: {wraith}.',
    STATUE:
      'Vico de statuoj kaj vivigita statuo, kiu gardas sian armilon. Mortigu ĝin por ricevi la armilon.',
    POOL: 'Inundita ĉambro kun piranjegoj kaj premio sur piedestalo ĉe la malproksima flanko. La premio havas ŝancon de {chest} esti en kofro.',
    RAT_KING: 'La kofroj, kiujn amasigis la Ratreĝo. Unu el ili estas imitulo.',
    WEAK_FLOOR:
      'Proksimume duono estas abismo. Se vi saltas aŭ falas ĉi tie, vi kutime alvenas en fosaĵon en la sekva keletaĝo.',
    PIT: 'Tien vi alvenas, kiam vi falas tra kaduka planko. La skeletaj restaĵoj enhavas la ŝlosilon kaj iom da predo; se io el tio estas malbenita, eliras fifantomo.',
    ALTAR:
      'Ofera fajro sur platformo ĉirkaŭita de abismo (de alta herbo en la keletaĝo antaŭ ĉefmonstro). Kreaĵo, kiu paŝas en la fajron, ricevas markon; morto kun la marko estas ofero. Sufiĉe da oferoj alportas rekompencon.',
  },
  door: {
    LOCKED: 'Ŝlosita pordo.',
    BARRICADE: 'La pordejon baras barikado aŭ libroŝranko.',
    HIDDEN: 'Kaŝita pordo; priserĉu por trovi ĝin.',
    PLAIN: 'Ordinara pordo, eble kaŝita.',
    OPEN: 'Ordinara pordo, neniam kaŝita.',
    ALTAR: 'Pordo estas nur, kiam apude estas ordinara ĉambro ({chance}); ĝi povas esti kaŝita.',
    PIT: 'Ŝlosita de ekstere. {key} estas en la skeletaj restaĵoj interne, por ke tiu, kiu falis tien, povu eliri.',
  },
  provided: 'En ĉi tiu keletaĝo estas ankaŭ {item}.',
  vaultKey: 'Por la kofroj necesas ankaŭ {key}; ĝi troviĝas en ĉi tiu keletaĝo.',
  floorsSeen: 'Keletaĝoj {floors}, en ĉiu {chance}; almenaŭ unufoje en ludo: {game}.',
  contents: 'Enhavo',
  kindColumn: 'Speco',
  inRoom: 'En la ĉambro',
  kind: {
    weapons: 'Armiloj',
    armor: 'Defendaĵoj',
    potions: 'Eliksiroj',
    scrolls: 'Skribrulaĵoj',
    wands: 'Vergoj',
    rings: 'Ringoj',
    food: 'Manĝaĵoj',
  },
  piles: 'Amasoj de aĵoj: {count}.',
  creatures: 'Interne:',
  count: 'Nombro: {count}.',
  containers: 'Ujoj:',
  heap: {
    CHEST: 'Kofro',
    MIMIC: 'Imitulo',
    TOMB: 'Tombo',
    SKELETON: 'Skeletaj restaĵoj',
    LOCKED_CHEST: 'Ŝlosita kofro',
    CRYSTAL_CHEST: 'Kristalaj kofroj',
  },
  water: {
    health:
      'Se vi trinkas: la sano pleniĝas, veneno, kripligo, senfortigo kaj sangado finiĝas, la surmetitaj aĵoj senmalbeniĝas kaj la malsato malaperas. Se vi ĵetas en la puton la aĵon {vial}, ĝi pleniĝas.',
    awareness:
      'Se vi trinkas: viaj surmetitaj armilo, defendaĵo kaj ringoj identiĝas, vi ekscias, kiuj aĵoj en via dorsosako estas malbenitaj, la sekretoj de la keletaĝo malkaŝiĝas, kaj dum {turns} temperoj vi perceptas aĵojn. Aĵo ĵetita en la puton identiĝas.',
    transmutation:
      'Se vi trinkas: via heroo estas alivestita dum {turns} temperoj. Aĵo ĵetita en la puton ŝanĝiĝas en alian de la sama speco: armilo, skribrulaĵo, eliksiro, ringo, vergo aŭ semo. Plibonigoj restas (vergo ne konservas negativan nivelon).',
  },
  swapColumn: 'Enĵetaĵo',
  resultColumn: 'Ricevaĵo',
  swapNote:
    '{sword} kaj ĵetarmiloj ne ŝanĝiĝas. {upgrade} kaj {enchant} transformiĝas unu en la alian; {strength} fariĝas {might}.',
  altarNeed: 'Oferenda sperto',
  altarWorth:
    'Ĉiu oferita monstro valoras sian sperton multiplikitan per {times}. Kiam via nivelo estas tro alta, por ke ĝi donu al vi sperton, ĝi valoras nenion. La marko daŭras {turns} temperojn kaj renoviĝas, dum la markito restas en la fajro, kaj dum io staras en la fajro, la aliaj monstroj venas al ĝi. Ankaŭ la heroo estas kalkulata kiel ofero, se la heroo mortas kun la marko.',
  altarReward: 'Rekompenco: {item}.',
  altarMark:
    'Vi ricevas la markon, starante en la fajro, kaj markita heroo transdonas ĝin al ĉiu, kiun la heroo trafas per proksimbatala atako (ankaŭ per nudaj manoj) aŭ per ĵetarmilo, sed ne per pafo de vergo. Vidu: {mark}.',
  altarAfter:
    'Post la rekompenco la fajro estingiĝas kaj markas neniun plu. La ankoraŭ daŭrantaj markoj plu efikas: por ĉiu markita monstro, kiu mortas kaj ankoraŭ donas al vi sperton, aperas unu plia aĵo: {item}. Se post la rekompenco vi enlegas konservitan ludon aŭ forlasas la keletaĝon, posta skribrulaĵo ne plu falas ĉi tien kaj kutime ne estas atingebla.',
  respawnTitle: 'Novaj monstroj kaj nokto',
  respawn:
    'Ĉiujn {day} temperojn la labirinto kontrolas la keletaĝon: se estas malpli da monstroj ol la limo, aperas unu plia en ordinara ĉambro, ekster via vidkampo, kaj vagas. La limo estas elektata denove ĉe ĉiu kontrolo el la sama intervalo kiel la nombro de monstroj de la keletaĝo. Ankaŭ la monstroj en specialaj ĉambroj kaj la roluloj estas kalkulataj en ĝi.',
  respawnNone: 'En la keletaĝoj {floors} ne aperas novaj monstroj.',
  night:
    'Ĉu estas nokto, tio estas decidata ĉiufoje, kiam vi eniras keletaĝon, ankaŭ kiam vi daŭrigas konservitan ludon: estas nokto, se la horloĝo de via aparato montras tempon antaŭ la horo {hour} matene, kaj tiel restas, dum vi estas en tiu keletaĝo. Nokte la kontrolo okazas ĉiujn {night} temperojn, vi ricevas averton, kiam vi eniras keletaĝon sen ĉefmonstro, mortigoj kalkuliĝas ankaŭ por unu el la ordenoj, kaj la surtero, al kiu vi revenas, estas montrata nokte.',
  respawnAmulet:
    'Kiam vi havas la aĵon {amulet}, la nokta intertempo validas je ĉiu horo, kaj novaj monstroj iras al la loko, kie vi estas.',
  torch: 'Ekbruligita torĉo altigas vian vidatingon al almenaŭ {cells} ĉeloj.',
  usualView:
    'Sen la defio “{challenge}” la vidatingo en la plimulto de la keletaĝoj estas {cells} ĉeloj; ĉe la keletaĝoj, kie ĝi estas pli mallonga, tio estas menciita.',
  questSure: '{npc} aperas en unu el la keletaĝoj {floors}, unufoje en ludo.',
  questMostly:
    '{npc} aperas maksimume en unu el la keletaĝoj {floors}; tiu rolulo ĉeestas en {chance} de la ludoj.',
  noSpawn:
    'Ĉi tiu keletaĝo ne ricevas la manĝaĵojn kaj aliajn aĵojn, kiujn ricevas ordinara keletaĝo. Tiuj, kiuj devus aperi ĉi tie, perdiĝas.',
  floorsMostly: 'Multe pli ofta en la keletaĝoj {floors}: {chance}.',
  goods: 'La varoj kaj prezoj estas listigitaj ĉe ĉiu keletaĝo kun vendejo: {floors}.',
  dewVial: '{item}: precize unu en ĉiu ludo, en unu el la keletaĝoj {floors}.',
  bossExit: 'La elirejo estas ŝlosita; la ĉefmonstro faligas la aĵon {key}, kiu malŝlosas ĝin.',
  priceHead: 'Prezo (neidentigita / identigita)',
  mustHave:
    'Provizejoj, fosaĵoj, kaptilĉambroj kaj lagetoj povas enhavi aĵojn, kiujn la keletaĝo devas ricevi (ŝlosilojn, manĝaĵojn, eliksirojn de povo, skribrulaĵojn de plibonigo ktp.); bibliotekoj nur ĝiajn skribrulaĵojn, laboratorioj nur ĝiajn eliksirojn.',
  shopPeople: 'En la ĉambro: {keeper}; en la keletaĝo {depth}: {imp}.',
  gardenShadows:
    'Dum vi vidas neniun malamikon, starado en la lumo donas al vi la efikon {shadows}.',
  rulesTitle: 'Reguloj komunaj al ĉiuj',
  floorsColumn: 'Keletaĝoj',
  regionColumn: 'Regiono',
  totalsNote:
    'Meza nombro de skribrulaĵoj de ensorĉado generitaj en ĉiu regiono, laŭ la specimenaj ludoj.',
  startNote:
    'La nombro de monstroj montras, kiom da ili estas, kiam vi alvenas, sen tiuj en specialaj ĉambroj. La mortigitajn malrapide anstataŭas novaj.',
  variantNames: 'Maloftaj variantoj: {names}',
  trapFloors: 'Keletaĝoj: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Ŝlositan pordon malfermas {key}, trovebla en la sama keletaĝo.',
    door: 'Ŝanco de kaŝita pordo: neniu en la keletaĝo {first}, de {early} kreskanta ĝis {last} en la keletaĝoj {rising}, {later} ekde la keletaĝo {fixed}. La vendejo en la keletaĝo {depth} neniam havas kaŝitan pordon.',
    barricade:
      'Barikadojn kaj libroŝrankojn oni forbruligas: en la sama keletaĝo estas metita {item}.',
  },
  usualFloors: 'Se ĉe ĉambro ne estas skribite alie, ĝi povas aperi en la keletaĝoj {floors}.',
  floorsUsual: 'Ŝanco en keletaĝo: {chance}; almenaŭ unufoje en ludo: {game}.',
  quantity: 'Nombro',
  from: {
    fireTrap: 'Fajra kaptilo',
    paralyticTrap: 'Paraliz-gasa kaptilo',
    fire: 'Fajro',
    paralyticGas: 'Paraliza gaso',
    confusionGas: 'Konfuziga gaso',
    freezing: 'Frostigo',
    web: 'Araneaĵo',
    regrowth: 'Rekreskanta vegetaĵaro',
    foliage: 'La lumo de ĝardeno',
    sacrificialFire: 'Ofera fajro',
    poisonTrap: 'Venen-sageta kaptilo',
    grippingTrap: 'Tenanta kaptilo',
    chasm: 'Falo en abismon',
    highGrass: 'Tretado de alta herbo',
    wardenOnly: 'Nur gardistinoj',
    transmutationWell: 'Puto de transformo',
  },
} satisfies WikiTranslation<typeof en>;
