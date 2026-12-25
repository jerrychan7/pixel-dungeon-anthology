import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Ĉiuj ringoj',
  looks: 'Aspektoj antaŭ identigo (miksataj en ĉiu ludo)',
  charges: 'Ŝargoj',
  recharge: 'Temperoj por unu ŝargo',
  mageRecharge: 'Temperoj por unu ŝargo (magiisto)',
  uses: 'Uzoj ĝis rompiĝo',
  wornTurns: 'Temperoj de portado ĝis rompiĝo',
  never: 'Neniam',
  melee: 'Proksimbatala damaĝo',
  notSold: 'Vendejoj ne vendas vergojn nek ringojn.',
  share: 'Parto de hazardaj vergoj',
  onTarget: 'Damaĝo',
  jump: 'Damaĝo post salto',
  water: 'Damaĝo en akvo',
  range: 'Atingo (ĉeloj)',
  oneTarget: 'Unu celo',
  twoTargets: 'Du celoj',
  threeTargets: 'Tri celoj',
  burning: 'Brulado (temperoj)',
  radius: 'Radiuso (ĉeloj)',
  centerDamage: 'Damaĝo en la centro',
  edgeDamage: 'Damaĝo ĉe la rando',
  paralysisChance: 'Paralizo en la centro',
  poisonTotal: 'Tuta damaĝo',
  effectTurns: 'Temperoj',
  actionTime: 'Komenca daŭro de unutempera ago',
  sheep: 'Ŝafoj',
  sheepTurns: 'Daŭro de ŝafoj (temperoj)',
  blinkDistance: 'Distanco (ĉeloj)',
  reachDistance: 'Atingo (ĉeloj)',
  accuracy: 'Precizo',
  evasion: 'Evito',
  actionCost: 'Daŭro de ĉiu ago',
  regenTurns: 'Temperoj por unu poento de sano',
  hungerRate: 'Rapido de malsatiĝo',
  wake: 'Dormanta malamiko vekiĝas (en ĉiu tempero)',
  spot: 'Vaganta malamiko rimarkas vin (en ĉiu tempero)',
  noRingOf: '{label}, sen la ringo: {value}',
  noRing: 'Sen la ringo: {value}',
  powerBonus: 'Ŝanĝo de nivelo de vergoj',
  resist: 'Ŝanco rezisti',
  debuffTime: 'Daŭro de negativaj efikoj',
  seed: 'Semo',
  dew: 'Rosero',
  recharging:
    'Ankaŭ la vergoj en la dorsosako reŝargiĝas. Ĉe magiisto vergo reŝargiĝas des pli rapide, ju pli alta estas ĝia nivelo.',
  generatedWand: 'Hazarde kreita vergo havas nivelon +{a} ({zero}), +{b} ({one}) aŭ +{c} ({two}).',
  meleeRule: 'Nur magiisto povas surmeti vergon kiel proksimbatalan armilon.',
  mergeExample: 'Ekzemple, +{a} kaj +{b} donas +{result}.',
  slowness:
    'Ju pli da temperoj restas, des pli malrapida estas la celo. Ĝi denove plirapidiĝas, dum la efiko forpasas, do “duone malpli rapide” en la priskribo de la ludo ne estas preciza. Nova pafo aldonas tempon al la restanta.',
  amok: 'Nova pafo aldonas tempon al la restanta.',
  flock:
    'La ŝafojn oni ne povas mortigi; ili baras la vidon kaj aktivigas kaptilojn sub si. En mallarĝaj lokoj povas aperi malpli da ili.',
  ringBreak:
    'Ringoj de nivelo +{from} aŭ pli alta eluziĝas, dum vi portas ilin. Rompita ringo efikas kiel ringo de nivelo +{broken}.',
  stackAdd: 'La niveloj de du tiaj ringoj adiciiĝas. Rezulto de du +{one}: {value}.',
  stackSatiety: 'La niveloj de du tiaj ringoj adiciiĝas. Rezulto de du +{one}: {value}.',
  stackMending: 'La niveloj de du tiaj ringoj adiciiĝas. Rezulto de du +{one}: {value}.',
  haste: 'Kalkulite laŭ temperoj, ĝi rapidigas nek la reŝargiĝon de vergoj nek la malsatiĝon.',
  shadows:
    'La tabelo validas por malamiko {distance} ĉelojn for, kiu povas vidi vin kaj ne flugas. Pli proksimaj malamikoj rimarkas vin pli facile.',
  elementsSources: 'Rezisteblaj fontoj:',
  fromAvalanche: 'en la centro; pli for de ĝi la ŝanco estas pli malalta',
  missileCharges: 'Ŝargoj ({wand})',
  missileAt: 'Damaĝo de {wand} +{base}',
  battlemage: 'Kromdamaĝo: {name}',
  disenchant:
    'Malsorĉo (nur ĉe plibonigita vergo): {wand} estas detruata kaj alia vergo gajnas unu nivelon. Tio daŭras dum {turns}.',
  lightning:
    'La fulmo saltas al hazarda kreaĵo tuj apud la trafita, kaj saltas plu, dum estas iu nova kaj restas damaĝo, ĉiufoje kun malpli da damaĝo. Ĝi povas trafi ankaŭ vin. Kreaĵoj en akvo ricevas duoblan damaĝon, krom se ili flugas. Per {ring} vi povas rezisti al ĝi.',
  disintegration:
    'La radio trapasas ĉiujn sur sia vojo ene de la atingo, kaj ĉiu plia kreaĵo plifortigas ĝin kontraŭ ĉiuj. Ĝi detruas pordojn kaj ŝildojn kaj platigas altan herbon. Ĝian atingon {ring} ne ŝanĝas.',
  firebolt:
    'Ĝi ankaŭ ekbruligas la ĉelon, kie ĝi alteriĝas, kaj la bruligeblajn ĉelojn survoje. La efiko {burning} daŭras dum maksimume {turns}; ĝi povas finiĝi pli frue, kaj akvo estingas ĝin.',
  power:
    'Ĝi ŝanĝas la damaĝon, daŭron kaj atingon de vergoj (ne la ŝargojn aŭ reŝargiĝon, ne la proksimbatalan damaĝon, kaj ne la atingon de {wand}). La efiko de vergo neniam falas sub nivelon +{base}.',
  detection:
    'Surmetante ĝin, vi unufoje priserĉas. Ĉe du ringoj validas nur la pli alta pozitiva nivelo, sed negativaj niveloj adiciiĝas.',
  haggler:
    'La aĉetprezoj en vendejoj fariĝas {factor} de la kutimaj; tio, kion vi ricevas por vendado, ne ŝanĝiĝas. Oni ne povas plibonigi ĝin, kaj ĝi neniam rompiĝas.',
  elements:
    'Rezisto ne estas imuneco: kiam vi rezistas, bato de {amount} poentoj kaŭzas anstataŭe {damage} poentojn da damaĝo. La kolumno pri daŭro koncernas nur fontojn, kiuj konsideras ĉi tiun ringon, inter ili: {list}. Fiksaj daŭroj, ekzemple de la paralizo pro {avalanche}, ne ŝanĝiĝas.',
  allWands: 'Ĉiuj vergoj',
  selfCondition: 'kiam la efiko trafas vin mem',
  searchRadius: 'Radiuso de priserĉo en ĉeloj (ĉe serĉado kaj marŝado)',
  noticeChance: 'Ŝanco rimarki kaŝitan ĉelon dum marŝado, kompare kun marŝado sen ringo',
  herbalism:
    'La ŝancoj ĉiufoje, kiam alta herbo estas tretata. Ringo kun nivelo sub nulo nuligas ambaŭ faligaĵojn, ĉu ĝi estas malbenita, ĉu ne; malbenita ringo kun pozitiva nivelo tamen altigas la ŝancojn. En kelkaj defioj ambaŭ tute ne falas.',
  grassWall: 'Ĉeloj de alta herbo: pafo al longa muro',
  grassTarget: 'Ĉeloj de alta herbo: pafo al kreaĵo en libera loko',
  selfZap:
    'Se vi celas muron aŭ alion neenireblan tuj apud vi (sed ne fermitan pordon), la pafaĵo haltas sur vi mem. Ĉe ĉiu vergo estas skribite, kion tio faras.',
  selfHit: 'Se vi celas apudan muron: la pafaĵo trafas vin.',
  selfLightning: 'Se vi celas apudan muron: la fulmo trafas vin kaj povas salti de vi plu.',
  selfAvalanche: 'Se vi celas apudan muron: la rokoj falas ĉirkaŭ vi kaj trafas vin.',
  selfRegrowth:
    'Se vi celas apudan muron: se vi staras sur planko aŭ herbo, alta herbo kreskas sub vi kaj enradikigas vin.',
  selfTeleport: 'Se vi celas apudan muron: vi estas teleportata al hazarda loko.',
  selfAmok: 'Se vi celas apudan muron: vi ricevas la efikon {vertigo} (ne murdemon) por {turns}.',
  selfFlock: 'Se vi celas apudan muron: la ŝafoj aperas ĉirkaŭ vi.',
  selfBlink: 'Se vi celas apudan muron: vi restas surloke.',
  selfNothing: 'Se vi celas apudan muron: nenio okazas, sed unu ŝargo estas elspezata.',
  teleport: 'Plibonigoj ne ŝanĝas la efikon de la teleportado.',
  wandBreak:
    'Eluziĝas nur plibonigitaj vergoj. Rompita vergo konservas sian maksimuman nombron de ŝargoj, sed ĝiaj efikoj, proksimbatala damaĝo kaj rapido de reŝargiĝo ĉe magiisto refalas al nivelo +{base}; la atingo de {wand} restas.',
  zapTime:
    'Pafo daŭras dum {turns}, ankaŭ kiam ne restas ŝargo (tiam nenio okazas). Pafaĵo flugas plu trans malplenan ĉelon, ĝis ĝi trafas muron aŭ ion, kio baras la vidon, ekzemple fermitan pordon aŭ altan herbon. Kreaĵoj survoje haltigas ĝin. Tio ne validas por {through}.',
  merge:
    'Kunfando: el du samspecaj vergoj tiu, ĉe kiu vi elektas kunfandi, estas konsumata, kaj tiu, kiun vi poste elektas, ricevas la pli altan el la du niveloj kaj unu plian. La ŝargoj restantaj en la konsumita vergo perdiĝas. Tio daŭras dum {turns}.',
  battlemageRule:
    'Kiam {name} trafas per vergo, la vergo unue regajnas unu ŝargon (se la bato kaŭzas damaĝon kaj la vergo ne estas plena), poste aldoniĝas damaĝo egala al la nunaj ŝargoj; do nenio aldoniĝas, se la defendpovo sorbas la tutan baton kaj ne estas ŝargoj. Kun plena vergo la kromdamaĝo tamen validas, kaj la vergo iom eluziĝas. La plej granda kromdamaĝo egalas al la maksimuma nombro de ŝargoj, do ĝi estas pli alta ĉe {wand}.',
  regrowth:
    'Nuda planko survoje fariĝas herbo. Alta herbo disvastiĝas de la loko, kie la pafaĵo finiĝas, se tiu ĉelo estas planko aŭ herbo, kaj kiu staras en ĝi, tiu ricevas la efikon {roots}. Kiom da ĝi kreskas, dependas de la ĉirkaŭaj muroj.',
  avalanche:
    'La rokoj falas tie, kie la pafaĵo haltas, kaj vundas la kreaĵojn en la areo, ankaŭ vin. La pluvivantoj povas esti paralizitaj por {turns}; plia damaĝo povas fini tion pli frue. La damaĝo kaj la ŝanco de paralizo malpliiĝas kun la distanco de la centro. Ĉiu kaptilo en la areo aktiviĝas, kaj alta herbo estas platigata.',
  blink:
    'Vi iras tien, kien iras la pafaĵo, maksimume la ĉi-suban distancon. Se kreaĵo baras la vojon, vi haltas apud ĝi. La alveno povas aktivigi kaptilon aŭ faligi vin en abismon.',
  reach:
    'Sur la ĉeloj survoje la kaptiloj aktiviĝas, alta herbo estas platigata kaj malfermitaj pordoj fermiĝas. La unua renkontita kreaĵo interŝanĝas la lokon kun vi. La unua amaso da aĵoj haltigas la pafaĵon: liberaj aĵoj venas al vi; kofroj, tomboj kaj restaĵoj malfermiĝas de malproksime; vendaĵoj, ŝlositaj kofroj kaj kristalaj kofroj restas netuŝitaj.',
  satiety:
    'Ĉe +{stop} la malsato ne plu kreskas; se la niveloj kune superas tion, ĝi malkreskas. Kiam vi jam malsategas, la ringo nenion faras.',
  gasElectric: 'toksa gaso, fulmaj kaptiloj',
  ringShare:
    '{haggler} kaj {thorns} neniam aperas hazarde. Ĉiu el la aliaj {count} ringoj konsistigas {share} de la hazardaj ringoj.',
  ringLevels:
    'Hazarde trovita ringo havas nivelon {goodLevels} ({good}), aŭ ĝi estas malbenita kun nivelo {badLevels} ({bad}). {haggler} kaj {thorns} ĉiam havas nivelon +{fixed}. La rekompenco por la tasko de {imp} havas pli altan nivelon, sed estas malbenita. Malbenitan ringon vi ne povas demeti, ĝis vi senmalbenigas ĝin, ekzemple per {scroll}. Surmeto de ringo daŭras dum {turns}.',
  wandmakerWand: 'Vergoj donitaj de {wandmaker} havas nivelon je unu pli altan ol hazardaj.',
  cursedPrice:
    'La prezoj por negativaj niveloj validas por malbenita ringo; post senmalbenigo ĝi vendiĝas por {list}.',
  accuracyNote: 'La nombro multiplikas vian precizon, ne la ŝancon trafi: vidu la paĝon {page}.',
  evasionNote: 'La nombro multiplikas vian eviton, ne la ŝancon eviti: vidu la paĝon {page}.',
  thorns:
    'Respeguliĝas nur ordinaraj atakoj: hazarda parto de la damaĝo, kiu restas post via defendpovo, {damage} ĉe bato de {amount}. Ne respeguliĝas la fora fulmo de {shaman}, la pafaĵo de {warlock}, la rigardo de {eye} kaj la fora atako de {fist}. Oni ne povas plibonigi ĝin, kaj ĝi neniam rompiĝas.',
  shopkeeper:
    'Atentu pri vergoj, kiuj trafas plurajn kreaĵojn: {shopkeeper} foriras, tuj kiam damaĝo aŭ efiko atingas lin.',
  effectNote: 'Per {ring} ŝanĝiĝas la forto de la efikoj de vergoj, krom teleportado.',
  poison: 'La veneno damaĝas en ĉiu tempero, des malpli, ju pli proksima estas ĝia fino.',
  higher: 'Ĉe +{level}:',
  tableTop: 'La tabeloj iras ĝis +{shown}; pli altaj niveloj sekvas la saman regulon.',
  onlyFirst:
    'Ĉe {power}, {elements} kaj {herbalism} du samaj ringoj ne adiciiĝas: efikas nur unu, ordinare la unue surmetita. Kiam tiu estas plibonigita aŭ rompiĝas, la alia ekefikas anstataŭ ĝi.',
  teleportFails: 'Nenio estas teleportata en la lasta keletaĝo, nek en: {floors}.',
  startsWith: 'Jam komence ĝin havas: {hero}.',
  startsOnly: 'Jam komence ĝin havas: {hero}; ĝi neniam aperas hazarde.',
  foundRange: 'ĉirkaŭ {min}–{max}%, el tio ĉirkaŭ {vault}% en {room}',
  foundSame: 'ĉirkaŭ {max}%, el tio ĉirkaŭ {vault}% en {room}',
  meatOnly: 'nur pro {meat}',
} satisfies WikiTranslation<typeof en>;
