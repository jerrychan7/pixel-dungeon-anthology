import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Fegyver',
  meleeTitle: 'Közelharci fegyverek',
  strengthTitle: 'Erőigény',
  upgradeTitle: 'Fejlesztés',
  wearTitle: 'Tartósság',
  foundTitle: 'Véletlenszerű leletek',
  changeTitle: 'Fegyver átalakítása',
  thrownTitle: 'Dobófegyverek',
  classTitle: 'Kasztpáncél',
  missing: 'Hiányzó erő',
  accuracy: 'Pontosság',
  attackTime: 'Támadás ideje (kör)',
  timeFactor: 'Támadási idő',
  dodge: 'Kitérés',
  moveSpeed: 'Mozgási sebesség',
  spare: 'Fölös erő',
  extraDamage: 'Többletsebzés találatonként',
  upTo: 'legfeljebb {n}',
  strengthNeed: 'Erőigény',
  hits: 'Találatok a törésig',
  blocks: 'Elnyelt sebzés találatonként',
  blocksGlyph: 'Varázsjellel',
  quantity: 'Kötegben található (darab)',
  each: 'Eladási ár darabonként',
  throwTime: 'Dobás ideje (kör)',
  onHit: 'Találatkor',
  getTitle: 'Hol szerezhető meg',
  sold: '{depth}. emeleti bolt: {price} arany',
  randomFind: 'Véletlenszerű fegyverként felbukkanhat a kazamatában.',
  randomArmor: 'Véletlenszerű páncélként felbukkanhat a kazamatában.',
  rooms: 'Szobák',
  source: 'Alapanyag',
  madeCell: 'erőigény {str}, elnyel {blocks}',
  weaponShort:
    'Ha a fegyverhez több erő kell, mint amennyid van, ritkábban találsz vele, és lassabban támadsz.',
  weaponSpare:
    'A fölös erő véletlenszerű többletsebzést ad a közelharci találatokhoz. A vadásznő ezt a dobott találataira kapja, a közelharciakra nem.',
  thrownNeed:
    'Dobáskor a harcosnak a teljes pontossághoz {warrior} ponttal több erő kell a kiírtnál. A vadásznőnek a pontossághoz {huntress} ponttal, a sebességhez {speed} ponttal kevesebb is elég.',
  adjacent: 'Szomszédos ellenségre dobva a pontosság a szokásosnak csak {factor}-a.',
  thrownLoss:
    'A célt érő dobófegyver elhasználódik. A célt tévesztő a padlóra esik, és fel lehet szedni. A bumeráng mindkét esetben visszatér.',
  upgradeWeapon:
    'A közelharci fegyver minden fejlesztése eggyel csökkenti az erőigényét, és növeli a sebzését. A megromlott fegyverhez több erő kell, és kevesebbet sebez.',
  upgradeArmorText:
    'A páncél minden fejlesztése eggyel csökkenti az erőigényét, és több sebzést tud elnyelni.',
  wear: 'Csak a fejlesztett felszerelés kopik. A nulla vagy alacsonyabb szintű tárgyak soha nem törnek el. A fejlesztett fegyverrel elért minden találat, és a fejlesztett páncélban elszenvedett minden találat egy használatot fogyaszt el. Ha ismered a tárgy szintjét, figyelmeztetést kapsz, mielőtt eltörik, és akkor is, amikor eltörik. Ha a szintje ismeretlen, semmilyen figyelmeztetést nem kapsz.',
  brokenEffect:
    'A törött tárgy úgy harcol, mint egy nulla szintű. Az erőigénye nem változik, és fél áron kel el.',
  identifyWeapon: 'Az azonosítatlan fegyver szintje {hits} találat után derül ki.',
  identifyArmor:
    'Az azonosítatlan páncél szintje akkor derül ki, ha viselése közben {hits} találat ért.',
  cursed: 'Az átkozott tárgyat nem lehet levenni, és ha már tudod, hogy átkozott, fél áron kel el.',
  enchantedPrice:
    'A megbűvölt fegyver és a varázsjeles páncél a feltüntetett ár {factor}-áért kel el.',
  shopRule:
    'Az eladási árak nem átkozott tárgyra érvényesek. Minél mélyebben van egy bolt, annál drágább.',
  stone:
    'A {stone} kétféleképpen egyensúlyozhatja ki a fegyvert: sebességre állítva a támadás a szokásos idő {time}-át veszi igénybe, pontosságra állítva a pontosság a szokásosnak {accuracy}-a.',
  rogueSpare:
    'A zsiványnál minden fölös erőpont annyit javít a kitérésen, mint {levels} szintlépés.',
  armorShort:
    'Ha a páncélhoz több erő kell, mint amennyid van, rosszabbul térsz ki, és lassabban mozogsz.',
  classMade:
    'A kasztpáncél úgy készül, hogy a {kit} segítségével átalakítasz egy tetszőleges páncélt. Ezt a tárgyat a {king} hagyja hátra. A kasztpáncél megtartja az eredeti páncél pillanatnyi erőigényét, elnyelt sebzését és varázsjelét.',
  classFixed:
    'Utána már nem fejleszthető, soha nem kopik, és nincs eladási ára. Csak a hozzá tartozó kaszt viselheti.',
  incendiaryFire: 'Tüzet gyújt, ha a mező éghető.',
  bleedingFromDamage: 'Az erőssége megegyezik a találat sebzésével.',
  thrownHeld:
    'Dobófegyvert csak a vadásznő és a zsivány tarthat kézben. Közelharcban használva minden találat elhasznál egyet, kivéve a bumerángot.',
  foundWeapon:
    'A véletlenszerűen létrejött közelharci fegyver eleve lehet fejlesztett vagy megromlott. A megromlott átkozott. Körülbelül {special} eséllyel megbűvölt. A játék két véletlenszerű jelöltből azt tartja meg, amelyiknek az erőigénye közelebb van ahhoz az erőhöz, amennyinek addigra lennie kellene.',
  foundArmor:
    'A véletlenszerűen létrejött páncél eleve lehet fejlesztett vagy megromlott. A megromlott átkozott. {special} eséllyel varázsjel van rajta. A játék két véletlenszerű jelöltből azt tartja meg, amelyiknek az erőigénye közelebb van ahhoz az erőhöz, amennyinek addigra lennie kellene.',
  ratKing:
    'Kivétel: a {king} ládáiban a játék tovább rontja a fegyvereket és páncélokat, de ettől nem lesznek átkozottak. A szintjük egészen eddig csökkenhet: {lowest}, és nem feltétlenül átkozottak. Az ottani dobófegyverek egyesével hevernek.',
  statueWeapon:
    'Az {statue} által hátrahagyott fegyver mindig megbűvölt, soha nem átkozott, és soha nem megromlott.',
  equipSpeed:
    'Ha lassabban mozogsz, például a túl nehéz páncél miatt, a páncélcsere is tovább tart.',
  equipTime: 'Felvétel ideje (kör): {one}. A viselt darab lecserélése (kör): {swap}.',
  beforePick:
    'Az egyes szintek esélye egyetlen véletlenszerű jelöltnél. Mivel a játék kettőből tart meg egyet, a valódi esélyek kissé eltérnek.',
  repair:
    'Bármelyik fejlesztés teljesen helyreállítja a tartósságot. Törött tárgyon a {upgrade} csak javít, szintet nem ad.',
  repairEnchant: 'A {enchant} is megjavít, de a bűbájt vagy a varázsjelet egy másikra cseréli.',
  repairStone:
    'A {stone} is megjavítja a fegyvert, de olyan kiegyensúlyozást kell választanod, amilyen még nincs rajta.',
  repairTempering: 'Az {tempering} minden találatnál visszaad egy használatot.',
  repairAuto:
    'Az {autoRepair} minden elszenvedett találatnál visszaad egy használatot {gold} aranyért. Minél nehezebb a páncél, annál többért. Ha nincs elég aranyad, semmi sem javul meg.',
  beyondHits:
    '{top} szint felett szintenként további {step} találattal kevesebb, a legkisebb érték {floor}, {level} szinttől.',
  reforge:
    'A legalább egyes szintű {sword} átkovácsolható: elhasználódik, és egy másik közelharci fegyver kap egy szintet, a bűbája pedig megmarad.',
  smith:
    'Miután teljesítetted a küldetését, a {smith} egyszer átkovácsol neked két azonos fajtájú tárgyat. Mindkettőnek azonosítottnak kell lennie, és egyik sem lehet átkozott vagy megromlott. A magasabb szintű kap egy szintet, a másik eltűnik. Mint minden fejlesztésnél, a bűbáj vagy a varázsjel elveszhet.',
  classWorn:
    'A képesség csak akkor működik, ha viseled a páncélt. Az elnyelt sebzés mértéke a készítéskor rögzült.',
  classNpc:
    'A képességek azokat a lényeket is eltalálják, akik nem ellenségek. Ha a {shopkeeper} így találatot kap, elmenekül, és az összes eladó áru eltűnik.',
  healthCost:
    'A képesség használata a jelenlegi életerőd harmadába kerül, és legalább {minimum} pont életerő kell hozzá.',
  warriorArmor:
    'Hősi ugrás: egy választott mezőre ugrasz. A leérkezés helye mellett mindenki {turns} körig ezt a hatást kapja: {paralysis}. Ha a {berserker} életereje utána a maximális életerő {share}%-a vagy kevesebb, ezt a hatást kapja: {fury}.',
  mageArmor:
    'Olvadt föld: a látótérben mindenki ezt a hatást kapja: {burning}, valamint {turns} körig ezt is: {roots}.',
  rogueArmor:
    'Füstbomba: egy látható, szabad mezőre ugrasz. Mindenki, akit láthattál, {turns} körig ezt a hatást kapja: {blindness}, az ellenségek pedig szem elől tévesztenek.',
  huntressArmor:
    'Kísértetpengék: a kezedben tartott fegyverrel a látótérben mindenkit megtámadsz, egyetlen támadás ideje alatt.',
  onEmptyCell: 'Üres mezőre dobva',
  lasts: '{status}: {turns} kör',
  bleeds: '{status}, a kezdő erőssége az okozott sebzés',
  furyCondition: 'Csak vérengzőnél, ha az ugrás után elég alacsony az életerő.',
  starts: 'Ezzel kezd',
  labelled: '{label}: {value}',
  rulesTitle: 'Általános szabályok',
  seeNotes: '{line} (lásd: Általános szabályok)',
  soldSometimes: '{depth}. emeleti bolt: {price} arany, {chance} eséllyel árulja',
  beyondTable:
    'A táblázatok eddig tartanak: {top}. E fölött minden szint ugyanannyit változtat, mint amennyi az utolsó két sor különbsége.',
  losesEnchantment:
    'A megbűvölt fegyver fejlesztése törölheti a bűbájt. Minél magasabb a szint, annál valószínűbb. Az esélyek: {page}.',
  losesGlyph:
    'A varázsjeles páncél fejlesztése törölheti a varázsjelet. Minél magasabb a szint, annál valószínűbb. Az esélyek: {page}.',
} satisfies WikiTranslation<typeof en>;
