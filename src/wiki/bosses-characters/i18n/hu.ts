import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler:
    'Ez az oldal leírja, hogyan harcolnak a főellenségek, milyen értékeik vannak, és mit hagynak hátra.',
  generalRules: 'Általános szabályok',
  resistNote:
    'Ellenállás: az adott forrás sebzése véletlenszerű érték nulla és a teljes érték között. Immunitás: semmilyen hatása nincs.',
  bossHitNote:
    'Az oldalon szereplő találati esélyek olyan harcosra vonatkoznak, akinek a szintje megegyezik az emelet számával, és nincs rajta felszerelés.',
  wipeNote: 'Az eltörlés tekercse nem öli meg az öt főellenséget és a két öklöt.',
  resists: 'Ellenáll ezeknek',
  immune: 'Immunis ezekre',
  toxicGas: 'mérgező gáz',
  sleep: 'varázsálom',
  special: 'Viselkedés',
  quest: 'Küldetés',
  reward: 'Jutalom',
  oneOf: 'Ezek egyike',
  army: 'Élőholt törpék',
  fistsAlive: 'Élő öklök',
  damageTaken: 'Elszenvedett sebzés',
  lifeDamage: 'Emelet, ahol a bödön eltört',
  onHit: 'ha a támadása talál',
  rockCondition: 'minden lépésekor, ha mellette állsz',
  tomeCondition:
    'Nem hagyja hátra, ha ennek a kasztnak már megvan a kiválóságmedálja, és még nem választottál alosztályt: ilyenkor a kötettel kezded a játékot.',
  thornsCondition: 'mindig +{level}',
  ghostWeaponCondition: 'ha a fegyvert választod',
  ghostArmorCondition: 'ha a páncélt választod',
  wandCondition: 'a két felkínált pálca egyike; egyet vihetsz el',
  pickaxeCondition: 'a küldetésre kölcsönadja, aztán visszaveszi',
  gooArena: 'Amint elmozdul, a felfelé vezető lépcsőt elönti a víz, amíg meg nem hal.',
  gooWater: 'Vízben állva minden körben {healing} életerőt gyógyul.',
  gooOoze: 'Minden találata {chance} eséllyel okozza rajtad ezt a hatást: {effect}.',
  gooPump:
    'Amikor támadhatna, {chance} eséllyel inkább felpumpálja magát, és ez {turns} körig tart.',
  gooBlow:
    'A felpumpált támadás {damage} sebzést okoz. Ha melletted áll, {adjacent} eséllyel talál el. Egy mezővel távolabbról átugrik hozzád, és {leap} eséllyel talál el.',
  gooCancel: 'Ha kilépsz a hatótávolságából, a felpumpálás elvész.',
  tenguArena:
    'Akkor jelenik meg, amikor belépsz a kamrájába. Az ajtó zárva marad, amíg meg nem hal.',
  tenguRange: 'Akadálytalan egyenes vonalban bármilyen távolságból dob.',
  tenguJump:
    'Ha látja a célpontját, de nem tudja megtámadni, gyaloglás helyett teleportál. A sorban {n}. támadásától kezdve, ha mellette állsz, támadás helyett elteleportál, és elölről kezdi a számolást.',
  tenguTraps:
    'Minden teleportálás néhány inaktív csapdát látható mérgezettdárda-csapdává változtathat. A falak mentén körbefutó mezősor sosem változik.',
  dmArena:
    'Akkor jelenik meg, amikor elhagyod a kezdőszobát, és a visszaút zárva marad, amíg meg nem hal.',
  dmGas: 'Ahol áll, mérgező gázt ereszt ki, és maga immunis rá.',
  dmRocks:
    'Minden lépésekor köveket ráz le az egyik körülötte lévő mezőre. Egy adott mezőt {chance} eséllyel talál el. Aki ott van, {turns} körig bénult.',
  dmStay: 'Amíg melletted áll, nem lép.',
  dmRepair:
    'Ha inaktív csapdára lép, megjavítja magát: véletlenszerű mennyiséget gyógyul, amely kisebb a hiányzó életerejénél.',
  kingArena:
    'Akkor jelenik meg, amikor elhagyod a kezdőkamrát. Az ajtó zárva marad, amíg meg nem hal.',
  kingSummon:
    'Amíg a megengedettnél kevesebb élőholt törpéje van, támadás helyett egy lábazathoz megy, és ott idézi meg őket. A két lábazatot felváltva használja.',
  kingBlock:
    'Nem tud idézni, ha a kiszemelt lábazaton valaki más áll. Ha viszont megtámadja a rajta álló ellenséget, átvált a másik lábazatra, és ott idézhet, ha az szabad.',
  kingArmy: 'Minél kevesebb az életereje, annál több élőholt törpét tart fenn:',
  kingAfter: 'A szolgái a halála után is megmaradnak.',
  undeadStun: 'Minden találata {chance} eséllyel megbénít {turns} körre.',
  yogArena:
    'A két öklével együtt jelenik meg, amint lelépsz a lépcsőről. A felfelé vezető lépcső eltűnik, amíg meg nem hal.',
  yogStill:
    'Nem mozog és nem támad. Ha sebzést kap, az öklök odamennek hozzá. Ha megölöd, az öklök is elpusztulnak.',
  yogShare: 'Az öklök védik:',
  yogReload:
    'Az eredeti játékból megtartott hiba: betöltéskor az öklök száma nem törlődik. Ha harc közben kilépsz a főmenübe, és a játék újraindítása nélkül töltöd be újra a mentést, Yog-Dzewa a sebzés {reloaded}-át kapja meg. A két ököl halála után is csak {after}-át, amíg újra nem indítod a játékot.',
  yogAssassin: 'Az {assassin} meglepetésszerű támadásának többletsebzése hat rá (lásd: {page}).',
  yogLarva:
    'Ha közelharcban vagy dobófegyverrel eltalálod, és van mellette hely, megjelenik mellette egy új szörny: {larva}.',
  fistWater: 'Vízben állva minden körben {healing} életerőt gyógyul, akár a maximumon felül is.',
  fistFire: 'A körülötte lévő mezőket lángban tartja.',
  fistRanged:
    'Akadálytalan egyenes vonalban távolról is támad, és {chance} eséllyel talál el. Ez kétszer annyi ideig tart.',
  larvaBorn: 'Akkor születik, amikor közelharci vagy dobott támadás éri ezt a lényt: {yog}.',
  noArmorReduce: 'A páncél nem csökkenti a távolsági találat sebzését.',
  floorsOnce:
    'Játékonként legfeljebb egyszer, ezek egyik emeletén (mindegyiken {chance} eséllyel): ',
  ghostKinds:
    'Három kérés egyike, mindegyik {chance} eséllyel. Csak a kísértet emeletén elejtett szörnyek számítanak.',
  ghostRose:
    '{item}: ölj patkányokat, gnollokat vagy rákokat, amíg az egyik hátra nem hagyja. Az első ölésnél az esély {chance}, és legfeljebb {max} szörnyet kell megölnöd.',
  ghostRat:
    '{item}: miután elvállaltad, a következő ilyen ölésed előhoz egy szörnyet, amely magánál hordja: {rat}.',
  ghostCurse:
    'Vagy a kísértet azt kéri, hogy szabadítsd meg: ha beleegyezel, átváltozik, és ez lesz belőle: {curse}. Győzd le, aztán beszélj a kísértettel.',
  ghostReward:
    'Válassz egy fegyvert vagy egy páncélt. Mindkettő a kísértet megjelenésekor dől el, és azonosítva kapod meg.',
  ghostEnchant:
    'A fegyver körülbelül {weapon} eséllyel megbűvölt, a páncél {armor} eséllyel varázsjeles.',
  ghostNoArmor: 'A „{challenge}” kihívással a felkínált páncél egy megromlott szövetpáncél.',
  ghostLevels: 'Fejlesztési szint, a fegyvernél és a páncélnál azonos esélyekkel:',
  ghostOdds:
    'Hogy melyik darab lesz, attól függ, hány ilyet hozott létre addig a játék: {potion}. Minél többet, annál valószínűbb a nagyobb erőigényű felszerelés. Részarányok {runs} legenerált játék alapján:',
  wmKinds: 'Három kérés egyike. Először mindegyiket {chance} eséllyel sorsolja ki:',
  wmBerry: '{item}: a növény valahol azon az emeleten nő.',
  wmDust: '{item}: azon az emeleten, egy kupac csontmaradványban.',
  wmFish:
    '{item}: a vízben rejtőzik. Ha az emeleten több mint {limit} vízmező van, ezt a kérést a másik kettő egyike váltja fel.',
  wmShares: 'Teljes játékokban a kérések megoszlása:',
  wmReward:
    'Vidd vissza neki, és válassz a két pálca közül: egy harci vagy egy nem harci pálca. A választásig nem látod, melyik pálca az. A pálca azonosítva van.',
  wandLevels: 'A pálca fejlesztési szintje:',
  wmBattle: 'Harci pálca, ezek egyike',
  wmOther: 'Nem harci pálca, ezek egyike',
  bsKinds:
    'Két feladat egyike, mindegyik {chance} eséllyel. Kölcsönad neked egy szerszámot, amelyet utána visszavesz: {pickaxe}.',
  bsGold:
    'Hozz neki {n} darabot ebből: {item}. A barlangok emeletein lévő erekből bányászhatod ki a csákánnyal. Az összes nálad lévő ércet elveszi.',
  bsMine:
    'Egy ér kibányászása {turns} körbe telik (a felszedéssel együtt), és {hunger} ponttal növeli az éhséget, kivéve, ha már éhezel (lásd: {page}).',
  bsBlood:
    'Vagy véresítsd be a csákányt: vedd kézbe, és vidd be vele a halálos csapást erre a szörnyre: {bat}.',
  bsReward:
    'A feladat után egyszer: átkovácsoltathatsz két azonos fajtájú tárgyat, ez {turns} körbe telik. A nagyobb fejlesztési szintű (egyenlőség esetén az első) egy szintet nyer, a másik megsemmisül. Mindkettőnek azonosítottnak és fejleszthetőnek kell lennie, és nem lehet átkozott vagy megromlott.',
  impKinds:
    'Két feladat egyike, mindegyik {chance} eséllyel. Fémlapot csak azután hagynak hátra, hogy elvállaltad.',
  impGolems: 'Gólemek ellen: hozz {n} darabot ebből: {item}. Minden gólem egyet hagy hátra.',
  impMonks: 'Szerzetesek ellen: hozz {n} darabot ebből: {item}. Minden szerzetes egyet hagy hátra.',
  impTake:
    'Csak {n} fémlapot vesz el. A többi a hátizsákodban marad, és darabját {price} aranyért adhatod el.',
  impReward: 'Egy elátkozott gyűrű, azonosítva. Ezek egyike, mindegyik {chance} eséllyel:',
  ringLevels: 'A gyűrű fejlesztési szintje:',
  impShop: 'Az áruit ez az oldal sorolja fel: {shop}.',
  shopLink: 'az emelet oldala',
  shopFloors:
    'Hogy mit árulnak és mennyiért, az az egyes emeletek oldalán olvasható. Bolt ezeken az emeleteken van: ',
  shopBuy:
    'Egyes árak attól függnek, hogy ismered-e már az adott bájitalt vagy tekercset. Ha ezt a gyűrűt viseled: {ring}, a bolti árak a felükre csökkennek.',
  shopChallenge:
    'Egyes kihívások mellett ezek az áruk egy kupac arannyá változnak a polcon. Az ára: {price}, így egyszerűen elviheted:',
  shopSell:
    'Bármelyik boltosnak eladhatsz. A kapott ár nem függ a mélységtől. Az érték nélküli dolgokat nem lehet eladni.',
  shopFlee: 'Ha megtámadod, vagy bármilyen hatást teszel rá, elmegy, és minden eladó áru eltűnik.',
  shopWipe: 'Ez a tekercs eltünteti őt, az árut pedig szabadon elviheted: {scroll}.',
  ratWhere:
    'Egy rejtett szobában alszik a kazamata {floor}. emeletén, a kijáratos szoba mellett. {runs} legenerált játék {chance}-ában van ott.',
  ratTalk: 'Ha megszólítod, felébred. Nem lehet megsebezni.',
  ratChests:
    'A szobában ládák vannak: egy ládában {gold} eséllyel arany ({min}–{max}), {weapon} eséllyel fegyver, {armor} eséllyel páncél van. Az egyik láda valójában ez a szörny: {mimic}.',
  beeFrom: 'Akkor bújik elő, amikor eltörik ez: {pot}.',
  beeAct:
    'Megtámadja azokat a szörnyeket, amelyeket ő maga lát (a látótávolsága {view} mező, bármit látsz is te), és akiket eltalál, ellene fordulnak. Minden cselekvésekor {n} életerőt veszít.',
  swap: 'Ha nekimész, helyet cseréltek.',
  beeStats:
    'Az erejét az az emelet szabja meg, ahol a bödön eltört: minden mélyebb emelet {step} életerőt ad hozzá, a sebzése pedig az életerővel együtt nő.',
  mirrorFrom: 'Ez hozza létre: {scroll} (legfeljebb {n} darabot, ha van hely) vagy {glyph}.',
  mirrorCopy:
    'A pontosságát és a sebzését a megjelenésekor tőled másolja. Minden támadása ugyanannyit sebez.',
  mirrorFrail:
    'Az életereje {health}, minden támadás eltalálja, és az első sikeres találata után eltűnik.',
  bsRoom:
    'Elég nagy normál szobára van szüksége. Ha egy emeleten nincs ilyen, a lista egy későbbi emeletén még felbukkanhat.',
  beeImmune: 'Immunis erre: {poison}.',
  mirrorImmune: 'Immunis ezekre: mérgező gáz, {burning}.',
  charactersWipe: 'Ez a tekercs az emeleteden lévő összes ilyen szereplőt eltünteti: {scroll}.',
} satisfies WikiTranslation<typeof en>;
