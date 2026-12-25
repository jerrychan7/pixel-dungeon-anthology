<!-- en: 845a82434625 -->

## Tapasztalat és hősszint {#hero-levels}

Az L. szintről a következőre {xp.base} + {xp.step} × L tapasztalat kell: az elején {xp.first}. A felesleges tapasztalat átkerül a következő szintre. A {experiencePotion} pontosan annyit ad, amennyi a következő szinthez hiányzik. Ha az {ankh} támaszt fel, a következő szint felé gyűjtött tapasztalat elvész. A táblázat csak néhány szintet sorol fel; a többire a képlet érvényes.

{table.xp}

Minden szint +{gain.health} maximális életerőt ad (és ennyit gyógyít is), valamint +{gain.attack} pontosságot és +{gain.defense} kitérést. A hős {start.attack} pontossággal és {start.defense} kitéréssel kezd. A szintek nem adnak erőt.

A kezdő életerő a kaszttól függ: lásd a [hősöket](page:heroes#compare).

## Rejtett dolgok észrevétele {#noticing}

Járás közben a hős észrevehet egy közeli rejtett ajtót vagy csapdát. Az esély minden rejtett mezőre {awareness.last}. szintig nő, utána nem változik. A szándékos keresés mindig megtalálja, ami melletted rejtőzik.

Mentés betöltése után a játék úgy számolja ezt az esélyt, mintha a hős {awareness.first}. szintű lenne. Csak egy későbbi, legfeljebb {awareness.last}. szintre történő szintlépés javítja ki, ezért {awareness.last}. szinttől kezdve a kezdő értéken marad.

{table.awareness}

## A szörnyekért járó tapasztalat {#monster-experience}

A szörny csak akkor ad tapasztalatot, ha a hős szintje nem haladja meg a szörny határértékét. Akkor is megkapod, ha nem te ölted meg, hanem valami más. A véletlenszerű zsákmány addig jár, amíg a hős legfeljebb {loot.margin} szinttel van e határ felett, azon túl megszűnik; az összehasonlításban az a szint számít, amelyet e szörny tapasztalatának megszerzése után elértél.

{table.mobs}

Az {mimic} minél mélyebb emeleten van, annál erősebb, és több tapasztalatot ad:

{table.mimic}

Nem ad tapasztalatot: {none}.

## Alosztályok {#subclasses}

Alosztályt ennek elolvasásával kapsz: {tomeItem}; a kazamata {tome.depth}. emeletén a {tengu} hagyja hátra. Hogy hogyan szerezhető meg a könyv, és mit tud a nyolc alosztály, azt lásd a [hősök oldalán](page:heroes#subclasses).

## Tárgyak fejlesztése {#upgrading}

A {upgradeScroll} fegyveren, páncélon, pálcán és gyűrűn működik. Ezeket nem lehet fejleszteni: {notUpgradable}, valamint a dobófegyvereket a bumeráng kivételével. A fejlesztés az átkot is leveszi, helyreállítja a tartósságot, és megmutatja, hogy a tárgy nem átkozott. Az azonosítatlan tárgy szintjét nem fedi fel. Törött tárgyon a tekercs csak megjavítja és leveszi az átkot, szintet nem ad.

{table.upgrade}

Más módok a szint növelésére:

- A küldetés után a {blacksmith} egyszer átkovácsol: adj neki két azonos fajtájú tárgyat, mindkettő azonosított, egyik sem átkozott, és egyik szintje sem nulla alatti. A magasabb szintű fejlesztést kap, a másik megsemmisül.
- A fejlesztett {shortSword} átkovácsolásra használható fel: elvész, és egy másik közelharci fegyver (nem a {boomerang}) fejlesztést kap. Ez {reforge.turns} körbe telik.
- A pálcát egyesítheted, ha a fajtájából több is van nálad. Sem küldetés, sem azonosítás nem kell hozzá. Az a pálca, amelyikkel az egyesítést indítod, eltűnik; a kiválasztott megmarad, és a kettő közül a magasabbnál eggyel magasabb szintű lesz. Ez {merge.turns} körbe telik. Az eredmény szintje csak akkor látszik, ha mindkét szint ismert volt.
- A fejlesztett {magicMissile} varázstalanítható: eltűnik, és egy másik, általad választott pálca fejlesztést kap. Ez {disenchant.turns} körbe telik.

## A bűbáj elvesztése {#enchantment-loss}

A megbűvölt fegyver vagy a varázsjeles páncél fejlesztése eltávolíthatja a bűbájt vagy a varázsjelet. Ha a fejlesztés előtti szint L, az esély (L − {loss.one}) / L. {loss.one} szintű vagy alacsonyabb tárgynál ez soha nem történik meg. A táblázaton túli szintekre ugyanez a szabály érvényes. A {shortSword} átkovácsolása mindig megtartja a bűbájt; a {blacksmith} átkovácsolása ugyanúgy elvesztheti, mint bármely más fejlesztés. Az {enchantScroll} csak közelharci fegyveren, a {boomerang} fegyveren és páncélon működik: új bűbájt vagy varázsjelet ad a szint megváltoztatása nélkül.

{table.loss}

## Tartósság {#durability}

Csak a fejlesztett tárgyak kopnak. A fegyver találatonként, a páncél elszenvedett találatonként, a pálca lövésenként, a gyűrű pedig viselt körönként veszít egy használatot. Ha ismered egy tárgy szintjét, figyelmeztetést kapsz, amikor el fog törni, és amikor eltörik; az ismeretlen szintű tárgy semmilyen figyelmeztetést nem ad. Amíg meg nem javítod, a törött fegyver, páncél vagy pálca úgy hat, mintha nem lenne fejlesztve, bár az erőigénye és a pálca legnagyobb töltetszáma a fejlesztett érték marad; a törött gyűrű úgy működik, mint egy első szintű. A {upgradeScroll} bármelyiket megjavítja. Az {enchantScroll} a közelharci fegyvereket, a {boomerang} fegyvert és a páncélt javítja meg. A {weightstone} a közelharci fegyvert vagy a {boomerang} fegyvert javítja meg, és a jelenlegitől eltérő kiegyensúlyozást kell választanod. Minden további szint ugyanannyi használattal hamarabb törik el, egészen a legkisebb értékig, amelyet +{durability.floor} szinten ér el. Használatok száma a törésig:

{table.durability}

## Átkok: hogyan veheted le az átkozott felszerelést {#curses}

Az átkozott fegyvert, páncélt vagy gyűrűt, ha egyszer felvetted, nem lehet levenni. Így veheted le róla az átkot:

- Olvass el egy tekercset: {removeCurse}. Hat minden viselt tárgyra és a hátizsákodban lévőkre, de a benne lévő táskák tartalmára nem.
- Fejleszd a tárgyat. Minden fejlesztés leveszi róla az átkot: {upgradeScroll}, a {shortSword} átkovácsolása, egyesítés vagy a {magicMissile} varázstalanítása.
- Használj {enchantScroll} tekercset közelharci fegyveren, a {boomerang} fegyveren vagy páncélon.
- Igyál a {wellOfHealth} vizéből, vagy támasszon fel az {ankh}: mindkettő megszabadít minden viselt tárgyat.
