<!-- en: 32f80fce0698 -->
## Co na bosse funguje {#what-works}

Tabulka porovnává jen paralýzu, hrůzu, ukolébání, otravu, oheň a toxický plyn; co řádek neuvádí, to funguje.

{table.works}

Hrůza na chvíli zabrání útočit bossům {actors.mobs.Goo}, {actors.mobs.Tengu} a {actors.mobs.King}: příležitost vypít lektvar. Ukolébání moc nepomáhá: když stojíš vedle nich, brzy se probudí.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Jakmile se pohne, schody nahoru zaplaví voda, dokud tento boss nezemře. Ve vodě si obnovuje {goo.heal} zdraví za tah.
- Fáze: před útokem se může nafukovat po dobu {goo.pumpTurns} tahů („!!!“); úder po nafouknutí dosáhne do vzdálenosti {goo.reach} políček.
- Jeho zásahy tě můžou pokrýt efektem [Žíravý sliz](entry:actors.buffs.Ooze).

{advice}

- Když spí, nejdřív házej z dálky: [neuhne, dokud si tě nevšimne](page:mechanics/combat#surprise). Pokud nemáš nasazený {items.rings.RingOfShadows}, nevznášíš se a nemáš efekt Neviditelnost, přiblížení ho vždy vzbudí.
- Při „!!!“ odejdi aspoň na vzdálenost {goo.away} políček: [jakmile musí udělat krok, nafouknutí propadne](entry:actors.mobs.Goo). Když se tak daleko nedostaneš, zůstaň a útoč dál.
- Vylákej ho na suchou zem: [voda ho léčí](entry:actors.mobs.Goo).
- Sliz sám nezmizí: vstup do vody a [smyj ho](entry:actors.buffs.Ooze), potom bosse zase odlákej.
- {items.potions.PotionOfLiquidFlame} funguje: [vůči ohni není imunní](entry:actors.mobs.Goo), ale [voda oheň uhasí](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Zasáhne z jakékoli vzdálenosti po volné přímé linii; když tě vidí, ale zasáhnout nemůže, teleportuje se.
- Fáze: od svého útoku číslo {tengu.attacks} se, pokud stojí vedle tebe, místo útoku teleportuje pryč a pak počítá znovu. Každá teleportace může změnit podlahu v aréně na viditelné jedovaté šipkové pasti. Políčka podél zdí se nemění nikdy.
- Dveře do arény jsou zamčené; {items.keys.IronKey} je v truhle v místnosti před nimi.

{advice}

- Nejdřív si vezmi klíč: [jeho truhla je v místnosti před arénou](entry:items.keys.IronKey).
- Neobcházej pasti oklikou: [nové jsou vidět](entry:actors.mobs.Tengu) a když klepneš na vzdálené políčko, hrdina je obejde; každý krok navíc je další zásah do tebe.
- Když máš jen zbraň na blízko, prostě se přibliž: [vzdálenost mu v zásahu nezabrání](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Každý tah vypouští toxický plyn tam, kde stojí.
- Fáze: kameny padají jen tehdy, když chodí (můžou paralyzovat toho, kdo stojí vedle), a když šlápne na nečinnou past, opraví se.
- Vchod se za tebou zavře, dokud tento boss nezemře.

{advice}

- Zůstaň vedle něj a necouvej: [když stojí vedle tebe, nechodí](entry:actors.mobs.DM300); když odstoupíš, jde za tebou, shazuje kameny a opravuje se.
- Vezmi s sebou léčení a vypij ho na místě, místo odcházení za zotavením: [každý tah vypouští další plyn](entry:actors.mobs.DM300).
- Dokud k tobě jde, útoč na dálku, potom bojuj zblízka. [Paralýza funguje](page:tactics/bosses#what-works): hoď z dálky {items.potions.PotionOfParalyticGas}, dokud je paralyzovaný, útoč na dálku a do plynu nevstupuj.
- Nepoužívej na něj hrůzu: odejde a na nečinné pasti se [opraví](entry:actors.mobs.DM300).
- Vypití lektvaru {items.potions.PotionOfPurity} tě po dobu {purity.turns} tahů [chrání před toxickým plynem a paralýzou](entry:actors.buffs.GasesImmunity), hodí se k dokončení boje zblízka.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Má těžkou zbroj. Když mu chybí poskoci, neútočí, ale jde k podstavci a vyvolává další ({actors.mobs.King.Undead}); oba podstavce střídá.
- Fáze: čím méně má zdraví, tím víc poskoků může existovat najednou ([tabulka](entry:actors.mobs.King)).

{advice}

- Když jde k podstavci, neútočí, takže jdi za ním a útoč na něj: [když mu chybí poskoci, jde vyvolávat](entry:actors.mobs.King).
- Nevybíjej nejdřív poskoky: [jenom vyvolá další](entry:actors.mobs.King).
- Máš-li hůlky, použij je: [hůlka na zásah nehází a zbroj její poškození nesnižuje](page:mechanics/combat#attack-order).
- Nenech se poskoky obklíčit: jejich zásahy tě můžou [paralyzovat](entry:actors.mobs.King.Undead).
- Poskoci ho přežijí a útočí dál: můžeš prostě odejít, protože za jejich zabití [nejsou žádné zkušenosti](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Když odejdeš od schodů, objeví se se dvěma pěstmi a schody zmizí. Nehýbe se a neútočí.
- Fáze: dokud pěsti žijí, utrpí mnohem menší poškození ([podíly](entry:actors.mobs.Yog)). Když zemře, pěsti zemřou s ním.
- Když ho zasáhneš zblízka nebo vrhací zbraní, vyvolá se vedle něj nepřítel {actors.mobs.Yog.Larva}.
- {actors.mobs.Yog.RottingFist} se ve vodě léčí; {actors.mobs.Yog.BurningFist} útočí na dálku a zapaluje své okolí.

{advice}

- Zabij pěsti dřív než tělo: [zásahy do těla jsou, dokud pěsti žijí, z větší části promarněné](entry:actors.mobs.Yog).
- Na tělo používej hůlky: [larvy vyvolávají jen zásahy zblízka a vrhací zbraní](entry:actors.mobs.Yog.Larva).
- Vylákej nepřítele {actors.mobs.Yog.RottingFist} na suchou zem: [voda ho léčí](entry:actors.mobs.Yog.RottingFist).
- S hůlkou nebo vrhacími zbraněmi bojuj proti nepříteli {actors.mobs.Yog.BurningFist} z dálky: [jeho útok na dálku trvá dvakrát déle](entry:actors.mobs.Yog.BurningFist). Přiblížit se vyplatí jen ve velmi těžké zbroji.
- Voda nepomůže, dokud stojíš u něj, protože každý tah znovu zapaluje podlahu: odejdi a pak [vstup do vody](entry:actors.buffs.Burning).
- Uprostřed boje neodcházej na titulní obrazovku a hru pak nenačítej: [chyba zachovaná z originálu dělá tělo odolnějším](entry:actors.mobs.Yog). Když musíš přestat, zavři celou stránku a otevři ji znovu.
