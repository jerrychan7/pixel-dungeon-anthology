import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'A bűbáj a fegyveren van, és akkor léphet működésbe, amikor eltalálsz valakit. A varázsjel a páncélon van, és akkor léphet működésbe, amikor téged találnak el. Egy tárgyon egyszerre csak egy lehet.',
  sources:
    'Források: a {scroll} elolvasása bűbájt vagy varázsjelet tesz a választott tárgyra (közelharci fegyver, {boomerang} vagy páncél), a meglévőt pedig egy másikra cseréli. Emellett leveszi az átkot, és teljesen megjavítja a tárgyat. A talált közelharci fegyveren vagy páncélon eleve lehet ilyen (fegyver: {weapon}, páncél: {armor}). Az {statue} kezében lévő fegyver mindig megbűvölt.',
  price:
    'A megbűvölt közelharci fegyver és a varázsjeles páncél (a kasztpáncél kivételével) {percent}-kal többet ér.',
  broken:
    'Az esélyeknél és a hatásoknál a nulla alatti szint nullának számít, és a törött tárgy szintje is.',
  blockTitle: 'A varázsjeles páncél többet nyel el',
  block:
    'Bármilyen varázsjel van rajta, a varázsjeles páncél több sebzést tud elnyelni. A kasztpáncél a készítéskori páncélértékét tartja meg: a később rátett varázsjel nem növeli.',
  classGold: 'Kasztpáncélnál találatonként {gold} aranyba kerül.',
  extraBlock: 'Elnyelt többletsebzés (legfeljebb)',
  weaponList: 'Fegyverek bűbájai',
  glyphList: 'Páncélok varázsjelei',
  glow: 'Ragyogás',
  share: 'Részarány véletlen választásnál',
  harmsYou: 'A viselőnek ára vagy kockázata van',
  yes: 'Igen',
  fast: ' (gyorsabban villog)',
  statuses: 'Hatások:',
  immune: 'Nem hat ezekre:',
  partly: 'Csak részben hat ezekre:',
  extraDamage: 'Többletsebzés',
  setOnFire: 'Meggyújtás esélye',
  poisonTotal: 'Teljes méregsebzés',
  healUpTo: 'Gyógyítás legfeljebb (az okozott sebzésből)',
  hitDamage: 'A találat sebzése',
  picked: 'Így viselkedik',
  averageExtra: 'Átlagos többletsebzés',
  rooted: '{roots} (kör)',
  shield: 'Elnyelhető sebzés',
  attackerCharmed: 'Támadó: {charm}, időtartam',
  youCharmed: 'Te: {charm}, időtartam',
  attackerFrozen: 'Támadó: {freeze}, időtartam',
  youBurn: 'Te: {burn}, időtartam',
  upTo: 'legfeljebb {turns}',
  armorColumn: 'Páncélok',
  goldPerHit: 'Elköltött arany elszenvedett találatonként',
  onAttacker: 'A támadón',
  onWearer: 'A viselőn',
  whenHeroHit: 'Amikor az {statue} ellened használja',
  fire: 'Többlet tűzsebzést okoz, és a célpont ezt a hatást kaphatja: {burn}.',
  poison:
    'Ezt a hatást okozza a célpontnak: {poison}. A célpont minden körben sebződik. Az újbóli alkalmazás újraindítja az időzítőt, az időtartam nem adódik össze.',
  death:
    'Megpróbálja azonnal megölni a célpontot. Az ellenálló ellenségek ehelyett véletlenszerű sebzést kapnak, nullától a jelenlegi életerejükig. Az immunisak semmit sem kapnak. Amikor az {statue} ellened használja, téged is azonnal megölhet.',
  paralysis: 'Ezt a hatást okozza a célpontnak: {paralysis}. A sebzés idő előtt megszüntetheti.',
  slowness:
    'Ezt a hatást okozza a célpontnak: {slow}. Minél több van hátra belőle, annál lassabb a célpont.',
  leech:
    'Minden találat véletlenszerű mennyiségű életerőt ad vissza, nullától az alábbi arányig. A maximumod fölé nem mehet.',
  shock:
    'Villám csap a célpontba, és többletsebzést okoz: kevesebbet, mint a találat sebzésének fele (de legalább egyet). Ezután átugrik a mellette álló lényekre, barátra és ellenségre egyaránt. Minden ugrás sebzése legalább az előző fele, de kisebb annál, így a lánc elhal. A támadóra soha nem ugrik vissza. Vízben a sebzés kétszeres.',
  instability:
    'Minden találat egy véletlenszerűen választott másik bűbájként viselkedik. Az alábbi esély azt mutatja, hogy a kiválasztott bűbáj működésbe lép.',
  horror:
    'Ezt a hatást okozza: {fear}, így a célpont elmenekül. Minden alkalom {terror} kört ad hozzá. Ha a célpontot úgy sebzed meg, hogy kevesebb mint {terror} kör van hátra, a hatás mindig megszűnik. Ha legalább {terror} kör van hátra, megmarad. Amikor az {statue} ellened használja, ehelyett ezt a hatást kapod: {dizzy}, alkalmanként {vertigo} körig.',
  luck: 'Újra kidobja a sebzést, eggyel többször, mint amennyi a fejlesztési szint. Minden újradobás a sorszámával csökken (az első eggyel, a második kettővel és így tovább), és a legjobb eredmény számít. Az újradobásokat a célpont páncélja nem csökkenti, ezért páncélos célpont ellen többet nyersz, és jobb fegyverrel is többet.',
  tempering:
    'Minden találat helyreállítja a tartósságot ({restored} pont), így a még működő fegyver nem kopik törésig. A törött fegyvert nem javítja meg.',
  affection:
    'A szomszédos támadó ezt a hatást kaphatja: {charm}, és tőle te is megkaphatod. Amíg tart, azt az ellenséget nem támadhatod közelharcban. A dobófegyverek és a pálcák a szokásos módon működnek. Az újbóli alkalmazás hozzáad a hátralévő időhöz. Az esély {level} szinttől nem nő tovább.',
  antiEntropy:
    'A szomszédos támadó ezt a hatást kaphatja: {freeze}, te pedig ezt: {burn}. Ha megsebzed a megfagyott támadót, kiolvad.',
  autoRepair:
    'Minden elszenvedett találat aranyat költ, és helyreállít egy pont tartósságot. Ugyanaz a találat utána a szokásos módon koptatja a páncélt, így a páncél gyakorlatilag nem kopik tovább. A törött páncélt nem javítja meg. Akkor is fizetsz, ha a páncél sértetlen, és akkor is, ha soha nem volt fejlesztve vagy megromlott, pedig az ilyen egyáltalán nem kopik. Ha nincs elég aranyad, semmi sem történik.',
  bounce:
    'A szomszédos támadót egy mezővel ellökheti, ha a mögötte lévő mező szabad. A csapdák és a szakadékok szabadnak számítanak, így a támadó működésbe hozhat egy csapdát, vagy leeshet (a repülők nem esnek le).',
  displacement:
    'Egy véletlenszerű, látható, szabad mezőre teleportálhat. Minél több szabad padlót látsz, annál valószínűbb, hogy működik. A főellenséges emeleteken nem csinál semmit.',
  entanglement:
    'Ezt a hatást kaphatod: {roots}, és vele ezt is: {shield}. Ez elnyeli a normál támadások sebzését, amíg el nem mozdulsz. A gázt, a tüzet és a varázslatot nem állítja meg, és azt a találatot sem, amely működésbe hozta. Magasabb szinten rövidebb ideig tart a meggyökerezés. Repülés közben nem gyökerezel meg.',
  metabolism:
    'Az ételt életerővé alakíthatja: a gyógyítás kisebb, mint a maximális életerőd {share}-a, és annyi éhséget okoz, mint {turns} kör. Éhezés közben vagy teli életerőnél nem csinál semmit.',
  multiplicity:
    'Ha van hely, melletted megjelenhet egy {image}, cserébe legfeljebb a maximális életerőd {share}-át veszíted el. Ebbe bele is halhatsz.',
  potential:
    'Amikor egy szomszédos ellenség eltalál, villám csaphat mindkettőtökbe. Ő legfeljebb annyi sebzést kap, amennyi a találat sebzése, te pedig legfeljebb annyit, amennyit ő kapott.',
  stench: 'A szomszédos támadó alatt mérgező gázt engedhet ki. A gáz terjed, és neked is árthat.',
  viscosity:
    'Visszatarthatja egy találat sebzését, hogy később mérje rád, körönként {n} pontot. A visszatartott sebzés összeadódik.',
  orange: 'narancssárga',
  indigo: 'sötétlila',
  black: 'fekete',
  gold: 'sárga',
  darkRed: 'sötétvörös',
  blue: 'kék',
  darkGrey: 'sötétszürke',
  brightGreen: 'élénkzöld',
  dustyPink: 'fakó rózsaszín',
  white: 'fehér',
  pink: 'rózsaszín',
  deepBlue: 'mélykék',
  beige: 'bézs',
  skyBlue: 'égszínkék',
  red: 'piros',
  green: 'zöld',
  purple: 'lila',
  lightBlue: 'világoskék',
  darkGreen: 'sötétzöld',
  rulesTitle: 'Általános szabályok',
  higher: '{level} szinten:',
  glyphTrigger:
    'A varázsjelek csak akkor lépnek működésbe, ha egy ellenség normál támadása eltalál. A csapdák, a gáz, a tűz és a varázslatok (például a lövedékek és a sugarak) nem hozzák működésbe őket.',
  weaponSelf:
    'A saját fegyvered bűbája közvetlenül nem árt neked. Ha viszont a meggyújtott célpont éghető dolgon áll, olyan tűz keletkezhet, amely téged is megéget.',
  instabilityScene:
    'A számítás alapja: a {sword} éppen elég erővel, páncél nélküli célpont, és az életerőd nem teljes. Egyes választások működésének gyakorisága attól függ, mekkorát üt a {sword}, teli életerőnél pedig a vérszívás soha nem lép működésbe.',
  luckStrength: 'A táblázatok éppen elég erővel számolnak a fegyverhez.',
  luckBare: '{sword} páncél nélküli célpont ellen:',
  luckArmored:
    '{sword} olyan célpont ellen, amelynek a páncélja megegyezik ezzel: {foe} (legfeljebb {n} pontot nyel el):',
  frozenElemental: 'Ha egy {elemental} fagy meg, még {damage} pont sebzést is kap.',
  openCells: '{cells} szabad mező',
  transmutation:
    'Az átalakulás kútja a megbűvölt közelharci fegyvert (a {sword} kivételével) egy másikra cseréli, új, véletlenszerű bűbájjal.',
  classLevel:
    'A kasztpáncél nem tartja meg az eredeti páncél szintjét, és nem is fejleszthető, ezért a rajta lévő varázsjel mindig úgy működik, ahogy ebben az oszlopban látható: {level}.',
  glyphShare: 'Véletlen választásnál minden varázsjel részaránya azonos: {share}.',
  immuneAttacker: 'Nem hat ezekre a támadókra (rád még hathat):',
  durationTurns: 'Időtartam (kör)',
  loss: 'A fejlesztés törölheti a bűbájt vagy a varázsjelet. Az esélyek ezen az oldalon vannak: {page}.',
  ignoresCharm: 'Ezek az ellenségek elbájolva is tovább támadnak:',
  always: 'Az esély minden szinten {chance}.',
  sameExtra: 'Átlagos többletsebzés minden szinten: {n}.',
  pumped: 'A {goo} sem törődik az elbájolással, miközben felpumpálja magát.',
} satisfies WikiTranslation<typeof en>;
