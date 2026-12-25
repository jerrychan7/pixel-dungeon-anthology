import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Lehetséges külsők',
  scrollLooks: 'Lehetséges rúnák',
  drinking: 'Megivás',
  throwing: 'Eldobás',
  reading: 'Elolvasás',
  where: 'Lelőhely',
  potionShare: 'Részarány a véletlen bájitalok közt',
  scrollShare: 'Részarány a véletlen tekercsek közt',
  notRandom: 'véletlenszerűen soha nem bukkan fel',
  notSold: 'nem árulják',
  startKnown: 'Kezdettől azonosítva ezeknél a kasztoknál: {classes}',
  region: 'Emeletek',
  count: 'Darabszám',
  average: 'Átlag',
  quota: 'Régiónként félretett mennyiség, egy teljes játékra számolva:',
  lost: 'A kazamata {depth}. emeletén a neki félretett tárgyak soha nem jelennek meg, így ez a rész elvész.',
  inShop: 'Minden bolt legalább {n} darabot árul.',
  inRoom: 'Ahol van ilyen szoba: {room}, azon az emeleten egy ilyen bájital is akad.',
  brew: '{pot}: ebből a magból {n} darab {chance} eséllyel ezt a bájitalt adja: {seed}',
  brewOne:
    '{pot}: egy ilyen mag és {others} másik mag {chance} eséllyel ezt a bájitalt adja: {seed}',
  fromWell: 'Akkor kapod meg, ha ezt dobod a kútba ({well}): {from}',
  fromAltar: 'Jutalom, ha elég lényt áldozol fel ebben a szobában: {room}',
  noHealing: 'A „{challenge}” kihívásban arany van helyette.',
  potionRandom:
    'Minden játékban újrakeveredik, hogy melyik szín melyik bájital. Amíg egy bájitalt nem ismersz, a színe a neve.',
  potionUnknownPrice: 'Minden azonosítatlan bájital ugyanannyit ér:',
  potionThrowRule:
    'Az eldobott bájital ott törik össze, ahová esik. Kútban és szakadékban nem törik el. Ha a saját lábadhoz dobod, az ugyanaz, mintha meginnád.',
  potionAsk:
    'Ha már ismered, a játék rákérdez, mielőtt meginnád ezeket: {harmful}, vagy eldobnád ezeket: {helpful}.',
  potionWell:
    'A kútba ({well}) dobott bájitalból másik bájital lesz. Kivétel: az {strength} és a {might} egyaránt erre változik: {might}.',
  healDrink: 'Visszaadja a teljes életerőt, és megszünteti ezeket: {effects}',
  expDrink: '{n} szintet lépsz.',
  strengthDrink: 'Erő +{n}, végleg.',
  mightDrink: 'Erő +{str} és maximális életerő +{hp}, végleg.',
  buffDrink: '{turns} körig ezt a hatást kapod: {effect}.',
  invisibilityEnds:
    'Ha ellenség van a látótérben, a közelharci támadás, a pálca használata, a tekercs olvasása és a harcospáncél ugrása véget vet neki. A dobófegyverek nem.',
  noEffectThrown:
    'Ha nem a saját lábadhoz dobod, ezek csak összetörnek, senkire nem hatnak, és azonosítatlanok maradnak: {list}',
  breaksInSight: 'Ha látod, hogy ezek valamelyike összetörik, azonosítod: {list}',
  asDrunk: 'Ha ezek valamelyikét megiszod, a saját lábadnál törik össze: {list}',
  gasSpread:
    'Terjedő felhőt ereszt ki. Nyílt terepen legfeljebb {tiles} mezőt borít be, és körülbelül {turns} kör múlva eloszlik; a falak mindkettőn változtatnak.',
  toxicHurts:
    'A felhőben lévő lények, téged is beleértve, minden körben sebződnek, kivéve, ha immunisak. A sebzés a maximális életerővel és az emelettel nő:',
  maxHealth: 'Maximális életerő {n}',
  paralyses:
    'A felhőben lévő lények, téged is beleértve, ha nem immunisak, ezt a hatást kapják: {effect}. A felhő elhagyása után még {turns} körig tart. Sebzés hatására hamarabb is véget érhet.',
  gasesCancel:
    'Ahol találkoznak, a {toxic} gáza eltünteti a {paralytic} nála ritkább gázát, és közben maga nem ritkul.',
  flameBreaks:
    'Felgyújtja a mezőt; ha nincs mi elégjen, {turns} körig tart. A tűz átterjed a szomszédos gyúlékony dolgokra, például a fűre és az ajtókra.',
  burningDoes:
    'A tűzben álló lény, ha nem immunis, ezt a hatást kapja: {effect}. Körönként {damage} sebzést szenved, legfeljebb {turns} körig. A víz eloltja, kivéve, ha lebegsz. Amíg égsz, a hátizsákodban szabadon (nem táskában) lévő tekercsek eléghetnek.',
  frostBreaks:
    'Lefagyasztja a legfeljebb {reach} lépésre lévő mezőket (falon át nem), és eloltja ott a tüzet.',
  frozenDoes:
    'Az ott lévő lények, téged is beleértve, ha nem immunisak, {turns} körig ezt a hatást kapják: {effect}, és nem tudnak cselekedni. Bármilyen sebzés véget vet neki. Az égést is megszünteti.',
  purityClears:
    'Eltünteti a {toxic} és a {paralytic} gázát legfeljebb {reach} lépésnyire. Csak akkor azonosítod, ha volt eltüntethető gáz, vagy te is a hatósugáron belül vagy.',
  scrollRandom:
    'Minden játékban újrakeveredik, hogy melyik rúna melyik tekercs. Az {wipe} mindig ugyanúgy néz ki.',
  scrollUnknownPrice: 'Minden azonosítatlan tekercs ugyanannyit ér:',
  scrollRule:
    'Az olvasás egy körbe telik, és azonosítja a tekercset (a {mirror} csak akkor azonosul, ha legalább egy {image} megjelenik). Elvakítva nem tudsz olvasni.',
  scrollBurns:
    'A földön szabadon heverő tekercsek elégnek a tűzben, kivéve ezt: {wipe}. Ha égsz, a {holder} belsejében lévő tekercsek biztonságban vannak.',
  scrollChallenge:
    'A „{challenge}” kihívásban a tekercsek helyén arany van, kivéve ezeket: {upgrade}, {wipe}.',
  identifyRead: 'Válassz egy tárgyat, és azonosítja.',
  mappingRead: 'Felfedi az egész emeletet, a rejtett ajtókkal és csapdákkal együtt.',
  rechargeRead: 'Teljesen feltölti az összes nálad lévő pálcát.',
  uncurseRead:
    'Leveszi az átkot arról, amit viselsz, és ami közvetlenül a hátizsákodban van (a benne lévő táskák tartalmáról nem), és megszünteti ezt a hatást: {effect}.',
  teleportRead: 'Az emelet egy véletlenszerű pontjára visz.',
  teleportFails: 'Ezeken az emeleteken nem mozdulsz el, a tekercs mégis elhasználódik: {floors}',
  challengeRead:
    'Az emelet szörnyei megtudják, hol vagy, és elindulnak feléd, és minden {mimic} leleplezi magát. A látótérben lévő szörnyek ezt a hatást is megkapják: {effect}, annyi körig, ahány lépésre vannak tőled.',
  terrorRead:
    'A látótérben lévő szörnyek {turns} körig menekülnek előled ezzel a hatással: {effect}. Az első kör utáni sebzés véget vet neki.',
  lullabyRead: 'A látótérben lévő szörnyek elalszanak, amíg valami fel nem ébreszti őket.',
  psionicRead:
    'A látótérben lévő szörnyek sebződnek, és {target} körig ezt a hatást kapják: {effect}. Te is megkapod, {hero} körig.',
  psionicDamage: 'A sebzés a szörny maximális életerejétől függ:',
  mirrorRead:
    'A melletted lévő szabad mezőkre legfeljebb {images} hasonmást idéz meg rólad ({image}). Egymás után siklanak ki belőled, és azokkal a szörnyekkel harcolnak, amelyeket ők maguk látnak.',
  mirrorImage:
    'Mindegyiknek {health} életereje van, és egyetlen saját találata után eltűnik. A te pontosságodat kapja, a sebzése pedig egyszer, a megjelenésekor dől el. A {toxic} gáza és ez a hatás nem árt neki: {burning}.',
  upgradeRead:
    'Válassz egy tárgyat: {n} szintet fejlődik, és lekerül róla az átok. A törött tárgy nem kap szintet, hanem megjavul.',
  enchantRead:
    'Válassz egy fegyvert vagy páncélt: véletlenszerű bűbájt vagy varázsjelet kap, lekerül róla az átok, és megjavul.',
  wipeRead:
    'Megöli az emeleten lévő lényeket, a főellenségek kivételével. A küldetésadók és a boltosok is meghalnak. A tapasztalat és a zsákmány a szokásos szabályok szerint jár.',
  wipeShop:
    'Az eladásra kínált áru ingyenes lesz, és minden ládának álcázott {mimic} közönséges kupaccá válik.',
  wipeBurns:
    'Ha a hátizsákodban szabadon van, miközben égsz, és a tűz ezt a tekercset választja ki, {chance} eséllyel elég.',
  wipeBag:
    'A többi tekercshez hasonlóan ez is betehető ide: {holder}. Ott a saját égésed nem éri el.',
  shopkeeper:
    'Ha úgy olvasod el ezek valamelyikét, hogy a látótérben van a {shopkeeper}, elmegy, és az áru eltűnik: {list}',
  unaffected: 'Nem hat ezekre: {list}',
  resisted: 'Kisebb lehet a sebzése ezek ellen: {list}',
  whenDrunk: 'ha megiszod',
  inFrost: 'a fagyás területén',
  rageCondition: 'a látótérben lévő szörnyek; a körök száma a lépésekben mért távolság',
  onEnemies: 'a látótérben lévő szörnyek',
  onYou: 'a tekercs olvasója',
  shopOnFloors: 'Bolti ár (emelet: {floors})',
  immunityBlocks:
    'Amíg immunis vagy, a {gas} gáza nem árt neked, és ezeket a hatásokat sem kapod meg: {list}',
  images: 'A látótérben lévő saját hasonmásodra ({image}) is hatnak ezek: {list}',
  deaf: 'Ezek nem jönnek oda: {list}',
  wipeSkeleton: 'A {skeleton} halálakor továbbra is szétrobban, és megsebezhet.',
  noneChance: 'Egy sincs',
  shopRandomPotions: 'Ezen felül minden bolt {n} véletlenszerű bájitalt is árul.',
  shopRandomScrolls: 'Minden bolt véletlenszerű tekercseket is árul, darabszám: {n}.',
  laboratory:
    '{room}: az itt heverő bájitalok száma {n}. Lehet köztük az adott emeletnek félretett példány is.',
  library:
    '{room}: az itt heverő tekercsek száma {n}. Lehet köztük az adott emeletnek félretett példány is.',
  brewQuest:
    'Az {wandmaker} egyik küldetéséhez ez kell: {seed}. Ha bájitalt főzöl belőle, azt a küldetést nem tudod teljesíteni.',
  brewMore:
    'Ha egyszerre {n} darabnál több magból álló halmot teszel ide: {pot}, mind elhasználódik egyetlen bájitalra. Véletlenszerű bájital egy a magok számához eséllyel lesz belőle, ezért minél több a mag, annál valószínűbb a hozzá tartozó bájital.',
  foundNone: 'A kazamata {depth}. emeletén egy sincs.',
  frozenElemental: 'A {elemental} a megfagyás pillanatában {damage} sebzést is elszenved.',
  pickRule:
    'Ezeknél választanod kell egy tárgyat: {list}. Ha azonosítatlan tekercsnél lemondasz a választásról, és ezt megerősíted, a tekercs elhasználódik, és eltelik a kör. Az ismert tekercs visszakerül a hátizsákba, és nem telik el kör.',
  mindVisionRule:
    'Amíg ez a hatás rajtad van: {effect}, az emelet minden szörnye és a {shopkeeper} is látótérben lévőnek számít ezeknél: {list}',
  rageMeans:
    '{effect}: ettől a szörnyek még látnak. A hatás csak annyi, hogy mozgás közben már nem kerülik a csapdákat és a többi veszélyes mezőt.',
  labFloors: 'Ezeken az emeleteken gyakran van {room}: {floors}.',
  foundSplit:
    'körülbelül {lab} azokon a normál emeleteken, ahol gyakran van laboratórium, körülbelül {other} a többi normál emeleten',
  foundEven: 'normál emeleten körülbelül {chance}',
  quotaFloorTitle: 'Ekkora eséllyel kerül egy emeletre a félretett példányok egyike:',
  upgradeMayStrip:
    'Ha megbűvölt vagy varázsjeles tárgyat fejlesztesz, a bűbáj vagy a varázsjel elveszhet. Esélyek: {page}',
  potionRulesTitle: 'Minden bájitalra érvényes szabályok',
  scrollRulesTitle: 'Minden tekercsre érvényes szabályok',
  potionRiskTitle: 'Azonosítatlan bájital megivása',
  scrollRiskTitle: 'Azonosítatlan tekercs elolvasása',
  riskWhat: 'Mi történik',
  riskShare: 'Részarány',
  potionRiskNote:
    'A részarányok a véletlenszerűen előállított bájitalok közt értendők; a félretettek, például az {strength}, nem számítanak bele. A már ismert fajta nem lehet az ismeretlen, ezért a részarányok eltolódnak.',
  scrollRiskNote:
    'A részarányok a véletlenszerűen előállított tekercsek közt értendők; a félretettek, például a {upgrade}, nem számítanak bele. A sorok átfedik egymást. A már ismert fajta nem lehet az ismeretlen, ezért a részarányok eltolódnak.',
  riskToxic: 'Mérgező gáz a lábadnál: {potion}',
  riskParalytic: 'Bénítógáz a lábadnál: {potion}',
  riskFlame: 'Lángra kapsz: {potion}',
  riskFrost: 'Megfagysz: {potion}',
  riskSafe: 'Semmi ártalmas',
  riskChallenge: 'Az emelet szörnyei rád törnek: {scroll}',
  riskBlind: 'Elvakulsz (a látótérben lévő szörnyek sebződnek): {scroll}',
  riskTeleport: 'Az emelet egy másik pontjára kerülsz: {scroll}',
  riskPick: 'Tárgyat kell választanod; ha lemondasz, és megerősíted, kárba vész: {scroll}',
  riskShop: 'A látótérben lévő boltos elmegy, és az áru eltűnik: {scroll}',
  inGas: 'a gázában',
  inFire: 'az általa gyújtott tűzben',
  ordinaryFloors: 'Normál emelet az, amelyik nem főellenséges emelet, és bolt sincs rajta.',
  potionShopkeeper:
    'Ha ezek valamelyikét ott töröd össze, ahol a {shopkeeper} áll, elmegy, és az áru eltűnik: {list}',
} satisfies WikiTranslation<typeof en>;
