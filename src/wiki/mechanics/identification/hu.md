<!-- en: fc420acaa43c -->

## Mi ismeretlen az elején {#unknown}

Ezen az oldalon egy ital vagy tekercs azonosítása azt jelenti, hogy megtudod, milyen fajta. A pálca, gyűrű, fegyver vagy páncél csak akkor számít azonosítottnak, ha a szintjét és az átkát is ismered.

Minden új játék összekeveri a külsőket: az italok színét, a tekercsek rúnáit, a pálcák faanyagát és a gyűrűk drágakövét. Amíg nem azonosítasz egy fajtát, csak a külsejét látod. Ha egy tárgy fajtáját megtudod, azt a fajtát mindenhol ismered.

- Italok és tekercsek: a fajtájuk.
- Pálcák és gyűrűk: a fajtájuk, valamint az adott példány szintje, átka és (pálcánál) töltetei.
- Fegyverek és páncélok: az adott példány szintje és átka. A bűbáj vagy varázsjel kezdettől látszik a névben.
- Mindig ismert: a dobófegyverek, köztük a {boomerang}, az étel, a magok és a kulcsok. A {magicMissile} mindig felismerhető mint ilyen fajtájú pálca.

{table.start}

Az utolsó ismeretlen fajta magától azonosul: {potions.kinds} italfajtából {potions.after}, {scrolls.kinds} tekercsfajtából {scrolls.after}, {wands.kinds} pálcafajtából {wands.after} vagy {rings.kinds} gyűrűfajtából {rings.after} azonosítása után.

## Italok {#potions}

Bármely ital megivása azonosítja. Az eldobása csak néhányat azonosít:

{table.throwing}

## Tekercsek {#scrolls}

A tekercs elolvasása azonosítja, kivéve a {mirrorImage} esetében, ha egyetlen tükörképnek sincs hely. Az a tekercs, amely tárgy választását kéri, már az elolvasáskor azonosul. Ha éppen ez az olvasás azonosította, és nem választasz semmit, a játék megerősítést kér: ekkor a tekercs elhasználódik, vagy visszalépsz és választasz. Ha már ismerted a fajtát, a megszakítás visszateszi a tekercset a hátizsákodba.

## Pálcák {#wands}

- Az első lövés megmutatja a fajtáját.
- Ha töltet nélküli pálcával lősz, a szintje is kiderül.
- {wand.uses} töltetet fogyasztó lövés után a pálcáról mindent tudsz.

## Gyűrűk {#rings}

- A gyűrű felvétele megmutatja, átkozott-e.
- A zsivány a fajtáját azonnal megtudja.
- {ring.turns} kör viselés után a gyűrűről mindent tudsz.

## Fegyverek és páncélok {#weapons-armor}

- Ha felveszed, kiderül, átkozott-e.
- A fegyver {weapon.hits} célt érő találat után mutatja meg a szintjét.
- A páncél {armor.hits} téged ért fizikai találat után mutatja meg a szintjét.

A számláló a tárgyhoz tartozik, és megmarad, ha leveszed.

## Más módok {#other-ways}

- Az {identifyScroll} egy tárgyról mindent elárul.
- Az {wellOfAwareness} egyszer működik. Ha iszol belőle, minden viselt tárgyad azonosul, a nálad lévőknek pedig csak az átka derül ki. Ha egy tárgyat dobsz bele, helyette az a tárgy azonosul.
- A {upgradeScroll} megmutatja, hogy a tárgy nem átkozott, a szintjét viszont nem. Törött tárgyon csak megjavítja és leveszi az átkot.
- Eleve azonosított: a boltban árult fegyverek és páncélok, a {ghost}, az {wandmaker} és a {imp} küldetésjutalmai, valamint az {statue} hátrahagyott fegyvere.

## A talált tárgyak szintje {#found-levels}

A véletlenszerűen létrejött tárgy a normál szint felett vagy alatt is lehet. Fegyvernél, páncélnál és gyűrűnél az ebből a dobásból eredő nulla alatti szinthez átok is jár. A pálca soha nincs nulla alatt. A {ratKing} szobájában heverő fegyverek és páncélok átok nélkül is lehetnek nulla alatt. A véletlenül hátrahagyott fegyverek és páncélok párosával készülnek, és az marad meg, amelyiknek az erőigénye jobban illik; a táblázat egyetlen tárgyra adja meg az esélyeket. Az {haggler} és a {thorns} soha nem jön létre véletlenszerűen: az {thief}, az {bandit} és a {dm300} hagyja hátra őket, és egy korábbi hős csontmaradványaiban is lehet olyan, amelyet az a hős viselt, ez pedig átkozott. Mindig +{ring.fixed} szintűek, és felszedéskor teljesen azonosítottak.

{table.found}

## Átkozott tárgyak: hogyan veheted le őket {#cursed}

Az átkozott fegyvert, páncélt vagy gyűrűt nem lehet levenni. Így szabadulhatsz meg tőle:

- Olvass el egy tekercset: {removeCurse}. Hat minden viselt tárgyra és a hátizsákodban lévőkre, de a benne lévő táskák tartalmára nem.
- Fejleszd a tárgyat: ezzel: {upgradeScroll}, a {shortSword} átkovácsolásakor választott fegyverrel, egyesítés után a megmaradó pálcával, vagy a {magicMissile} varázstalanításakor választott pálcával.
- Használj {enchantScroll} tekercset közelharci fegyveren, a {boomerang} fegyveren vagy páncélon.
- Igyál a {wellOfHealth} vizéből, vagy támasszon fel az {ankh}: mindkettő megszabadítja a viselt tárgyaidat.

Az átkozott tárgyakról:

- Az átok a tárgy felvételekor derül ki, vagy azonosítással korábban.
- Ha már tudod, hogy átkozott, fele áron adható el. Viselés közben nem adható el. A {blacksmith} visszautasítja.
- Egy korábbi hős csontmaradványaiban hagyott felszerelés átkozott, kivéve a kézben tartott dobófegyvert; a {boomerang} is átkozott. A szintje ismeretlen, és legfeljebb (emelet − {bones.plus}) × {bones.times} ÷ {bones.per}, lefelé kerekítve, plusz {bones.plus}. Ha átkozott tárgyat rejtő csontmaradványokat nyitsz ki, egy {wraith} jelenik meg azon a mezőn; ha a mező foglalt (például rajta állsz), helyette a jelenlegi életerőd felét veszíted el, lefelé kerekítve.
- A {imp} olyan gyűrűt ad, amely egyszerre fejlesztett és átkozott.

## Negatív szint {#negative-level}

Az átok és a negatív szint két külön dolog: egy tárgyon bármelyik meglehet a másik nélkül. Minden nulla alatti szint egy fejlesztést fordít vissza.

- {weapon.tier}. fokozatú fegyver: legkisebb sebzés −{weapon.min}, legnagyobb −{weapon.max}, erőigény +{weapon.str}.
- {armor.tier}. fokozatú páncél: legnagyobb elnyelt sebzés −{armor.block}, de soha nem kevesebb a semminél, erőigény +{armor.str}.
- Gyűrű: a hatása megfordul. Egy nulla alatt két szinttel lévő {accuracyRing} mellett a pontosságod {ring.accuracy}-a marad.
- Csak a fejlesztett tárgyak kopnak, ezért ezek soha nem törnek el.
