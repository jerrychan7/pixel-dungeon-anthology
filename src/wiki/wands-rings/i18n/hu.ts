import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Minden gyűrű',
  looks: 'Kinézet azonosítás előtt (minden játékban megkeverve)',
  charges: 'Töltet',
  recharge: 'Kör töltetenként',
  mageRecharge: 'Kör töltetenként (mágus)',
  uses: 'Használat az eltörésig',
  wornTurns: 'Viselt kör az eltörésig',
  never: 'Soha',
  melee: 'Közelharci sebzés',
  notSold: 'A boltok nem árulnak sem pálcát, sem gyűrűt.',
  share: 'Részarány a véletlenszerű pálcák között',
  onTarget: 'Sebzés',
  jump: 'Sebzés átugrás után',
  water: 'Sebzés vízben',
  range: 'Hatótáv (mező)',
  oneTarget: 'Egy célpont',
  twoTargets: 'Két célpont',
  threeTargets: 'Három célpont',
  burning: 'Égés (kör)',
  radius: 'Hatósugár (mező)',
  centerDamage: 'Sebzés középen',
  edgeDamage: 'Sebzés a szélen',
  paralysisChance: 'Bénulás középen',
  poisonTotal: 'Összes sebzés',
  effectTurns: 'Időtartam (kör)',
  actionTime: 'Egykörös cselekvés ideje eleinte (kör)',
  sheep: 'Birkák száma',
  sheepTurns: 'Birkák fennmaradása (kör)',
  blinkDistance: 'Távolság (mező)',
  reachDistance: 'Elérés (mező)',
  accuracy: 'Pontosság',
  evasion: 'Kitérés',
  actionCost: 'Egy cselekvés időigénye',
  regenTurns: 'Kör életerőpontonként',
  hungerRate: 'Éhezés üteme',
  wake: 'Alvó ellenség felébred (körönként)',
  spot: 'Kóborló ellenség észrevesz (körönként)',
  noRingOf: '{label}, gyűrű nélkül: {value}',
  noRing: 'Gyűrű nélkül: {value}',
  powerBonus: 'Pálcaszint változása',
  resist: 'Ellenállás esélye',
  debuffTime: 'Negatív hatás időtartama',
  seed: 'Mag',
  dew: 'Harmatcsepp',
  recharging:
    'A hátizsákban lévő pálcák is visszatöltődnek. A mágusnál minél magasabb a pálca szintje, annál gyorsabban.',
  generatedWand:
    'A véletlenszerűen létrejött pálca szintje +{a} ({zero}), +{b} ({one}) vagy +{c} ({two}).',
  meleeRule: 'Pálcát közelharci fegyverként csak a mágus vehet fel.',
  mergeExample: 'Például +{a} és +{b} egyesítve +{result}.',
  slowness:
    'Minél több kör van hátra, annál lassabb a célpont. A hatás múlásával újra felgyorsul, ezért a játékbeli leírásban szereplő „fele sebesség” nem pontos. Egy újabb lövés ideje hozzáadódik a hátralévő időhöz.',
  amok: 'Egy újabb lövés ideje hozzáadódik a hátralévő időhöz.',
  flock:
    'A birkákat nem lehet megölni, eltakarják a kilátást, és működésbe hozzák az alattuk lévő csapdákat. Szűk helyen kevesebb lehet belőlük.',
  ringBreak:
    'A +{from} vagy magasabb szintű gyűrűk viselés közben kopnak. A törött gyűrű +{broken} szinten működik.',
  stackAdd: 'Két ilyen gyűrű szintje összeadódik. Két +{one} gyűrű együtt: {value}.',
  stackSatiety: 'Két ilyen gyűrű szintje összeadódik. Két +{one} gyűrű együtt: {value}.',
  stackMending: 'Két ilyen gyűrű szintje összeadódik. Két +{one} gyűrű együtt: {value}.',
  haste: 'A pálcák körönkénti visszatöltődését és a körönkénti éhezést nem gyorsítja fel.',
  shadows:
    'A táblázat olyan ellenségre vonatkozik, amely {distance} mezőnyire van, lát téged, és nem repül. A közelebbi ellenségek könnyebben észrevesznek.',
  elementsSources: 'Források, amelyeknek ellenáll:',
  fromAvalanche: 'középen; kifelé kisebb',
  missileCharges: 'Töltet ({wand})',
  missileAt: '{wand}: sebzés +{base} szinten',
  battlemage: '{name}: többletsebzés',
  disenchant:
    'Varázstalanítás (csak fejlesztett pálcánál): a {wand} megsemmisül, és egy másik pálca szintje eggyel nő. Ez {turns}be telik.',
  lightning:
    'A villám az eltalált lény melletti véletlenszerű lényre ugrik át, és addig ugrál tovább, amíg van még érintetlen lény és maradt sebzés, egyre kisebb sebzéssel. Téged is eltalálhat. A vízben álló lények kétszeres sebzést szenvednek, kivéve, ha repülnek. Az {ring} ellenállást adhat ellene.',
  disintegration:
    'A sugár a hatótávon belül mindenkin áthalad, aki az útjában áll, és minden további lény növeli a sebzést mindegyiküknél. Elpusztítja az ajtókat és a táblákat, és letapossa a magas füvet. A {ring} a hatótávját nem változtatja meg.',
  firebolt:
    'A becsapódás mezőjét és az útba eső gyúlékony mezőket is felgyújtja. Ez a hatás: {burning}, legfeljebb {turns}ig tart; idő előtt kialudhat, és a víz is eloltja.',
  power:
    'A pálcák sebzését, időtartamát és hatótávját változtatja (a tölteteket és a visszatöltődést, a közelharci sebzést és a {wand} hatótávját nem). A pálca hatása soha nem csökken +{base} szint alá.',
  detection:
    'Felvételkor egyszeri keresést végez. Két gyűrű közül csak a magasabb pozitív szint számít, a negatív szintek pedig összeadódnak.',
  haggler:
    'A bolti vételár az eredeti ár {factor}-a lesz; az eladási ár nem változik. Nem fejleszthető, és soha nem törik el.',
  elements:
    'Az ellenállás nem immunitás: ha sikerül, egy {amount} sebzésű találat helyette {damage} sebzést okoz. Az időtartam oszlopa csak azokra a forrásokra hat, amelyek figyelembe veszik ezt a gyűrűt, köztük ezekre: {list}. A rögzített időtartamok, például a {avalanche} okozta bénulás, nem változnak.',
  allWands: 'Minden pálca',
  selfCondition: 'ha a hatás téged ér',
  searchRadius: 'Keresés hatósugara mezőben (keresés és járás közben)',
  noticeChance: 'Esély rejtett mezőnként járás közben, a gyűrű nélkülihez képest',
  herbalism:
    'Esélyek minden letaposott magas fűnél. A negatív szintű gyűrű mindkét zsákmányt megszünteti, akár átkozott, akár nem; a pozitív szintű átkozott gyűrű így is növeli az esélyt. Néhány kihívás teljesen megszünteti ezt a zsákmányt.',
  grassWall: 'Magas füves mezők: hosszú falra lőve',
  grassTarget: 'Magas füves mezők: nyílt terepen álló lényre lőve',
  selfZap:
    'Ha közvetlenül melletted lévő falra vagy más, nem járható dologra célzol (csukott ajtóra nem), a lövedék rajtad áll meg. Hogy ez mit tesz, azt minden pálcánál leírjuk.',
  selfHit: 'Szomszédos falra célozva téged talál el.',
  selfLightning: 'Szomszédos falra célozva a villám téged talál el, és rólad tovább is ugorhat.',
  selfAvalanche:
    'Szomszédos falra célozva a sziklák körülötted hullanak le, és téged is eltalálnak.',
  selfRegrowth:
    'Szomszédos falra célozva: ha padlón vagy füvön állsz, magas fű nő alattad, és gyökeret eresztesz.',
  selfTeleport: 'Szomszédos falra célozva véletlenszerű helyre teleportálódsz.',
  selfAmok: 'Szomszédos falra célozva {turns}ig ezt a hatást kapod: {vertigo} (nem Ámok).',
  selfFlock: 'Szomszédos falra célozva a birkák körülötted jelennek meg.',
  selfBlink: 'Szomszédos falra célozva a helyeden maradsz.',
  selfNothing: 'Szomszédos falra célozva semmi sem történik, de egy töltet elfogy.',
  teleport: 'A fejlesztés nem változtat a teleportálás hatásán.',
  wandBreak:
    'Csak a fejlesztett pálcák kopnak. A törött pálca megtartja a töltethatárát, de a hatása, a közelharci sebzése és a mágusnál a visszatöltődés sebessége visszaesik +{base} szintre; a {wand} hatótávja megmarad.',
  zapTime:
    'A lövés {turns}be telik, akkor is, ha nincs több töltet (ilyenkor semmi sem történik). A lövedék átrepül az üres mezőn, amíg falnak vagy a kilátást elzáró dolognak, például csukott ajtónak vagy magas fűnek nem ütközik. Az útban álló lények megállítják, kivéve ezeknél: {through}.',
  merge:
    'Egyesítés: két azonos fajtájú pálca közül az, amelyiken az egyesítést indítod, elhasználódik, a kiválasztott pedig a két szint közül a magasabbat kapja meg plusz egyet. Az elhasznált pálcában maradt töltetek elvesznek. Ez {turns}be telik.',
  battlemageRule:
    'Ha a {name} pálcával üt, először kap egy töltetet (ha a találat sebez, és a pálca nincs tele), majd a meglévő töltetek számával megegyező többletsebzést okoz, tehát ha a páncél elnyeli az ütést, és nincs töltet, semmi sem adódik hozzá. Teli pálcánál is jár a többletsebzés, a pálca pedig kicsit kopik. A legnagyobb többletsebzés megegyezik a töltethatárral, ezért ennél a pálcánál nagyobb: {wand}.',
  regrowth:
    'Az útba eső sima padlón fű nő. Ha a mező, ahol a lövedék véget ér, padló vagy fű, onnan magas fű terjed szét, és aki benne áll, ezt a hatást kapja: {roots}. Hogy mennyi nő, az a környező falaktól függ.',
  avalanche:
    'A sziklák ott hullanak le, ahol a lövedék véget ér, és megsebzik a területen lévő lényeket, téged is. A túlélők {turns}ig bénultak lehetnek; a további sebzés ezt korábban megszüntetheti. A sebzés és a bénulás esélye a középponttól távolodva csökken. A terület minden csapdája működésbe lép, a magas fű pedig letaposódik.',
  blink:
    'Addig jutsz el, ameddig a lövedék, de legfeljebb az alábbi távolságra. Ha egy lény az útban áll, mellette állsz meg. Az érkezés működésbe hozhat egy csapdát, vagy szakadékba ejthet.',
  reach:
    'Az útba eső mezőkön a csapdák működésbe lépnek, a magas fű letaposódik, a nyitott ajtók becsukódnak. Az első útba kerülő lény helyet cserél veled. Az első tárgykupac megállítja: a szabadon heverő tárgyak hozzád kerülnek; a ládák, sírok és csontmaradványok távolról kinyílnak; az eladó árukhoz, a lezárt ládákhoz és a kristályládákhoz nem nyúl.',
  satiety:
    '+{stop} szinten az éhség nem nő tovább; ha az összeadott szint ennél is magasabb, az éhség csökken. Ha már éhezel, a gyűrű semmit sem tesz.',
  gasElectric: 'mérgező gáz, villámcsapdák',
  ringShare:
    'Az {haggler} és a {thorns} soha nem jelenik meg véletlenszerűen. A többi {count} gyűrű mindegyike a véletlenszerű gyűrűk {share}-át teszi ki.',
  ringLevels:
    'A véletlenszerűen talált gyűrű szintje {goodLevels} ({good}), vagy átkozott, {badLevels} szinttel ({bad}). Az {haggler} és a {thorns} szintje mindig +{fixed}. A küldetés jutalma, amelyet a {imp} ad, magasabb szintű, de átkozott. Az átkozott gyűrűt nem lehet levenni, amíg le nem kerül róla az átok, például ezzel: {scroll}. Egy gyűrű felvétele {turns}be telik.',
  wandmakerWand:
    'Az {wandmaker} egy szinttel magasabb pálcát ad, mint a véletlenszerűen létrejövők.',
  cursedPrice:
    'A negatív szintek árai átkozott gyűrűre vonatkoznak; ha lekerül róla az átok, az eladási ár: {list}.',
  accuracyNote: 'Ez a szorzó a pontosságod értékére hat, nem a találati esélyre: lásd {page}.',
  evasionNote: 'Ez a szorzó a kitérésed értékére hat, nem a kitérés esélyére: lásd {page}.',
  thorns:
    'Csak a normál támadások verődnek vissza: a páncélod után megmaradt sebzés egy véletlenszerű része, {amount} sebzésű találatnál {damage}. Nem verődik vissza ez a négy: a {shaman} távoli villáma, a {warlock} lövedéke, a {eye} pillantása és az {fist} távolsági támadása. Nem fejleszthető, és soha nem törik el.',
  shopkeeper:
    'A {shopkeeper} elmegy, amint sebzés vagy hatás éri, ezért vigyázz azokkal a pálcákkal, amelyek több lényt is eltalálnak.',
  effectNote: 'A {ring} megváltoztatja a pálcahatások erejét, a teleportálás kivételével.',
  poison: 'A méreg minden körben sebez, a vége felé egyre kevesebbet.',
  higher: '+{level} szinten:',
  tableTop:
    'A táblázatok +{shown} szintig vannak felsorolva; a magasabb szintek ugyanazt a szabályt követik.',
  onlyFirst:
    'Ezekből a gyűrűkből két darab hatása nem adódik össze: {power}, {elements}, {herbalism}. Csak az egyik működik, általában az, amelyiket előbb vetted fel. Ha azt fejleszted vagy eltörik, a másik veszi át a helyét.',
  teleportFails: 'Semmi sem teleportálódik itt: {floors}, valamint az utolsó emeleten.',
  startsWith: 'A {hero} eggyel kezd.',
  startsOnly: 'A {hero} eggyel kezd; véletlenszerűen soha nem jelenik meg.',
  foundRange: 'körülbelül {min}–{max}%, ennek körülbelül {vault}%-a itt: {room}',
  foundSame: 'körülbelül {max}%, ennek körülbelül {vault}%-a itt: {room}',
  meatOnly: 'csak ettől: {meat}',
} satisfies WikiTranslation<typeof en>;
