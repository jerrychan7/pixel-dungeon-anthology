import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'La kvar klasoj',
  classColumn: 'Klaso',
  health: 'Sano',
  strength: 'Povo',
  weapon: 'Armilo',
  carried: 'Ankaŭ kunportataj',
  quickslot: 'Rapidingo',
  known: 'Identigitaj de la komenco',
  unlock: 'Malŝlosado',
  none: 'nenio',
  always: 'de la komenco',
  unlockShort: 'post venko super {boss}',
  quantity: '{item} × {n}',
  common:
    'Ĉiu klaso komencas ankaŭ kun {armor} (surmetita), {food} kaj {keyring}. La tuta komenca ekipaĵo estas identigita.',
  unlockHuntress:
    'La klaso {huntress} estas ŝlosita, ĝis la ĉefmonstro {boss} (keletaĝo {depth}) estas unufoje mortigita, en ajna ludo kaj per ajna klaso.',
  traits: 'Ecoj de la klaso',
  quoted: '“{text}”',
  warrior1: 'La povo estas {str}; la aliaj klasoj komencas kun {base}.',
  warrior2: 'La armilo {sword} estas reforĝebla: vidu la sekcion {upgrading}.',
  warrior3:
    'Kiam vi ĵetas, la precizo estas kalkulata tiel, kvazaŭ la povo-postulo de la armilo estus je {points} pli alta. La damaĝo kaj la daŭro de la ĵeto ne ŝanĝiĝas.',
  warrior4: 'Manĝado de ajna manĝaĵo ankaŭ restarigas maksimume {heal} poentojn de sano.',
  warrior5: '{potion} estas identigita de la komenco.',
  mage1: 'La aĵo {wand} estas malsorĉebla: vidu la sekcion {upgrading}.',
  mage2:
    'Ĉe magiisto nur plibonigitaj vergoj reŝargiĝas pli rapide: la tempo por unu ŝargo estas {base} temperoj, dividitaj per la kvadrata radiko de la sumo “nivelo de la vergo plus unu”. Neplibonigita vergo reŝargiĝas same rapide kiel ĉe ĉiu alia, ankaŭ la komenca vergo, kvankam la teksto de la ludo ne diras tion. Rompita vergo validas kiel neplibonigita.',
  chargeLevel: 'Nivelo de vergo',
  chargeMage: 'Magiisto: temperoj por ŝargo',
  chargeOther: 'Aliaj',
  mage3:
    'Manĝado de ajna manĝaĵo restarigas {charge} ŝargon al ĉiu vergo, kiun vi portas, ĉu surmetita, ĉu en la dorsosako.',
  mage4:
    'Nur magiisto povas surmeti vergon kiel armilon. Ĝi ne havas povo-postulon; pri ĝia damaĝo en proksima batalo vidu la paĝon {wands}.',
  mage5: '{scroll} estas identigita de la komenco.',
  rogue1: 'La komenca ringo estas {ring} +{level}, jam surmetita.',
  rogue2: 'Kiam vi surmetas ringon de nekonata speco, vi ekscias ĝian specon, sed ne ĝian nivelon.',
  rogue3:
    'Ĉiu poento de povo super la postulo de la surmetita defendaĵo aldonas {bonus} al la evito. Tio validas ĉe ĉia defendaĵo; malpeza defendaĵo simple lasas pli da superfluaj poentoj. La teksto de la ludo parolas nur pri malpezaj defendaĵoj.',
  rogue4:
    'La ŝanco rimarki kaŝitan ĉelon dum irado estas pli alta: {low} je nivelo {first} kaj {high} ekde nivelo {last}, kontraŭ {otherLow} kaj {otherHigh} ĉe la aliaj klasoj. Post malfermo de konservita ludo ĝi estas kalkulata kiel je nivelo {first}; vidu la sekcion {noticing}.',
  rogue5:
    'La malsato kreskas nur unufoje en {rogue} temperoj, ne en {other} kiel ĉe la aliaj. Vidu: {hunger}.',
  rogue6: '{scroll} estas identigita de la komenco.',
  huntress1: 'La komenca sano estas {health} anstataŭ {base}.',
  huntress2:
    'La armilo {boomerang} revenas post ĵeto kaj, malkiel aliaj ĵetarmiloj, estas plibonigebla.',
  huntress3:
    'Superflua povo aldonas damaĝon al ĵetarmiloj, sed ne al proksimbatalaj armiloj – male ol ĉe la aliaj klasoj. Ĉe ĵeto ankaŭ la precizo kaj la rapido estas kalkulataj tiel, kvazaŭ la povo-postulo de la armilo estus je {points} malpli alta.',
  huntress4:
    'Rosero resanigas je {extra} pli: {near} en la keletaĝoj de {first} ĝis {every} kaj {far} ekde la keletaĝo {from}, dum aliaj ricevas {otherNear} kaj {otherFar}.',
  huntress5: 'Monstroj precize {distance} ĉelojn for estas videblaj eĉ tra muroj.',
  throwEquip:
    'La klasoj {rogue} kaj {huntress} povas surmeti ankaŭ ĵetarmilon kiel armilon; la aliaj klasoj ne povas.',
  armorTitle: 'Kapablo de la klasa defendaĵo',
  armorFrom: 'La kapablon havas la aĵo {armor}.',
  subclassTitle: 'Specialiĝoj kaj la Tomo de majstreco',
  tomeWhere:
    'Specialiĝon vi ricevas, legante la libron {tome}; ĉiu klaso povas elekti el du. La libron faligas {tengu}, la ĉefmonstro de la keletaĝo {depth}, kun la suba escepto.',
  tomeBadge: 'Kiam vi unuafoje kolektas tomon, vi gajnas la ordenon de majstreco de la klaso.',
  choices: 'Specialiĝoj: {first}, {second}.',
  gladiator:
    'Kalkuliĝas nur batoj per proksimbatala armilo (ne per nudaj manoj, vergoj aŭ ĵetarmiloj). Ekde la bato numero {from} de fraparo, ĉiu bato aldonas parton de la damaĝo, kiu restas post la sorbado de la defendaĵo: komence {bonus}, kaj po {step} pli por ĉiu plua bato. La fraparo finiĝas, se la sekva bato venas tro malfrue. La tempolimo estas en {combo}.',
  berserkerFury:
    'Se post perdo de sano restas al vi {share} de la maksimuma sano aŭ malpli, vi ricevas la efikon {fury}: damaĝo × {factor}, egale per proksimbatalaj armiloj, nudaj manoj kaj ĵetarmiloj, ĝis la sano denove superas {share}. Vi ricevas ĝin ankaŭ, se vi elektas ĉi tiun specialiĝon, havante {share} aŭ malpli, aŭ se la sano pagita por la heroa salto lasas al vi nur tiom.',
  berserkerSpeed:
    'Se sur la ĉirkaŭaj ĉeloj estas almenaŭ {from} kreaĵoj, ankaŭ amikaj (la teksto de la ludo diras malamikoj), proksimbatalaj atakoj estas pli rapidaj: ili daŭras {two} malpli longe ĉe {from}, po {each} malpli por ĉiu plia, kaj {eight} malpli, kiam ĉiuj ok ĉeloj estas plenaj. Ĵetado ne ŝanĝiĝas. Vidu: {speed}.',
  warlock:
    'Aktiviĝas ĉiufoje, kiam vi ricevas sperton, ankaŭ per {experience}; la teksto de la ludo diras “post mortigo de malamiko”, sed mortigo, kiu donas neniom da sperto, faras nenion. Ĝi restarigas sanon: {min} en la keletaĝoj de {first} ĝis {every}, poste po {step} pli post ĉiuj {every} keletaĝoj, {max} ekde la keletaĝo {from}. Ĝi ankaŭ reduktas la malsaton je {hunger} temperoj.',
  battlemage:
    'Necesas vergo surmetita kiel armilo. Damaĝanta bato unue restarigas al ĝi {charge} ŝargon, poste aldonas ĝian nunan nombron de ŝargoj al la damaĝo: de {empty} per malplena vergo ĝis la maksimuma nombro de ŝargoj ({cap} ĉe la komenca vergo, maksimume {most} post plibonigoj). Plena vergo ne ricevas ŝargon kaj, se plibonigita, perdas unu poenton de fortikeco.',
  battlemageMark: 'Ĵeto, kiu trafas, ankaŭ markas la celon, same kiel ĉe la specialiĝo {sniper}.',
  assassin:
    'Proksimbatalaj atakoj (ankaŭ per nudaj manoj) kaj ĵetarmiloj kontraŭ monstro, kiu ne rimarkis vin, kaŭzas aldonan damaĝon: ekzemple de {min} ĝis {max} poentojn, se la bato mem kaŭzus {damage}. Pafoj per vergo ne ricevas aldonon, kaj tiun aldonan damaĝon ne suferas: {exempt}. Vidu: {surprise}.',
  freerunnerSpeed:
    'Dum vi ne estas malsatega kaj via povo sufiĉas por via defendaĵo, via movrapido estas la normala × {speed}.',
  freerunnerEvasion:
    'Sub la samaj kondiĉoj, la evito estas × {evasion}, dum vi estas survoje ien, ankaŭ irante ataki aŭ kolekti ion. Trafo al vi haltigas la iradon, kaj la aldono malaperas, ĝis vi denove iras. Starante senmove aŭ atakante de via loko, vi ne ricevas ĝin.',
  sniper:
    'Ĵetarmiloj ignoras la defendaĵon de la celo. Ĵeto, kiu trafas, markas la celon; la marko daŭras dum la kutima atakdaŭro de la armilo × {mark}. Se via sekva ĵeto celas la markitan kreaĵon, ĝi daŭras {half} de la kutima tempo. Via sekva ĵeto al ajna kreaĵo konsumas la malnovan markon. Proksimbatalaj atakoj, ankaŭ la fantomaj klingoj, ricevas nenion.',
  wardenBark:
    'Kiam vi paŝas en altan herbon aŭ sur planton, vi ricevas la efikon {barkskin} je triono de via maksimuma sano (rondigite malsupren); ĝi aldoniĝas al la defendpovo kaj malpliiĝas je unu en ĉiu tempero.',
  wardenLoot:
    'Kiam ajn iu aŭ io aktivigas planton, la planto povas lasi semon ({seed}) kaj roseron ({dew}). Alta herbo ne donas pli.',
  allTitle: 'Komunaj al ĉiuj herooj',
  growth:
    'Ĉiu nivelo altigas la maksimuman sanon, la precizon kaj la eviton, sed ne la povon. Pri la kvantoj kaj la sperto por ĉiu nivelo vidu la sekcion {levels}.',
  cap: 'Ne ekzistas plej alta nivelo. Kiam vi estas super la nivelo {limit}, neniu monstro plu donas sperton; {experience} tamen altigas vian nivelon.',
  searching:
    'Priserĉado kontrolas la ĉelojn ĝis la distanco {distance} kaj ĉiam trovas ĉion kaŝitan tie. Ĝi daŭras {turns} temperojn, se vi trovas nenion; kiam vi trovas ion, ĝi povas daŭri {long} temperojn: la ŝanco estas {low} je nivelo {first} kaj {high} ekde nivelo {last} (ĉe la klaso {rogue}: {rogueLow} kaj {rogueHigh}). La distancon ŝanĝas {ring}. Pri rimarkado dum irado vidu la sekcion {noticing}.',
  regeneration:
    'Se vi ne estas malsatega, via sano regeneriĝas je {health} en ĉiuj {turns} temperoj. Vidu: {regen}.',
  strengthLinks: 'Povo: {potion} altigas ĝin; legu pri {short} kaj pri {damage}.',
  lowStrength: 'nesufiĉa povo',
  spareStrength: 'via damaĝo',
  comboLink: 'la tabelo de fraparoj',
  armorShared: 'Komune al ĉiuj klasaj kapabloj',
  armorKit:
    'Klasan defendaĵon oni faras per {kit}, kiun faligas la ĉefmonstro {king} en la keletaĝo {depth}.',
  upgradingSection: '“Plibonigo de aĵoj”',
  noticingSection: '“Rimarkado de kaŝitaj aferoj”',
  levelsSection: '“Sperto kaj niveloj de la heroo”',
  wandsLink: 'pri vergoj',
} satisfies WikiTranslation<typeof en>;
