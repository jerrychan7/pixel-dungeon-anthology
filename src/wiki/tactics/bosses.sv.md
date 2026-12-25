<!-- en: 32f80fce0698 -->

## Vad som fungerar mot bossar {#what-works}

Tabellen jämför bara förlamning, skräck, vaggvisa, förgiftning, eld och giftig gas. Det som en rad inte nämner fungerar.

{table.works}

Skräck hindrar {actors.mobs.Goo}, {actors.mobs.Tengu} och {actors.mobs.King} från att attackera en stund: ett tillfälle att dricka en dryck. Vaggvisa hjälper inte mycket: intill dig vaknar de snart.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- När det väl rör sig översvämmas trappan upp tills det dör. I vatten får det tillbaka {goo.heal} hälsa per tur.
- Fas: innan det attackerar kan det pumpa upp sig i {goo.pumpTurns} turer (”!!!”). Den uppumpade attacken når {goo.reach} rutor.
- Dess träffar kan täcka dig med [frätande gyttja](entry:actors.buffs.Ooze).

{advice}

- Kasta först på avstånd medan det sover: [det kan inte undvika innan det har upptäckt dig](page:mechanics/combat#surprise). Om du inte har på dig {items.rings.RingOfShadows}, svävar eller är osynlig väcker du det alltid genom att gå fram.
- Vid ”!!!”, ta dig till ett avstånd på minst {goo.away} rutor från den: [i samma ögonblick som det måste ta ett steg går laddningen förlorad](entry:actors.mobs.Goo). Om du inte kan komma så långt, stanna kvar och fortsätt slå.
- Locka det till torr mark: [vatten läker det](entry:actors.mobs.Goo).
- Gyttjan går inte bort av sig själv: kliv ner i vattnet för att [tvätta bort den](entry:actors.buffs.Ooze) och locka sedan bort Klegget igen.
- {items.potions.PotionOfLiquidFlame} fungerar: [det är inte immunt mot eld](entry:actors.mobs.Goo), men [vatten släcker elden](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Den träffar från vilket avstånd som helst längs en fri rak linje. När den ser dig men inte kan träffa teleporterar den sig.
- Fas: från och med sin attack nummer {tengu.attacks} teleporterar den sig bort i stället för att attackera om den står intill, och börjar sedan räkna om. Varje teleportation kan förvandla golv i arenan till synliga giftpilfällor. Rutorna längs väggarna ändras aldrig.
- Dörren till arenan är låst. {items.keys.IronKey} ligger i en kista i rummet utanför.

{advice}

- Hämta nyckeln först: [kistan med den finns i rummet utanför](entry:items.keys.IronKey).
- Gå inte omvägar runt fällor: [nya fällor syns](entry:actors.mobs.Tengu) och när du trycker på en avlägsen ruta går hjälten runt dem. Varje extra steg är en träff till på dig.
- Med bara närstridsvapen, gå rakt fram till den: [avstånd hindrar den inte från att träffa dig](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Den släpper ut giftig gas där den står varje tur.
- Fas: stenar faller bara när den går (de kan förlama den som står bredvid), och om den kliver på en inaktiv fälla reparerar den sig.
- Ingången stängs bakom dig tills den dör.

{advice}

- Stanna intill den och backa inte undan: [när den står intill går den inte](entry:actors.mobs.DM300). Går du ifrån följer den efter, fäller stenar och reparerar sig.
- Ta med läkande medel och drick dem på plats i stället för att gå undan för att återhämta dig: [den släpper ut mer gas varje tur](entry:actors.mobs.DM300).
- Använd avståndsattacker medan den går fram och slåss sedan i närstrid. [Förlamning fungerar](page:tactics/bosses#what-works): kasta {items.potions.PotionOfParalyticGas} på avstånd, använd avståndsattacker medan den är fast och håll dig utanför gasen.
- Använd inte skräck mot den: den går iväg, och på en inaktiv fälla [reparerar den sig själv](entry:actors.mobs.DM300).
- Att dricka {items.potions.PotionOfPurity} [skyddar dig mot giftig gas och förlamning](entry:actors.buffs.GasesImmunity) i {purity.turns} turer, bra för att avsluta striden i närstrid.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Hans rustning är tung. Så länge han har för få undersåtar går han till en piedestal för att tillkalla fler ({actors.mobs.King.Undead}) i stället för att attackera. De två piedestalerna används växelvis.
- Fas: ju lägre hans hälsa är, desto fler undersåtar kan finnas samtidigt ([tabell](entry:actors.mobs.King)).

{advice}

- Medan han går till en piedestal attackerar han inte, så följ efter och slå honom: [har han för få undersåtar går han för att tillkalla](entry:actors.mobs.King).
- Röj inte undan undersåtarna först: [då tillkallar han bara fler](entry:actors.mobs.King).
- Använd trollstavar om du har några: [en trollstav slår inget träffslag och rustning minskar inte dess skada](page:mechanics/combat#attack-order).
- Låt inte undersåtarna omringa dig: deras träffar kan [förlama](entry:actors.mobs.King.Undead).
- Undersåtarna överlever honom och fortsätter att attackera: du kan helt enkelt gå därifrån, eftersom det [inte ger någon erfarenhet](entry:actors.mobs.King.Undead) att döda dem.

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- När du lämnar trappan dyker den upp med två nävar och trappan försvinner. Den varken rör sig eller attackerar.
- Fas: medan nävarna lever tar den mycket mindre skada ([andelar](entry:actors.mobs.Yog)). Om den dödas dör nävarna.
- En träff på den i närstrid eller med kastvapen skapar {actors.mobs.Yog.Larva} intill den.
- {actors.mobs.Yog.RottingFist} läks i vatten. {actors.mobs.Yog.BurningFist} attackerar på avstånd och tänder eld på omgivningen.

{advice}

- Döda nävarna före kroppen: [slag mot kroppen medan de lever är till största delen bortkastade](entry:actors.mobs.Yog).
- Använd trollstavar mot kroppen: [bara träffar i närstrid och med kastvapen skapar larver](entry:actors.mobs.Yog.Larva).
- Dra {actors.mobs.Yog.RottingFist} till torr mark: [vatten läker den](entry:actors.mobs.Yog.RottingFist).
- Har du en trollstav eller kastvapen, slåss mot {actors.mobs.Yog.BurningFist} på avstånd: [dess avståndsattack tar dubbelt så lång tid](entry:actors.mobs.Yog.BurningFist). Att gå nära lönar sig bara i mycket tung rustning.
- Vatten hjälper inte medan du står intill den, eftersom den tänder eld på golvet igen varje tur: gå därifrån och [kliv sedan ner i vatten](entry:actors.buffs.Burning).
- Avsluta inte till titelskärmen mitt i striden för att sedan läsa in igen: [en bugg som har bevarats från originalet gör kroppen tåligare](entry:actors.mobs.Yog). Om du måste sluta, stäng hela sidan och öppna den igen.
