<!-- en: 32f80fce0698 -->

## Mi hat a főellenségekre {#what-works}

A táblázat csak a bénulást, a rettegést, az altatódalt, a mérget, a tüzet és a mérgező gázt veti össze; amit egy sor nem nevez meg, az hat.

{table.works}

A rettegés egy időre megakadályozza, hogy a {actors.mobs.Goo}, a {actors.mobs.Tengu} és a {actors.mobs.King} támadjon: ez alkalom egy ital megivására. Az altatódal keveset segít: melletted hamar felébrednek.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Amint megmozdul, víz önti el a felfelé vezető lépcsőt, amíg meg nem hal. Vízben körönként {goo.heal} életerőt gyógyul.
- Szakasz: támadás előtt felpumpálhatja magát {goo.pumpTurns} körön át („!!!”); a felpumpált támadás {goo.reach} mezőre ér el.
- A találataitól rád tapadhat a [maró iszap](entry:actors.buffs.Ooze).

{advice}

- Amíg alszik, előbb dobj rá távolról: [nem tud kitérni, mielőtt észrevesz](page:mechanics/combat#surprise). Ha nem viseled ezt: {items.rings.RingOfShadows}, nem lebegsz és nem vagy láthatatlan, a közelítés mindig felébreszti.
- A „!!!” láttán húzódj legalább {goo.away} mező távolságra: [amint lépnie kell, a felpumpálás kárba vész](entry:actors.mobs.Goo). Ha ilyen messzire nem jutsz, maradj, és üsd tovább.
- Csald száraz talajra: [a víz gyógyítja](entry:actors.mobs.Goo).
- Az iszap magától nem múlik el: lépj vízbe, hogy [lemosd](entry:actors.buffs.Ooze), aztán csald el újra.
- A {items.potions.PotionOfLiquidFlame} hat rá: [a tűzre nem immunis](entry:actors.mobs.Goo), de [a víz eloltja a tüzet](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Akadálytalan egyenes vonalban bármilyen távolságból eltalál; ha lát, de nem tud eltalálni, elteleportál.
- Szakasz: {tengu.attacks}. támadásától kezdve, ha mellette állsz, támadás helyett elteleportál, majd újra kezdi a számolást. Minden teleportálás látható mérgezettdárda-csapdákká változtathatja az aréna padlóját. A falak melletti mezők soha nem változnak.
- Az aréna ajtaja zárva van; a {items.keys.IronKey} egy ládában van a kinti szobában.

{advice}

- Előbb szerezd meg a kulcsot: [a ládája a kinti szobában van](entry:items.keys.IronKey).
- Ne tegyél kitérőt a csapdák miatt: [az újak láthatók](entry:actors.mobs.Tengu), és ha egy távoli mezőre koppintasz, a hős kikerüli őket; minden fölösleges lépés egy újabb ellened irányuló találat.
- Ha csak közelharcban tudsz támadni, menj oda hozzá: [a távolság nem akadályozza, hogy eltaláljon](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Minden körben mérgező gázt ereszt ki ott, ahol áll.
- Szakasz: csak amikor jár, hullanak sziklák (megbéníthatják a mellette állót), és ha inaktív csapdára lép, megjavítja magát.
- A bejárat bezárul mögötted, amíg meg nem hal.

{advice}

- Maradj mellette, és ne hátrálj: [amíg szomszédos mezőn állsz, nem jár](entry:actors.mobs.DM300); ha ellépsz, követ, sziklákat zúdít le és megjavítja magát.
- Vigyél gyógyítást, és ott helyben idd meg, ne menj el felépülni: [minden körben több gázt ereszt ki](entry:actors.mobs.DM300).
- Amíg feléd jön, támadj távolról, aztán harcolj közelharcban. [A bénulás hat rá](page:tactics/bosses#what-works): dobd rá messziről ezt: {items.potions.PotionOfParalyticGas}, amíg mozdulatlan, támadj távolról, és maradj ki a gázból.
- Ne vess be ellene rettegést: elsétál, és egy inaktív csapdán [megjavítja magát](entry:actors.mobs.DM300).
- A {items.potions.PotionOfPurity} megivása {purity.turns} körre [megvéd a mérgező gáztól és a bénulástól](entry:actors.buffs.GasesImmunity), ez jól jön, ha közelharcban akarod befejezni a harcot.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Erős a páncélja. Ha kevés a szolgája, támadás helyett egy lábazathoz sétál, hogy új szolgákat idézzen meg ({actors.mobs.King.Undead}); a két lábazat felváltva következik.
- Szakasz: minél kisebb az életereje, annál több szolga lehet jelen egyszerre ([táblázat](entry:actors.mobs.King)).

{advice}

- Amíg a lábazathoz sétál, nem támad, ezért kövesd és üsd: [ha kevés a szolgája, idézni megy](entry:actors.mobs.King).
- Ne a szolgákat irtsd előbb: [csak újakat idéz meg](entry:actors.mobs.King).
- Ha van pálcád, használd: [a pálcánál nincs találatdobás, és a páncél nem csökkenti a sebzését](page:mechanics/combat#attack-order).
- Ne hagyd, hogy a szolgák körülvegyenek: a találataik [megbéníthatnak](entry:actors.mobs.King.Undead).
- A szolgák túlélik őt, és tovább támadnak: egyszerűen elmehetsz, mert a megölésük [nem ad tapasztalatot](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Amikor elhagyod a lépcsőt, megjelenik két ököllel, a lépcső pedig eltűnik. Nem mozog és nem támad.
- Szakasz: amíg az öklök élnek, jóval kevesebb sebzést kap ([arányok](entry:actors.mobs.Yog)). A halálával az öklök is meghalnak.
- Ha közelharci fegyverrel vagy dobófegyverrel találod el, megjelenik mellette ez: {actors.mobs.Yog.Larva}.
- A {actors.mobs.Yog.RottingFist} vízben gyógyul; az {actors.mobs.Yog.BurningFist} távolról támad, és felgyújtja a környezetét.

{advice}

- Előbb az öklöket öld meg, csak utána a testet: [amíg élnek, a testre mért ütés nagyrészt kárba vész](entry:actors.mobs.Yog).
- A testen pálcát használj: [csak a közelharci és a dobott találat hoz létre lárvát](entry:actors.mobs.Yog.Larva).
- Csald száraz talajra ezt az öklöt: {actors.mobs.Yog.RottingFist}. [A víz gyógyítja](entry:actors.mobs.Yog.RottingFist).
- Pálcával vagy dobásokkal távolról harcolj ez ellen: {actors.mobs.Yog.BurningFist}. [A távolsági támadása kétszer annyi ideig tart](entry:actors.mobs.Yog.BurningFist). Közelre menni csak nagyon nehéz páncélban éri meg.
- A víz nem segít, amíg az ököl mellett állsz, mert az ököl minden körben újra felgyújtja a padlót: menj odébb, aztán [lépj vízbe](entry:actors.buffs.Burning).
- Ne lépj ki harc közben a címképernyőre, hogy aztán újra betöltsd: [az eredetiből megtartott hiba szívósabbá teszi a testet](entry:actors.mobs.Yog). Ha meg kell állnod, zárd be az egész lapot, majd nyisd meg újra.
