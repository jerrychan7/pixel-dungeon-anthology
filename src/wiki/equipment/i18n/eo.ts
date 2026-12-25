import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Armilo',
  meleeTitle: 'Proksimbatalaj armiloj',
  strengthTitle: 'Povo-postulo',
  upgradeTitle: 'Plibonigoj',
  wearTitle: 'Fortikeco',
  foundTitle: 'Hazardaj trovoj',
  changeTitle: 'Ŝanĝado de armilo',
  thrownTitle: 'Ĵetarmiloj',
  classTitle: 'Klasa defendaĵo',
  missing: 'Mankanta povo',
  accuracy: 'Precizo',
  attackTime: 'Temperoj por atako',
  timeFactor: 'Daŭro de atako',
  dodge: 'Evito',
  moveSpeed: 'Movrapido',
  spare: 'Superflua povo',
  extraDamage: 'Aldona damaĝo en bato',
  upTo: 'ĝis {n}',
  strengthNeed: 'Povo-postulo',
  hits: 'Batoj ĝis rompiĝo',
  blocks: 'Sorbata damaĝo en bato',
  blocksGlyph: 'Kun skribaĵo',
  quantity: 'Nombro en stako',
  each: 'Vendoprezo de unu',
  throwTime: 'Temperoj por ĵeto',
  onHit: 'Ĉe trafo',
  getTitle: 'Kie akiri ĝin',
  sold: 'Vendejo en la keletaĝo {depth}: {price} oreroj',
  randomFind: 'Povas aperi en la labirinto kiel hazarda armilo.',
  randomArmor: 'Povas aperi en la labirinto kiel hazarda defendaĵo.',
  rooms: 'Ĉambroj',
  source: 'Origina defendaĵo',
  madeCell: 'povo {str}, sorbas {blocks}',
  weaponShort:
    'Per armilo, kiu postulas pli da povo, ol vi havas, vi trafas malpli ofte kaj atakas pli malrapide.',
  weaponSpare:
    'Superflua povo aldonas hazardan damaĝon al proksimbatalaj trafoj. Ĉasistino ricevas ĝin ĉe ĵetaj trafoj, ne ĉe proksimbatalaj.',
  thrownNeed:
    'Por ĵeti kun plena precizo, batalisto bezonas povon je {warrior} pli altan ol la montrita. Ĉasistino bezonas je {huntress} malpli por la precizo kaj je {speed} malpli por la rapido.',
  adjacent: 'Ĵeto al apuda malamiko havas {factor} de la kutima precizo.',
  thrownLoss:
    'Ĵetarmilo, kiu trafas, estas konsumita. Se ĝi maltrafas, ĝi falas sur la plankon, kaj vi povas preni ĝin. La bumerango revenas en ambaŭ okazoj.',
  upgradeWeapon:
    'Ĉiu plibonigo de proksimbatala armilo malpliigas ĝian povo-postulon je unu kaj altigas ĝian damaĝon. Armilo kun nivelo sub nulo postulas pli da povo kaj kaŭzas malpli da damaĝo.',
  upgradeArmorText:
    'Ĉiu plibonigo de defendaĵo malpliigas ĝian povo-postulon je unu kaj ebligas al ĝi sorbi pli da damaĝo.',
  wear: 'Eluziĝas nur plibonigita ekipaĵo. Aĵoj kun nivelo nulo aŭ sub nulo neniam rompiĝas. Ĉiu via trafo per plibonigita armilo kaj ĉiu bato, kiun vi ricevas en plibonigita defendaĵo, konsumas unu uzon de ĝi. Se vi konas la nivelon de aĵo, vi ricevas averton, kiam ĝi baldaŭ rompiĝos kaj kiam ĝi rompiĝas; aĵo kun nekonata nivelo donas neniun averton.',
  brokenEffect:
    'Rompita aĵo efikas en batalo kiel aĵo de nivelo nulo. Ĝia povo-postulo ne ŝanĝiĝas, kaj ĝi vendiĝas por duono de la prezo.',
  identifyWeapon: 'La nivelo de neidentigita armilo iĝas konata post {hits} trafoj.',
  identifyArmor:
    'La nivelo de neidentigita defendaĵo iĝas konata, post kiam vi estas trafita en ĝi {hits} fojojn.',
  cursed:
    'Malbenitan aĵon vi ne povas demeti. Kiam vi scias, ke ĝi estas malbenita, vi ricevas por ĝi nur duonon de la prezo.',
  enchantedPrice:
    'Ensorĉita armilo aŭ defendaĵo kun skribaĵo vendiĝas por {factor} de la listigita prezo.',
  shopRule:
    'La vendoprezoj validas por aĵo, kiu ne estas malbenita. Ju pli profunde estas vendejo, des pli alte ĝi prezas.',
  stone:
    '{stone} ekvilibrigas armilon unumaniere aŭ alimaniere: por rapido, atako daŭras {time} de la kutima tempo; por precizo, la precizo estas {accuracy}.',
  rogueSpare:
    'Por fripono, ĉiu poento de superflua povo helpas eviti tiom, kiom pliniveliĝo de la heroo je {levels}.',
  armorShort:
    'En defendaĵo, kiu postulas pli da povo, ol vi havas, vi pli malbone evitas kaj pli malrapide moviĝas.',
  classMade:
    'Klasan defendaĵon vi ricevas, uzante sur iu ajn defendaĵo la aĵon {kit}, kiun faligas {king}. Ĝi konservas la povo-postulon, la sorbadon de damaĝo kaj la skribaĵon de tiu defendaĵo tiaj, kiaj ili estas en tiu momento.',
  classFixed:
    'Poste ĝi ne estas plibonigebla, neniam eluziĝas kaj ne havas vendoprezon. Nur la koncerna klaso povas surmeti ĝin.',
  incendiaryFire: 'Ekbruligas fajron, se la ĉelo povas bruli.',
  bleedingFromDamage: 'La forto egalas al la damaĝo de la bato.',
  thrownHeld:
    'Nur ĉasistino kaj fripono povas surmeti ĵetarmilojn. En proksima batalo ĉiu trafo konsumas unu, krom ĉe la bumerango.',
  foundWeapon:
    'Hazarde generita proksimbatala armilo povas jam esti plibonigita aŭ kun nivelo sub nulo; se la nivelo estas sub nulo, ĝi estas malbenita. Ĉirkaŭ {special} el ili estas ensorĉitaj. El du hazardaj kandidatoj Pixel Dungeon konservas tiun, kies povo-postulo estas pli proksima al la povo, kiun vi devus tiam havi.',
  foundArmor:
    'Hazarde generita defendaĵo povas jam esti plibonigita aŭ kun nivelo sub nulo; se la nivelo estas sub nulo, ĝi estas malbenita. Skribaĵon havas {special} el ili. El du hazardaj kandidatoj Pixel Dungeon konservas tiun, kies povo-postulo estas pli proksima al la povo, kiun vi devus tiam havi.',
  ratKing:
    'Escepto: la kofroj en la ĉambro de {king} plu malaltigas la nivelon de armiloj kaj defendaĵoj sen aldoni malbenon. Ilia nivelo povas malaltiĝi ĝis {lowest}, kaj ili ne nepre estas malbenitaj. Ĵetarmiloj tie troviĝas po unu.',
  statueWeapon:
    'La armilo, kiun faligas {statue}, ĉiam estas ensorĉita, neniam malbenita kaj neniam kun nivelo sub nulo.',
  equipSpeed:
    'Ŝanĝi defendaĵon daŭras pli longe, kiam via movado estas malrapidigita, ekzemple pro tro peza defendaĵo.',
  equipTime: 'Temperoj por surmeti unu: {one}. Por interŝanĝi ĝin kun la uzata: {swap}.',
  beforePick:
    'La ŝanco de ĉiu nivelo por unu hazarda kandidato. Ĉar Pixel Dungeon konservas unu el du, la realaj ŝancoj iom diferencas.',
  repair:
    'Ĉiu plibonigo restarigas la plenan fortikecon. Ĉe rompita aĵo {upgrade} nur riparas kaj ne aldonas nivelon.',
  repairEnchant: '{enchant} ankaŭ riparas, sed anstataŭigas la ensorĉon aŭ skribaĵon per alia.',
  repairStone:
    '{stone} ankaŭ riparas armilon, sed vi devas elekti ekvilibron, kiun ĝi ankoraŭ ne havas.',
  repairTempering: '{tempering} restarigas unu uzon ĉe ĉiu trafo.',
  repairAuto:
    '{autoRepair} restarigas unu uzon ĉiufoje, kiam vi estas trafita, kontraŭ {gold} oreroj, des pli, ju pli peza la defendaĵo. Sen sufiĉa oro nenio estas riparata.',
  beyondHits:
    'Super {top} ĉiu nivelo forprenas ankoraŭ {step}; ekde la nivelo {level} restas {floor}.',
  reforge:
    'Aĵo {sword} de nivelo unu aŭ pli alta povas esti reforĝita: ĝi estas konsumata, kaj alia proksimbatala armilo gajnas unu nivelon, konservante sian ensorĉon.',
  smith:
    'Post kiam vi plenumis lian taskon, {smith} povas unu fojon reforĝi du aĵojn de la sama speco en unu. Ambaŭ devas esti identigitaj, ne malbenitaj kaj kun nivelo nulo aŭ pli alta. Tiu kun la pli alta nivelo gajnas unu nivelon, kaj la alia malaperas. Kiel ĉe ĉiu plibonigo, ĝia ensorĉo aŭ skribaĵo povas perdiĝi.',
  classWorn:
    'La kapablo funkcias nur, dum vi portas la defendaĵon. La damaĝo, kiun ĝi sorbas, fiksiĝis, kiam ĝi estis farita.',
  classNpc:
    'La kapabloj trafas ankaŭ kreaĵojn, kiuj ne estas malamikoj. Se tiel estas trafita {shopkeeper}, li fuĝas, kaj ĉiuj vendataj varoj malaperas.',
  healthCost:
    'La uzo de la kapablo kostas trionon de via nuna sano kaj postulas almenaŭ {minimum} poentojn de sano.',
  warriorArmor:
    'Heroa salto: vi saltas al elektita ĉelo. Ĉiuj apud la loko de surteriĝo ricevas la efikon {paralysis} por {turns} temperoj. Se la heroo estas {berserker} kaj restas {share}% de la sano aŭ malpli, la heroo ricevas la efikon {fury}.',
  mageArmor:
    'Fandita tero: ĉiuj en via vidkampo ricevas la efikon {burning}, kaj ankaŭ la efikon {roots} por {turns} temperoj.',
  rogueArmor:
    'Fumbombo: vi saltas al libera ĉelo en via vidkampo. Ĉiuj, kiujn vi povis vidi, ricevas la efikon {blindness} por {turns} temperoj, kaj la malamikoj perdas vian spuron.',
  huntressArmor:
    'Fantomaj klingoj: vi atakas ĉiujn en via vidkampo per la armilo en via mano, dum la tempo de unu atako.',
  onEmptyCell: 'Ĵeto al malplena ĉelo',
  lasts: '{status}: {turns} temperoj',
  bleeds: '{status}, komence egala al la kaŭzita damaĝo',
  furyCondition: 'Nur ĉe berserko, kiam post la salto lia sano estas sufiĉe malalta.',
  starts: 'Komenca aĵo de',
  labelled: '{label}: {value}',
  rulesTitle: 'Ĝeneralaj reguloj',
  seeNotes: '{line} (vidu la ĝeneralajn regulojn)',
  soldSometimes: 'Vendejo en la keletaĝo {depth}: {price} oreroj, ofertata kun ŝanco de {chance}',
  beyondTable:
    'La tabeloj finiĝas ĉe {top}. Ĉiu plia nivelo ŝanĝas la valorojn tiom, kiom ili ŝanĝiĝas inter la lastaj du vicoj.',
  losesEnchantment:
    'Plibonigo de ensorĉita armilo povas forigi la ensorĉon; ju pli alta la nivelo, des pli verŝajne. Ŝancoj: {page}.',
  losesGlyph:
    'Plibonigo de defendaĵo kun skribaĵo povas forigi la skribaĵon; ju pli alta la nivelo, des pli verŝajne. Ŝancoj: {page}.',
} satisfies WikiTranslation<typeof en>;
