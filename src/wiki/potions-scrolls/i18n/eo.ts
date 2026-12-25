import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Eblaj aspektoj',
  scrollLooks: 'Eblaj runoj',
  drinking: 'Trinkado',
  throwing: 'Ĵeto',
  reading: 'Legado',
  where: 'Kie akiri ĝin',
  potionShare: 'Parto de hazardaj eliksiroj',
  scrollShare: 'Parto de hazardaj skribrulaĵoj',
  notRandom: 'neniam aperas hazarde',
  notSold: 'ne vendata',
  startKnown: 'Klasoj, por kiuj ĝi estas identigita de la komenco: {classes}',
  region: 'Keletaĝoj',
  count: 'Nombro',
  average: 'Averaĝo',
  quota: 'Ekzempleroj rezervitaj por ĉiu regiono, kalkulitaj tra la tuta ludo:',
  lost: 'En la keletaĝo {depth} neniam aperas tio, kio estas rezervita por ĝi, do tiu parto perdiĝas.',
  inShop: {
    one: 'Ĉiu vendejo vendas almenaŭ {n} ekzempleron.',
    other: 'Ĉiu vendejo vendas almenaŭ {n} ekzemplerojn.',
  },
  inRoom: 'Keletaĝo kun ĉi tiu ĉambro havas ankaŭ unu ekzempleron: {room}',
  brew: {
    one: '{pot}: el {n} tia semo vi ricevas ĉi tiun eliksiron kun ŝanco de {chance}: {seed}',
    other: '{pot}: el {n} tiaj semoj vi ricevas ĉi tiun eliksiron kun ŝanco de {chance}: {seed}',
  },
  brewOne:
    '{pot}: el unu tia semo kune kun {others} aliaj semoj vi ricevas ĉi tiun eliksiron kun ŝanco de {chance}: {seed}',
  fromWell: 'Vi ricevas ĝin, se vi ĵetas en magian puton ({well}) la jenan aĵon: {from}',
  fromAltar: 'Rekompenco por ofero de sufiĉe da kreaĵoj en ĉi tiu ĉambro: {room}',
  noHealing: 'En la defio “{challenge}” anstataŭ ĝi aperas oro.',
  potionRandom:
    'En ĉiu ludo estas hazarde miksite, kiu koloro estas kiu eliksiro. Ĝis vi identigas eliksiron, ĝi estas nomata laŭ sia koloro.',
  potionUnknownPrice: 'Ĉiu neidentigita eliksiro valoras same:',
  potionThrowRule:
    'Ĵetita eliksiro rompiĝas tie, kien ĝi falas. En puto aŭ abismo ĝi ne rompiĝas. Ĵeti ĝin al viaj propraj piedoj estas same kiel trinki ĝin.',
  potionAsk:
    'Pri identigitaj eliksiroj la ludo petas konfirmon. Antaŭ ol vi trinkas: {harmful}. Antaŭ ol vi ĵetas: {helpful}.',
  potionWell:
    'Eliksiro ĵetita en magian puton ({well}) fariĝas alia eliksiro. Esceptoj: {strength} kaj {might} ambaŭ fariĝas {might}.',
  healDrink: 'Restarigas la tutan sanon kaj forigas: {effects}',
  expDrink: { one: 'Vi gajnas {n} nivelon.', other: 'Vi gajnas {n} nivelojn.' },
  strengthDrink: 'Povo +{n}, por ĉiam.',
  mightDrink: 'Povo +{str} kaj maksimuma sano +{hp}, por ĉiam.',
  buffDrink: 'Vi ricevas la efikon {effect} por {turns} temperoj.',
  invisibilityEnds:
    'Se malamiko estas en via vidkampo, la efikon nuligas proksimbatala atako, uzo de vergo, legado de skribrulaĵo aŭ la heroa salto de la kiraso de batalisto. Ĵetarmiloj ne nuligas ĝin.',
  noEffectThrown:
    'Ĵetitaj ien ajn krom al viaj propraj piedoj, ĉi tiuj nur rompiĝas, efikas al neniu kaj restas neidentigitaj: {list}',
  breaksInSight: 'Se vi vidas, ke unu el ĉi tiuj rompiĝas, ĝi estas identigita: {list}',
  asDrunk: 'Se vi trinkas unu el ĉi tiuj, ĝi rompiĝas ĉe viaj propraj piedoj: {list}',
  gasSpread:
    'Eligas nubon, kiu disvastiĝas. En libera spaco ĝi kovras maksimume {tiles} ĉelojn kaj malaperas post ĉirkaŭ {turns} temperoj; muroj ŝanĝas ambaŭ nombrojn.',
  toxicHurts:
    'La kreaĵoj en la nubo, ankaŭ vi, ricevas damaĝon en ĉiu tempero, krom se ili estas imunaj. La damaĝo kreskas kun la maksimuma sano kaj la keletaĝo:',
  maxHealth: 'Maksimuma sano {n}',
  paralyses:
    'La kreaĵoj en la nubo, ankaŭ vi, ricevas la efikon {effect}, krom se ili estas imunaj. Ĝi daŭras dum {turns} temperoj post la eliro el la nubo. Ricevita damaĝo povas fini ĝin pli frue.',
  gasesCancel:
    'Kie la gasoj renkontiĝas, la gaso de {toxic} forigas pli maldensan gason de {paralytic}, sed mem ne maldensiĝas.',
  flameBreaks:
    'Ekbruligas la ĉelon; se nenio tie povas bruli, la fajro daŭras dum {turns} temperoj. Fajro disvastiĝas al apudaj brulemaj aĵoj, ekzemple herbo kaj pordoj.',
  burningDoes:
    'Kreaĵo en la fajro ricevas la efikon {effect}, krom se ĝi estas imuna: po {damage} poentoj da damaĝo en ĉiu tempero, maksimume dum {turns} temperoj. Akvo estingas ĝin, krom se vi ŝvebas. Dum vi brulas, skribrulaĵoj, kiuj kuŝas rekte en via dorsosako, povas forbruli.',
  frostBreaks:
    'Frostigas la areon ĝis {reach} ĉeloj for, sed ne tra muroj, kaj estingas la fajron tie.',
  frozenDoes:
    'La kreaĵoj tie, ankaŭ vi, ricevas la efikon {effect} por {turns} temperoj, krom se ili estas imunaj, kaj ne povas agi. Ajna damaĝo finas ĝin. La frostigo ankaŭ ĉesigas brulon.',
  purityClears:
    'Forigas la gasojn de {toxic} kaj {paralytic} ĝis {reach} ĉeloj for. La eliksiro estas identigita nur, se estis forigebla gaso aŭ se vi estas ene de tiu distanco.',
  scrollRandom:
    'En ĉiu ludo estas hazarde miksite, kiu runo estas kiu skribrulaĵo. {wipe} ĉiam aspektas same.',
  scrollUnknownPrice: 'Ĉiu neidentigita skribrulaĵo valoras same:',
  scrollRule:
    'Legado daŭras unu temperon kaj identigas la skribrulaĵon ({mirror} – nur se aperas almenaŭ unu {image}). Dum vi estas blindumita, vi ne povas legi.',
  scrollBurns:
    'Skribrulaĵoj, kiuj kuŝas sur la tero, forbrulas en fajro, krom {wipe}. Skribrulaĵoj ene de {holder} estas sekuraj, kiam vi brulas.',
  scrollChallenge:
    'En la defio “{challenge}” anstataŭ skribrulaĵoj aperas oro, krom {upgrade} kaj {wipe}.',
  identifyRead: 'Elektu unu aĵon por identigi ĝin.',
  mappingRead: 'Malkaŝas la tutan keletaĝon, ankaŭ kaŝitajn pordojn kaj kaptilojn.',
  rechargeRead: 'Plene reŝargas ĉiujn vergojn, kiujn vi kunportas.',
  uncurseRead:
    'Senmalbenigas tion, kion vi surhavas, kaj tion, kio kuŝas rekte en via dorsosako (ne en ĝiaj sakoj), kaj finas la efikon {effect}.',
  teleportRead: 'Movas vin al hazarda loko en ĉi tiu keletaĝo.',
  teleportFails:
    'En ĉi tiuj keletaĝoj vi ne moviĝas, sed la skribrulaĵo tamen estas konsumita: {floors}',
  challengeRead:
    'La monstroj de la keletaĝo ekscias, kie vi estas, kaj iras tien, kaj ĉiu {mimic} malkaŝas sin. Monstroj en via vidkampo ricevas ankaŭ la efikon {effect} por tiom da temperoj, kiom da ĉeloj ili estas for de vi.',
  terrorRead:
    'Monstroj en via vidkampo ricevas la efikon {effect} kaj fuĝas de vi dum {turns} temperoj. Damaĝo post la unua tempero finas ĝin.',
  lullabyRead: 'Monstroj en via vidkampo endormiĝas kaj dormas, ĝis io vekas ilin.',
  psionicRead:
    'Monstroj en via vidkampo ricevas damaĝon kaj la efikon {effect} por {target} temperoj. Ankaŭ vi ricevas ĝin, por {hero} temperoj.',
  psionicDamage: 'La damaĝo dependas de la maksimuma sano de la monstro:',
  mirrorRead:
    'Kreas maksimume {images} viajn kopiojn ({image}) sur liberaj ĉeloj apud vi. Ili elglitas el vi unu post alia kaj batalas kontraŭ monstroj, kiujn ili mem povas vidi.',
  mirrorImage:
    'La sano de ĉiu kopio estas {health}, kaj ĝi malaperas post sia unua trafo. Ĝi havas vian precizon, kaj ĝia damaĝo estas hazarde fiksita unu fojon, kiam ĝi aperas. La gaso de {toxic} kaj la efiko {burning} ne vundas ĝin.',
  upgradeRead: {
    one: 'Elektu aĵon: ĝi gajnas {n} nivelon kaj estas senmalbenigata. Rompita aĵo estas riparata anstataŭ gajni nivelon.',
    other:
      'Elektu aĵon: ĝi gajnas {n} nivelojn kaj estas senmalbenigata. Rompita aĵo estas riparata anstataŭ gajni nivelojn.',
  },
  enchantRead:
    'Elektu armilon aŭ defendaĵon: ĝi ricevas hazardan ensorĉon aŭ skribaĵon, estas senmalbenigata kaj riparata.',
  wipeRead:
    'Mortigas la kreaĵojn de la keletaĝo, krom la ĉefmonstroj. Ankaŭ taskodonantoj kaj komercistoj mortas. Sperto kaj faligaĵoj sekvas la kutimajn regulojn.',
  wipeShop:
    'La vendataj varoj fariĝas senpagaj, kaj ĉiu kofro, kiu estas {mimic}, fariĝas ordinara aĵamaso.',
  wipeBurns:
    'Kiam ĝi kuŝas rekte en via dorsosako kaj vi brulas: se la fajro elektas ĉi tiun skribrulaĵon, ĝi forbrulas kun ŝanco de {chance}.',
  wipeBag:
    'Same kiel aliaj skribrulaĵoj, ĝi iras en la ujon por ili ({holder}), kie via propra brulado ne povas atingi ĝin.',
  shopkeeper:
    'Se vi legas unu el ĉi tiuj, dum {shopkeeper} estas en via vidkampo, li foriras kaj la varoj malaperas: {list}',
  unaffected: 'Ne efikas al: {list}',
  resisted: 'Povas fari malpli da damaĝo al: {list}',
  whenDrunk: 'ĉe trinkado',
  inFrost: 'en la frostiga areo',
  rageCondition: 'monstroj en via vidkampo; la nombro de temperoj egalas al la distanco en ĉeloj',
  onEnemies: 'monstroj en via vidkampo',
  onYou: 'la leganto',
  shopOnFloors: 'Prezo en vendejo, keletaĝoj {floors}',
  immunityBlocks:
    'Dum vi estas imuna, la gaso de {gas} ne vundas vin, kaj vi ne ricevas la efikojn: {list}',
  images: 'Al via {image} en via vidkampo ankaŭ efikas: {list}',
  deaf: 'Ĉi tiuj ne venas: {list}',
  wipeSkeleton: 'Mortante, {skeleton} tamen krevas kaj povas vundi vin.',
  noneChance: 'Tute neniu',
  shopRandomPotions: {
    one: 'Ĉiu vendejo vendas ankaŭ {n} hazardan eliksiron.',
    other: 'Ĉiu vendejo vendas ankaŭ {n} hazardajn eliksirojn.',
  },
  shopRandomScrolls: 'Ĉiu vendejo vendas ankaŭ hazardajn skribrulaĵojn: {n}',
  laboratory:
    'Eliksiroj kuŝantaj en la ĉambro ({room}): {n}. Kelkaj povas esti el tiuj rezervitaj por tiu keletaĝo.',
  library:
    'Skribrulaĵoj kuŝantaj en la ĉambro ({room}): {n}. Kelkaj povas esti el tiuj rezervitaj por tiu keletaĝo.',
  brewQuest:
    '{seed} estas tio, kion petas unu el la taskoj de {wandmaker}: se vi kuiras eliksiron el ĝi, vi ne povas plenumi tiun taskon.',
  brewMore: {
    one: 'Se vi metas en la kuirpoton ({pot}) samtempe stakon de pli ol {n} semo, ĉiuj estas uzataj por unu sola eliksiro. La ŝanco de hazarda eliksiro estas unu dividita per la nombro de semoj, do ju pli da semoj, des pli probabla estas la responda eliksiro.',
    other:
      'Se vi metas en la kuirpoton ({pot}) samtempe stakon de pli ol {n} semoj, ĉiuj estas uzataj por unu sola eliksiro. La ŝanco de hazarda eliksiro estas unu dividita per la nombro de semoj, do ju pli da semoj, des pli probabla estas la responda eliksiro.',
  },
  foundNone: 'En la keletaĝo {depth} estas neniu.',
  frozenElemental:
    '{elemental} krome ricevas {damage} poentojn da damaĝo en la momento de frostiĝo.',
  pickRule:
    'Ĉi tiuj petas vin elekti aĵon: {list}. Se la skribrulaĵo estas neidentigita, kaj vi rezignas pri la elekto kaj konfirmas tion, ĝi estas konsumita kaj la tempero pasas. Identigita skribrulaĵo reiras en vian dorsosakon, kaj neniu tempero pasas.',
  mindVisionRule:
    'Dum vi havas la efikon {effect}, ĉiu monstro de la keletaĝo, kaj ankaŭ ĉiu {shopkeeper}, estas traktata kiel videbla por la jenaj: {list}',
  rageMeans:
    'La efiko {effect} ne malhelpas ilin vidi: ĝi nur faras, ke moviĝante ili ne plu evitas kaptilojn kaj aliajn danĝerajn ĉelojn.',
  labFloors: 'En la keletaĝoj {floors} ofte estas ĉambro de ĉi tiu speco: {room}.',
  foundSplit:
    'ĉirkaŭ {lab} en ordinaraj keletaĝoj, kie ofte estas laboratorio, ĉirkaŭ {other} en aliaj ordinaraj keletaĝoj',
  foundEven: 'ordinaraj keletaĝoj, ĉirkaŭ {chance}',
  quotaFloorTitle: 'Ŝanco, ke keletaĝo ricevas unu el la rezervitaj ekzempleroj:',
  upgradeMayStrip:
    'Plibonigo de aĵo kun ensorĉo aŭ skribaĵo povas forigi la ensorĉon aŭ skribaĵon. Ŝancoj: {page}',
  potionRulesTitle: 'Reguloj por ĉiuj eliksiroj',
  scrollRulesTitle: 'Reguloj por ĉiuj skribrulaĵoj',
  potionRiskTitle: 'Trinkado de neidentigita eliksiro',
  scrollRiskTitle: 'Legado de neidentigita skribrulaĵo',
  riskWhat: 'Kio okazas',
  riskShare: 'Parto',
  potionRiskNote:
    'La partoj estas kalkulitaj inter hazarde generitaj eliksiroj; rezervitaj, ekzemple {strength}, ne estas kalkulitaj. Jam identigitaj specoj ne povas esti la nekonata, do la partoj ŝanĝiĝas.',
  scrollRiskNote:
    'La partoj estas kalkulitaj inter hazarde generitaj skribrulaĵoj; rezervitaj, ekzemple {upgrade}, ne estas kalkulitaj. La vicoj interkovriĝas. Jam identigitaj specoj ne povas esti la nekonata, do la partoj ŝanĝiĝas.',
  riskToxic: 'Toksa gaso ĉe viaj piedoj: {potion}',
  riskParalytic: 'Paraliza gaso ĉe viaj piedoj: {potion}',
  riskFlame: 'Vi ekbrulas: {potion}',
  riskFrost: 'Vi frostiĝas: {potion}',
  riskSafe: 'Nenio danĝera',
  riskChallenge: 'La monstroj de la keletaĝo venas al vi: {scroll}',
  riskBlind: 'Vi blindiĝas (monstroj en via vidkampo ricevas damaĝon): {scroll}',
  riskTeleport: 'Vi estas movita aliloken en la keletaĝo: {scroll}',
  riskPick: 'Vi devas elekti aĵon; se vi rezignas kaj konfirmas, la skribrulaĵo perdiĝas: {scroll}',
  riskShop: 'Komercisto en via vidkampo foriras kaj la varoj malaperas: {scroll}',
  inGas: 'en ĝia gaso',
  inFire: 'en la fajro, kiun ĝi estigas',
  ordinaryFloors:
    'Ordinara keletaĝo estas tiu, kiu estas nek ĉefmonstra keletaĝo nek keletaĝo kun vendejo.',
  potionShopkeeper:
    'Se vi rompas unu el ĉi tiuj sur {shopkeeper}, li foriras kaj la varoj malaperas: {list}',
} satisfies WikiTranslation<typeof en>;
