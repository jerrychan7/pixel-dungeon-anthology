import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Monstro atakas aliajn monstrojn, kiujn ĝi vidas; se neniu videblas, ĝi tamen venas al vi.',
    Barkskin: 'Kroma defendpovo, kiu iom post iom forpasas.',
    Bleeding: 'Vi perdas sanon en ĉiu tempero, ĉiam malpli.',
    Blindness: 'Vi vidas nur la apudajn ĉelojn kaj ne povas legi skribrulaĵojn.',
    Burning: 'Vi ricevas damaĝon de fajro.',
    Charm:
      'Vi ne povas ataki proksimbatale tiun, kiu ĉarmis vin; ĵetarmiloj kaj vergoj efikas kiel kutime.',
    Combo: 'Trafoj de gladiatoro, rapide unu post la alia, kaŭzas kroman damaĝon.',
    Cripple: 'La movado estas malrapidigita.',
    Disguise: 'Vi aspektas kiel alia klaso. Ŝanĝiĝas nur la aspekto.',
    Frost: 'Vi estas tute frostigita kaj ne povas agi.',
    Hunger: 'Vi bezonas manĝi.',
    Invisibility: 'Monstroj ne povas vidi vin.',
    Levitation: 'Vi ŝvebas super kaptiloj, abismoj kaj akvo.',
    Light: 'Vi vidas pli malproksimen en mallumaj lokoj.',
    MindVision: 'Vi sentas ĉiun monstron en la keletaĝo.',
    Ooze: 'Koroda ŝlimo konsumas vin, ĝis vi forlavas ĝin.',
    Paralysis: 'Vi ne povas agi.',
    Poison: 'Vi perdas sanon en ĉiu tempero; ju pli da tempo restas, des pli ĝi damaĝas.',
    Rage: 'Monstro kuras al la bruo kaj trapasas eĉ ĉelojn, kiujn ĝi kutime evitas, ekzemple kaptilojn.',
    Roots: 'Vi ne povas moviĝi, sed povas ankoraŭ ataki.',
    Shadows: 'Monstroj ne povas vidi vin, kaj vi vidas nur la kahelojn tuj apud vi.',
    Terror: 'Monstro fuĝas de tiu, kiu timigis ĝin.',
    Vertigo: 'Ĉiu paŝo iras en hazardan direkton; se tiu vojo estas barita, vi restas surloke.',
    Slow: 'Ĉio, kion vi faras, daŭras pli longe.',
    Health: 'Herboj malrapide resanigas vin, dum vi restas senmova.',
    HerbalArmor: 'Radikoj ĉirkaŭ vi sorbas damaĝon, dum vi restas senmova.',
    Marked: 'Markita por la ofera fajro.',
    DeferedDamage: 'Damaĝo prokrastita de skribaĵo, kiun vi ricevas iom post iom.',
  },
  does: {
    barkskin:
      'Ĝi perdas unu poenton de intenseco en ĉiu tempero. Ekzemple, ĉe intenseco {level} ĝi aldonas ĝis {armor} al la sorbata damaĝo kaj daŭras {turns} temperojn.',
    barkskinFrom:
      'Gardistino, kiu paŝas en altan herbon aŭ sur planton, ricevas intensecon de triono de la maksimuma sano (rondigite malsupren); manĝo de {carpaccio} fojfoje donas kvaronon (rondigite malsupren). Nova ricevo altigas la intensecon al la nova valoro nur, se tiu estas pli alta; la valoroj ne adiciiĝas.',
    bleeding:
      'En ĉiu tempero la intenseco falas al hazarda valoro inter duono de la nuna kaj iom malpli ol la nuna, kaj vi perdas tiom da sano.',
    burning:
      'Ĝi povas detrui skribrulaĵon en la dorsosako aŭ rosti misteran viandon, kaj ekbruligas bruligeblan teron. Ju pli da sano vi perdis, des pli verŝajne la fajro estingiĝas frue; ĉe plena sano tio neniam okazas.',
    charm:
      'Ĉarmita monstro ordinare ne povas ataki tiun, kiu ĉarmis ĝin, sed kelkaj tamen atakas. Ili estas listigitaj ĉe {glyph}.',
    combo:
      'La fraparo finiĝas, se la sekva trafo venas tro malfrue. La tabelo estas sur la paĝo: {page}',
    cripple: 'Atakoj ne malrapidiĝas.',
    disguise:
      'Se vi denove trinkas el {well}, aldoniĝas {again} temperoj kaj vi ricevas alian kostumon, neniam tiun de via propra klaso.',
    fury: 'Ĝin ricevas nur berserko, kies sano estas {health} aŭ malpli.',
    gases:
      'Toksa gaso ne damaĝas vin, kaj vi ne povas ricevi jenajn efikojn: {list}. Tiuj, kiujn vi jam havas, restas.',
    hunger:
      'La malsato estas kontrolata komence kaj poste laŭ la ĉi-suba intervalo. Dum vi malsategas, la sano ne plu regeneriĝas, kaj ĉiu kontrolo havas ŝancon de {chance} damaĝi vin je {damage}. La intervalo estas pli longa, dum vi havas la efikon {shadows}.',
    paralysis:
      'Dum vi estas paralizita aŭ frostigita, via evito estas {evasion} de la normala; paralizita monstro tute ne povas eviti. Damaĝo povas fini la paralizon: ju pli granda ĝi estas kompare kun via sano, des pli verŝajne.',
    shadows:
      'Ĝin donas staro en la lumo de {garden}, kiam neniu malamiko videblas, kaj ĝi forpasas {turns} temperojn post via foriro. Dum vi estas kaŝita, la malsato progresas {slower} fojojn pli malrapide.',
    slowness:
      'Ju pli da temperoj restas, des pli malrapida vi estas; la rapido revenas al la normala, dum la efiko forpasas.',
    sniper: 'La sekva ĵeto de ĵetarmilo al la celita malamiko daŭras {time} de la kutima tempo.',
    terror: 'Damaĝo finas ĝin, krom se restas ankoraŭ {turns} temperoj aŭ pli.',
    weakness: 'Kiam ĝi komenciĝas, ĉiuj vergoj malpleniĝas.',
    marked:
      'Se markita kreaĵo mortas, tio validas kiel ofero al ofera fajro en la keletaĝo. Monstro validas nur, se ĝi ankoraŭ donus al vi sperton. Trafo de markita heroo per proksimbatala atako aŭ ĵetarmilo transdonas la markon al la trafito, sed pafo per vergo ne transdonas ĝin.',
    herbalArmor:
      'Ricevite de la planto, ĝi povas sorbi damaĝon egalan al {share} de via maksimuma sano. Por monstroj ĝi faras nenion.',
    deferred:
      'Ĝi daŭras, ĝis vi ricevis la tutan prokrastitan damaĝon. Nova prokrastita damaĝo aldoniĝas.',
    amok: 'Kiel monstro kun la efiko {rage}, ĝi trapasas eĉ ĉelojn, kiujn ĝi kutime evitas, ekzemple kaptilojn.',
    blindness: 'Ankaŭ blindumita monstro vidas nur la apudajn ĉelojn.',
    frost: 'Mistera viando en via dorsosako povas fariĝi glaciigita karpaĉo.',
    levitation:
      'Kiam ĝi finiĝas, vi surteriĝas kaj aktivigas tion, kio estas sub vi: kaptilo aktiviĝas, kaj super abismo vi falas.',
  },
  value: {
    upTo: 'ĝis {turns}',
    ofNormal: '{speed} de la normala',
    atLeast: 'almenaŭ {distance} ĉeloj',
    ofMaximum: '{share} de maksimuma sano',
  },
  ends: {
    reload: 'Perdiĝas, kiam vi malfermas konservitan ludon.',
    burningWater: 'Paŝo en akvon, krom se vi ŝvebas.',
    burningFrost: 'Frostigo.',
    anyDamage: 'Ajna ricevita damaĝo.',
    fury: 'Sano altiĝas super la sojlon.',
    invisibility:
      'Kun malamiko en la vidkampo: proksimbatala atako, uzo de vergo, legado de skribrulaĵo aŭ la salto de la kiraso de batalisto. Ĵeto ne finas ĝin.',
    ooze: 'Paŝo en akvon.',
    roots: 'Aerportiĝado. Kiu jam ŝvebas, tiu ne povas esti enradikigita.',
    shadows: 'Malamiko aperas en la vidkampo.',
    sniper: 'Ĵeto de armilo al iu ajn malamiko konsumas ĝin.',
    herbalHealing: 'Moviĝo aŭ plena sano.',
    herbalArmor: 'Moviĝo aŭ elĉerpo de la sorbebla damaĝo.',
  },
  ring: 'Ĝi mallongigas kelkajn negativajn efikojn (fontoj markitaj per ◆) kaj povas malpliigi la damaĝon de fajro, veneno, toksa gaso, fulmo kaj la magio de kelkaj monstroj al hazarda pli malalta kvanto.',
  ringCursed: 'Ringo kun nivelo sub nulo nenion mallongigas.',
  stack: {
    adds: 'la tempo adiciiĝas',
    replaces: 'anstataŭigas la malnovan valoron',
    larger: 'restas la pli granda valoro',
  },
  from: {
    always: 'La heroo ĉiam havas ĝin',
    berserker: 'Sano de berserko falas ĝis {percent}% aŭ malpli',
    gladiator: 'Proksimbatalaj trafoj de gladiatoro',
    sniper: 'Trafo per ĵetarmilo de celpafisto aŭ batalmagiisto',
    markedHero: 'Trafo de markita heroo',
    warlock: 'Sorĉisto ricevas sperton',
  },
  condition: {
    heroOnly: 'nur la heroo',
    sniperTime: 'daŭro: {factor} × la kutima ataktempo de la armilo',
  },
  strength: 'intenseco',
  damageOf: '{damage} poentoj da damaĝo ĉe {health} poentoj de sano',
  hero: {
    rogue: 'Fripono',
    others: 'Aliaj klasoj',
  },
  head: {
    ringDuration: 'Daŭro de efiko',
    ringResist: 'Ŝanco rezisti damaĝon',
    ends: 'Frua fino',
    immune: 'Imunaj',
    level: 'Komenca intenseco',
    total: 'Tuta damaĝo',
    average: 'Averaĝo',
    healthLeft: 'Restanta sano',
    goesOut: 'Estingiĝo en ĉiu tempero',
    hero: 'Heroo',
    hungry: 'Malsata post',
    starving: 'Malsatega post',
    damageTaken: 'Ricevita damaĝo',
    breaks: 'Ŝanco de fino',
    left: 'Restantaj temperoj',
    now: 'Damaĝo en ĉi tiu tempero',
    actionTime: 'Daŭro de ago',
    every: 'Kontrolintervalo',
    food: 'Manĝaĵo',
    restores: 'Prokrasto de malsato',
  },
  rules: {
    title: 'Ripetita efiko kaj {ring}',
    repeat: 'Se fonto ne diras alion, ricevo de efiko, kiun vi jam havas, funkcias tiel:',
  },
  food: {
    all: 'la tuta',
  },
  hunger: {
    more: 'Pli sur la paĝo: {page}',
  },
  fact: {
    damagePerTurn: 'Damaĝo en ĉiu tempero',
    damageDealt: 'Kaŭzata damaĝo',
    speed: 'Movrapido',
    view: 'Vidatingo',
    strength: 'Povo',
    restores: 'Sano regajnata ĉiufoje',
    restoresEvery: 'Intervalo de resaniĝo',
  },
} satisfies WikiTranslation<typeof en>;
