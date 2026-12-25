import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Ensorĉoj estas sur armiloj kaj povas efiki, kiam vi trafas. Skribaĵoj estas sur defendaĵoj kaj povas efiki, kiam vi estas trafita. Unu aĵo havas nur unu samtempe.',
  sources:
    'Fontoj: legado de {scroll} metas ensorĉon aŭ skribaĵon sur proksimbatalan armilon, sur la aĵon {boomerang} aŭ sur defendaĵon, anstataŭigante la nunan per alia; ĝi ankaŭ senmalbenigas la aĵon kaj tute riparas ĝin. Trovita proksimbatala armilo aŭ defendaĵo povas jam havi unu (armilo: {weapon}, defendaĵo: {armor}). La armilo, kiun tenas {statue}, ĉiam estas ensorĉita.',
  price:
    'Ensorĉita proksimbatala armilo, aŭ defendaĵo kun skribaĵo krom klasa defendaĵo, valoras je {percent} pli.',
  broken:
    'Ĉe la ŝancoj kaj efikoj nivelo sub nulo kalkuliĝas kiel nulo, kaj same la nivelo de rompita aĵo.',
  blockTitle: 'Defendaĵo kun skribaĵo sorbas pli',
  block:
    'Kia ajn estas la skribaĵo, defendaĵo kun skribaĵo povas sorbi pli da damaĝo. Klasa defendaĵo konservas la defendpovon, kiun ĝi havis ĉe sia farado: poste aldonita skribaĵo ne altigas ĝin.',
  classGold: 'Klasa defendaĵo kostas {gold} orerojn por ĉiu ricevita bato.',
  extraBlock: 'Aldona sorbata damaĝo (maksimume)',
  weaponList: 'Ensorĉoj de armiloj',
  glyphList: 'Skribaĵoj de defendaĵoj',
  glow: 'Koloro de brilo',
  share: 'Parto ĉe hazarda elekto',
  harmsYou: 'Kosto aŭ risko por la portanto',
  yes: 'Jes',
  fast: ' (palpebrumas pli rapide)',
  statuses: 'Efikoj:',
  immune: 'Ne efikas al:',
  partly: 'Nur parte efikas al:',
  extraDamage: 'Aldona damaĝo',
  setOnFire: 'Ŝanco ekbruligi',
  poisonTotal: 'Tuta damaĝo de veneno',
  healUpTo: 'Maksimuma resanigo (parto de la kaŭzita damaĝo)',
  hitDamage: 'Damaĝo de la bato',
  picked: 'Efikas kiel',
  averageExtra: 'Averaĝa aldona damaĝo',
  rooted: '{roots} (temperoj)',
  shield: 'Sorbebla damaĝo',
  attackerCharmed: 'Atakanto: {charm}, daŭro',
  youCharmed: 'Vi: {charm}, daŭro',
  attackerFrozen: 'Atakanto: {freeze}, daŭro',
  youBurn: 'Vi: {burn}, daŭro',
  upTo: 'ĝis {turns}',
  armorColumn: 'Defendaĵoj',
  goldPerHit: 'Oro elspezata por ĉiu ricevita bato',
  onAttacker: 'Sur la atakanto',
  onWearer: 'Sur la portanto',
  whenHeroHit: 'Kiam {statue} uzas ĝin kontraŭ vi',
  fire: 'Kaŭzas aldonan fajran damaĝon kaj povas kaŭzi al la celo la efikon {burn}.',
  poison:
    'Kaŭzas al la celo la efikon {poison}. La celo ricevas damaĝon en ĉiu tempero. Se la efiko estas kaŭzita denove, la tempomezuro rekomenciĝas; la daŭroj ne adiciiĝas.',
  death:
    'Provas tuj mortigi la celon. Malamikoj, kiuj rezistas, anstataŭe ricevas hazardan damaĝon, de nulo ĝis sia nuna sano; imunaj ricevas nenion. Kiam {statue} uzas ĝin kontraŭ vi, ĝi povas ankaŭ tuj mortigi vin.',
  paralysis: 'Kaŭzas al la celo la efikon {paralysis}. Ricevita damaĝo povas frue fini ĝin.',
  slowness:
    'Kaŭzas al la celo la efikon {slow}. Ju pli longe ĝi ankoraŭ daŭros, des pli malrapida estas la celo.',
  leech:
    'Ĉiu trafo redonas al vi hazardan kvanton de sano, de nulo ĝis la sube montrita parto. La sano ne povas superi vian maksimumon.',
  shock:
    'Fulmo trafas la celon kun aldona damaĝo, malpli ol duono de la bato (almenaŭ unu). Poste ĝi saltas al apudaj kreaĵoj, amikaj aŭ malamikaj. La damaĝo de ĉiu salto estas almenaŭ duono de la antaŭa, sed pli malgranda ol ĝi, do la ĉeno elĉerpiĝas. La fulmo neniam resaltas al la atakanto. En akvo la damaĝo duobliĝas.',
  instability:
    'Ĉiu trafo efikas kiel unu el la aliaj ensorĉoj, elektita hazarde. La sube montrita ŝanco estas, ke la elektita ensorĉo efikas.',
  horror:
    'Kaŭzas la efikon {fear}, kaj la celo fuĝas; ĉiufoje aldoniĝas {terror} temperoj. Se la celo ricevas damaĝon, dum restas malpli ol {terror} temperoj, la efiko ĉiam finiĝas; se restas {terror} aŭ pli, ĝi daŭras. Kiam {statue} uzas ĝin kontraŭ vi, vi anstataŭe ricevas la efikon {dizzy}, ĉiufoje por {vertigo} temperoj.',
  luck: 'Hazarde determinas vian damaĝon denove, unu fojon pli ol la nivelo de plibonigo. Ĉiu nova provo estas malaltigata je sia numero (la unua je unu, la dua je du, kaj tiel plu), kaj validas la plej bona rezulto. La defendpovo de la celo ne malpliigas la novajn provojn, do kontraŭ celoj kun defendpovo la gajno estas pli granda, kaj pli bona armilo gajnas pli.',
  tempering:
    'Ĉiu trafo restarigas fortikecon (poentoj: {restored}), do ankoraŭ funkcianta armilo ne eluziĝas ĝis rompiĝo. Rompitan armilon ĝi ne riparas.',
  affection:
    'Apuda atakanto povas ricevi la efikon {charm}, kaj tiam ankaŭ vi ricevas ĝin de la atakanto. Dum ĝi daŭras, vi ne povas ataki tiun malamikon proksimbatale; ĵetarmiloj kaj vergoj funkcias kiel kutime. Se la efiko estas kaŭzita denove, la nova daŭro aldoniĝas al la restanta tempo. La ŝanco ne plu kreskas ekde {level}.',
  antiEntropy:
    'Povas kaŭzi al apuda atakanto la efikon {freeze} kaj al vi la efikon {burn}. Damaĝo al la frostigita atakanto degeligas ĝin.',
  autoRepair:
    'Ĉiu bato, kiun vi ricevas, elspezas oron kaj restarigas unu poenton de fortikeco; la sama bato poste eluzas la defendaĵon kiel kutime, do efektive la defendaĵo ne plu eluziĝas. Rompitan ĝi ne riparas. Vi pagas, eĉ kiam la fortikeco de la defendaĵo estas plena, kaj ankaŭ por defendaĵo neniam plibonigita aŭ kun nivelo sub nulo, kiu tute ne eluziĝas. Sen sufiĉa oro nenio okazas.',
  bounce:
    'Povas puŝi apudan atakanton unu ĉelon for, se la ĉelo malantaŭ ĝi estas libera. Kaptiloj kaj abismoj validas kiel liberaj, do la atakanto povas aktivigi kaptilon aŭ fali (flugantoj ne falas).',
  displacement:
    'Povas teleporti vin al hazarda libera ĉelo en via vidkampo. Ju pli da libera planko vi vidas, des pli verŝajne ĝi sukcesas. Ne efikas en ĉefmonstraj keletaĝoj.',
  entanglement:
    'Povas kaŭzi al vi la efikon {roots} kaj doni la efikon {shield}, kiu sorbas damaĝon de ordinaraj atakoj, ĝis vi moviĝas. Ĝi ne haltigas gason, fajron aŭ magion, nek la baton, kiu aktivigis ĝin. Ĉe pli alta nivelo vi restas enradikigita pli mallonge. Dum vi ŝvebas, vi ne enradikiĝas.',
  metabolism:
    'Povas turni satecon en sanon: resanigas malpli ol {share} de via maksimuma sano kaj pliigas la malsaton tiom, kiom {turns} temperoj. Faras nenion, dum vi malsategas aŭ havas plenan sanon.',
  multiplicity:
    'Se estas loko, povas krei apud vi vian kopion ({image}), kontraŭ maksimume {share} de via maksimuma sano. Tio povas mortigi vin.',
  potential:
    'Kiam apuda malamiko trafas vin, fulmo povas frapi vin ambaŭ. La malamiko ricevas maksimume tiom da damaĝo, kiom havas la bato, kaj vi maksimume tiom, kiom ricevis la malamiko.',
  stench:
    'Povas ellasi toksan gason sub apuda atakanto. La gaso disvastiĝas kaj povas damaĝi ankaŭ vin.',
  viscosity: {
    one: 'Povas reteni la damaĝon de bato kaj kaŭzi ĝin al vi poste, po {n} poenton en ĉiu tempero. Ĝi akumuliĝas.',
    other:
      'Povas reteni la damaĝon de bato kaj kaŭzi ĝin al vi poste, po {n} poentojn en ĉiu tempero. Ĝi akumuliĝas.',
  },
  orange: 'oranĝa',
  indigo: 'malhelviola',
  black: 'nigra',
  gold: 'flava',
  darkRed: 'malhelruĝa',
  blue: 'blua',
  darkGrey: 'malhelgriza',
  brightGreen: 'helverda',
  dustyPink: 'pale rozkolora',
  white: 'blanka',
  pink: 'rozkolora',
  deepBlue: 'intense blua',
  beige: 'flavgriza',
  skyBlue: 'ĉielblua',
  red: 'ruĝa',
  green: 'verda',
  purple: 'purpura',
  lightBlue: 'helblua',
  darkGreen: 'malhelverda',
  rulesTitle: 'Ĝeneralaj reguloj',
  higher: 'Ĉe {level}:',
  glyphTrigger:
    'Skribaĵoj reagas nur al ordinara atako de malamiko, kiu trafas. Kaptiloj, gaso, fajro kaj magio, ekzemple pafaĵoj kaj radioj, ne aktivigas ilin.',
  weaponSelf:
    'La ensorĉo de via propra armilo ne damaĝas vin rekte. Tamen celo, ekbruliginta sur io brulema, povas estigi fajron, kiu bruligas vin.',
  instabilityScene:
    'Kalkulite por la aĵo {sword} kun ĝuste sufiĉa povo, celo sen defendpovo kaj vi sen plena sano: la damaĝo de la batoj per {sword} decidas, kiom ofte iuj elektoj efikas, kaj ĉe plena sano la vampira ensorĉo neniam efikas.',
  luckStrength: 'La tabeloj supozas ĝuste sufiĉan povon por la armilo.',
  luckBare: '{sword} kontraŭ celo sen defendpovo:',
  luckArmored: {
    one: '{sword} kontraŭ celo kun la defendpovo de {foe} (sorbas ĝis {n} poenton):',
    other: '{sword} kontraŭ celo kun la defendpovo de {foe} (sorbas ĝis {n} poentojn):',
  },
  frozenElemental: 'Frostigo de {elemental} ankaŭ kaŭzas al ĝi {damage} poentojn da damaĝo.',
  openCells: '{cells} liberaj ĉeloj',
  transmutation:
    'La puto de transformo ŝanĝas ensorĉitan proksimbatalan armilon (krom {sword}) en alian kun nova hazarda ensorĉo.',
  classLevel:
    'Klasa defendaĵo ne konservas la nivelon de la defendaĵo, el kiu ĝi estis farita, kaj ne estas plibonigebla, do ĝia skribaĵo ĉiam efikas kiel en la kolumno {level}.',
  glyphShare: 'Ĉe hazarda elekto ĉiu skribaĵo havas la saman parton: {share}.',
  immuneAttacker: 'Ne efikas al ĉi tiuj atakantoj (ĝi tamen povas efiki al vi):',
  durationTurns: 'Daŭro (temperoj)',
  loss: 'Plibonigo povas forigi ensorĉon aŭ skribaĵon; la ŝancoj estas sur la paĝo {page}.',
  ignoresCharm: 'Ĉi tiuj malamikoj plu atakas vin, eĉ kiam ili estas ĉarmataj:',
  always: 'La ŝanco estas {chance} ĉe ĉiu nivelo.',
  sameExtra: 'Averaĝa aldona damaĝo: {n} ĉe ĉiu nivelo.',
  pumped: 'Ankaŭ {goo}, kiu pumpas sin por atako, ignoras la ĉarmon.',
} satisfies WikiTranslation<typeof en>;
