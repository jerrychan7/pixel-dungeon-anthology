<!-- en: f7bc77697729 -->

## Meglepetés és ajtók {#surprise}

{rules}

- Az a szörny, amelyik még nem vett észre, nem tér ki: a támadásod mindig talál ([meglepetés](page:mechanics/combat#surprise)). Az alvó szörnyekre is ez érvényes.
- A csukott ajtó eltakarja a kilátást.

{advice}

- Ha egy szörny követ, várd közvetlenül a csukott ajtó mellett: amikor belép, még nem látott meg, ezért a csapásod [nem téveszthet célt](page:mechanics/combat#surprise). A gyorsak ({actors.mobs.Crab}, {actors.mobs.Bat}) előbb észrevehetnek.
- Az alvó szörnyre dobj valamit távolról: [a gyanútlan szörny nem tér ki](page:mechanics/combat#surprise). Ha nem viseled ezt: {items.rings.RingOfShadows}, nem lebegsz és nem vagy láthatatlan, a közelítés biztosan felébreszti; az ébredés egy körébe kerül, így még te ütsz először, de ő már kitérhet.

## Keresés {#searching}

{rules}

- A rejtett ajtók és csapdák láthatatlanok, amíg meg nem találod őket. A keresés mindig megtalálja a melletted lévőket; elhaladáskor szerencse kérdése ([rejtett dolgok észrevétele](page:mechanics/levelling#noticing)).

{advice}

- Zsákutcában vagy hosszú fal mentén keress: [a melletted lévő rejtett ajtót mindig megtalálod](page:mechanics/levelling#noticing).

## Pihenés {#resting}

{rules}

- {regen} körönként visszanyersz egy életerőt, [de éhezés közben nem](page:mechanics/hunger#regeneration).
- A pihenés addig tart, amíg az életerő meg nem telik; egy új ellenség, sebzés vagy az éhezés megszakítja.
- A megölt szörnyek helyére [fokozatosan újak kerülnek](page:floors).

{advice}

- Harc után, ha nem éhezel, pihenj, mielőtt kinyitod a következő ajtót: [az életerő idővel visszatér](page:mechanics/hunger#regeneration).
- Ne pihenj tovább a szükségesnél: telik az idő, [nő az éhség](page:mechanics/hunger#growth), az étel pedig véges.
- Egy {items.food.Food} körülbelül {food.turns} körre elég, ami alatt csak {food.heal} életerőt [nyersz vissza](page:mechanics/hunger#regeneration): nagy veszteségnél használj gyógyítást.

## Étel {#food}

{rules}

- Ez az étel: {items.food.Food}, {food.energy} ponttal csökkenti az éhséget. {hungry} értéknél éhes leszel, {starving} értéknél éhezel, és életerőt veszítesz ([szakaszok](page:mechanics/hunger#stages)).
- A főellenséges emeleteken, az utolsó bolt emeletén és a legalsó emeleten nincs étel; minden más emelet kap egyet ([honnan származik az étel](page:mechanics/hunger#food-sources)).

{advice}

- Akkor egyél, amikor már éhes vagy, ne előbb: [az éhség nem mehet nulla alá](page:mechanics/hunger#food), ezért a korai evés egy része kárba vész.
- Egyél, mielőtt éhezni kezdesz: az éhező hős [nem regenerálódik, és életerőt veszít](page:mechanics/hunger#stages).
- Ne járkálj oda-vissza az emeletek között: [minden lépcsőzés növeli az éhséget](page:mechanics/hunger#other-changes).

## Ismeretlen ital kipróbálása {#testing-potions}

{rules}

- Ezek megsebzik vagy lebénítják azt, aki megissza őket: {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame} és {items.potions.PotionOfParalyticGas}. Ha már ismered őket, a játék rákérdez, mielőtt megiszod.
- Néhány eldobással azonosítható ([hogyan azonosulnak az italok](page:mechanics/identification#potions)).
- A mérgező gáz [mélyebb emeleteken nagyobbat sebez](page:floors).

{advice}

- Az italok kipróbálása előtt olvasd el azokat a tekercseket, amelyeket el akarsz olvasni: a {items.potions.PotionOfLiquidFlame} [elégetheti a hátizsákodban lévő tekercseket](entry:actors.buffs.Burning).
- Akkor igyál, amikor nincs szörny a közelben, vízben állva vagy közvetlenül mellette: [a víz eloltja a tüzet](entry:actors.buffs.Burning).
- A közeli ajtó is segít: ha mérgező gáz az, lépj ki; a csukott ajtó [visszatartja a gázt](page:floors). Ha a kettő nem lehet egyszerre, a vizet válaszd.
- Bénultan nem tudsz mozogni, és [rosszabbul térsz ki](page:mechanics/combat#accuracy-evasion).
- Ne próbálj ki italt vagy tekercset a {actors.mobs.npcs.Shopkeeper} előtt: [az áruival együtt elmegy](entry:actors.mobs.npcs.Shopkeeper).
- Amint ismered ezt: {items.potions.PotionOfStrength}, idd meg: [az erő végleg megmarad](entry:items.potions.PotionOfStrength).
- Próbáld ki az italokat korán: [a mérgező gáz mélyebben jobban sebez](page:floors).
- Az eldobás biztonságosabb, de [csak néhány fajta azonosul így](page:mechanics/identification#potions), és az eldobott {items.potions.PotionOfStrength} elvész.

## Ismeretlen tekercs elolvasása {#testing-scrolls}

{rules}

- A tekercs elolvasása azonosítja. A tárgyra ható tekercseknél választhatsz egyet a viselt vagy nálad lévő tárgyak közül ([hogyan azonosulnak a tekercsek](page:mechanics/identification#scrolls)).
- A {items.scrolls.ScrollOfChallenge} az emelet minden szörnyét hozzád vonzza; a {items.scrolls.ScrollOfTeleportation} az emelet egy másik pontjára küld.
- Nem tudsz olvasni, amíg [vakság](entry:actors.buffs.Blindness) sújt.

{advice}

- Olvasáskor legyen nálad azonosítatlan vagy fejleszteni kívánt felszerelés: [a tárgyat kérő tekercs](page:mechanics/identification#scrolls) csak akkor hasznos, ha van mit választani.
- Előbb tisztítsd meg a környéket a szörnyektől: a {items.scrolls.ScrollOfChallenge} [az egész emeletet odahívja](entry:items.scrolls.ScrollOfChallenge).

## Átkozott felszerelés {#curses}

{rules}

- Az átkozott fegyvert, páncélt és gyűrűt [nem lehet levenni](page:mechanics/identification#cursed). A véletlenszerűen létrejött felszerelés egy része átkozott ([a talált tárgyak szintje](page:mechanics/identification#found-levels)).

{advice}

- Ha nem sürgős, ne vegyél fel azonosítatlan felszerelést: [a viselés közben felfedezett átok rajtad tartja](page:mechanics/identification#cursed).
- Ha átkozott tárgy ragadt rád, először ezt használd: {items.scrolls.ScrollOfRemoveCurse}. A {items.scrolls.ScrollOfUpgrade} [is megszabadít tőle](page:mechanics/identification#cursed), de kevés van belőle: csak olyan felszerelésre éri meg, amelyet meg akarsz tartani.

## Kulcsok és különleges szobák {#rooms}

{rules}

- A zárt szobához tartozó {items.keys.IronKey} ugyanazon az emeleten jön létre.
- Az az emelet, amelyen van ilyen szoba: {rooms.STORAGE}, {rooms.TRAPS} vagy {rooms.POOL}, megkapja a hozzá illő italt is: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} vagy {items.potions.PotionOfInvisibility}.

{advice}

- Bezárt ajtónál ezen az emeleten keresd a kulcsot: [itt van](entry:items.keys.IronKey).
- Ha az emeleten van a három szoba valamelyike, az ott talált ismeretlen italokat ne dobd el, és ne idd meg meggondolatlanul: [a szobához szükséges ital köztük van](entry:items.potions.PotionOfLiquidFlame).
- A {actors.mobs.Piranha} ellen ne az ajtóból harcolj: odabent az első mező víz, és ott megharaphat. Tegyél le valamit az ajtóban, hogy az ajtó nyitva maradjon, lépj vissza egy mezőt, és dobj: [nem tudja elhagyni a vizet](entry:actors.mobs.Piranha).

## Mire érdemes a fejlesztéstekercs {#upgrading}

{rules}

- Nem rögzített, hány darabot ad az első régió ebből: {items.scrolls.ScrollOfUpgrade} ([hány jelenik meg](entry:items.scrolls.ScrollOfUpgrade)).
- A fejlesztés csökkenti a fegyver vagy páncél erőigényét; minél magasabb fokozatú egy fegyver, annál többet ad a legnagyobb sebzéséhez minden szint ([fejlesztés](page:mechanics/levelling#upgrading)).
- A fejlesztett felszerelés [kopik](page:mechanics/levelling#durability); egy újabb fejlesztés megjavítja.
- +{enchant.lose} szinttől a megbűvölt fegyver vagy varázsjeles páncél fejlesztése [eltávolíthatja a varázserőt](page:mechanics/levelling#enchantment-loss).

{advice}

- A tekercseket a magas fokozatú, megtartani kívánt felszerelésre fordítsd: [minden szint többet ad neki](page:mechanics/levelling#upgrading). Az ára: [minél magasabb a szint, annál gyorsabban kopik](page:mechanics/levelling#durability).
- Azon a felszerelésen, amelyhez nem vagy elég erős, a fejlesztés segíthet: [minden szint csökkenti az erőigényt](page:mechanics/levelling#upgrading).
- Ha egyet félreteszel, használd fel, mielőtt a felszerelés eltörik: [a fejlesztés helyreállítja a tartósságot](page:mechanics/levelling#durability), de törött felszerelésen csak javít, és [nem ad szintet](entry:items.scrolls.ScrollOfUpgrade).
- Más módok: átkovácsolás egy fejlesztett fegyverrel ({items.weapon.melee.ShortSword}), [pálcák](page:wands) egyesítése, valamint a {actors.mobs.npcs.Blacksmith} [átkovácsolása](entry:actors.mobs.npcs.Blacksmith) (tarts meg kettőt ugyanabból).

## Sírok, csontmaradványok, ládák és szobrok {#dangers}

{rules}

- Egy sír kinyitása {actors.mobs.Wraith} szörnyeket idéz meg a feletted, alattad és melletted lévő szabad mezőkre; néhány láda {actors.mobs.Mimic}.

{advice}

- A sírokat ne nyisd ki, amíg egy pálcádban nincs minden ilyen szörnyre egy töltet ({actors.mobs.Wraith}), és ott nyisd ki őket, ahol kevés szabad mező vesz körül: [a pálcánál nincs találatdobás](page:mechanics/combat#attack-order), közelharcban viszont ritkán találod el őket.
- Mielőtt átkutatod a csontmaradványokat, jegyezd meg a legközelebbi ajtót: a bennük lévő átkozott tárgy [megidéz](page:mechanics/identification#cursed) egy lidércet ({actors.mobs.Wraith}). Lépj ki, várj közvetlenül az ajtó mellett, és amikor bejön, a csapásod [nem téveszthet célt](page:mechanics/combat#surprise).
- Sérülten hagyd zárva a ládákat: [az egyik utánzó lehet](entry:actors.mobs.Mimic).
- A {actors.mobs.Statue} maradjon békén, amíg fel nem készültél: [mozdulatlan, amíg sebzés nem éri](entry:actors.mobs.Statue), de az is megmozdítja, ha úgy olvasod el ezt: {items.scrolls.ScrollOfTerror} vagy {items.scrolls.ScrollOfLullaby}, hogy a szobor a látótérben van.
- Sérülten kerüld ennek a helynek a tüzét: {rooms.ALTAR}. [Odavonzza a szörnyeket](entry:rooms.ALTAR).

## Harmatfiola és visszatérés a fenti emeletekre {#dew-vial}

{rules}

- Amikor elfogy az életerőd, a hős automatikusan megissza a fiolát ({items.DewVial}), de csak akkor, ha teli. Minél teltebb, annál többet gyógyít minden része.
- Teli életerőnél a {items.Dewdrop}, amelyen átlépsz, a fiolába kerül.
- Az elhagyott emeletek úgy maradnak meg, ahogy voltak, a földön lévő holmival együtt.

{advice}

- Gyűjts harmatot, amikor teli az életerőd, és tarts meg egy majdnem teli fiolát: [csak a teli menti meg az életed](entry:items.DewVial).
- Amit még nem tudsz elvinni vagy használni, hagyd ott, és térj vissza érte: az emeletek úgy maradnak, ahogy otthagytad őket, bár a lépcsőzés [éhséggel jár](page:mechanics/hunger#other-changes).
