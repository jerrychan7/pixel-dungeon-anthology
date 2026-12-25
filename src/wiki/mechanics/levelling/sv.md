<!-- en: 845a82434625 -->

## Erfarenhet och hjältenivåer {#hero-levels}

Att gå från nivå L till nästa kräver {xp.base} + {xp.step} × L erfarenhet: {xp.first} i början. Överskottet av erfarenhet följer med till nästa nivå. {experiencePotion} ger precis det som saknas till nästa nivå. Om du återuppväcks av {ankh} går den erfarenhet du hade samlat mot nästa nivå förlorad. Tabellen visar bara vissa nivåer, och formeln täcker resten.

{table.xp}

Varje nivå ger +{gain.health} i maxhälsa (och läker lika mycket), +{gain.attack} i träffsäkerhet och +{gain.defense} i undvikande. En hjälte börjar med träffsäkerhet {start.attack} och undvikande {start.defense}. Nivåer ger ingen styrka.

Hälsan i början beror på klassen: se [hjältar](page:heroes#compare).

## Att upptäcka det dolda {#noticing}

Medan hjälten går kan en lönndörr eller fälla i närheten upptäckas. Chansen för varje dold ruta ökar upp till nivå {awareness.last} och ligger sedan stilla. Om du söker med flit hittar du alltid det som är dolt intill dig.

När ett sparat spel läses in räknas chansen ut som om hjälten hade nivå {awareness.first}. Den rättas bara till av en senare nivåhöjning till nivå {awareness.last} eller lägre, så från och med nivå {awareness.last} ligger den kvar på startvärdet.

{table.awareness}

## Erfarenhet från monster {#monster-experience}

Ett monster ger erfarenhet bara så länge hjältens nivå inte ligger över monstrets gräns. Du får den oavsett om du dödade monstret eller om något annat gjorde det. Slumpmässigt byte fortsätter att släppas så länge hjälten ligger högst {loot.margin} nivåer över den gränsen och upphör därutöver. Den nivå som jämförs är den du har efter att ha fått monstrets erfarenhet.

{table.mobs}

{mimic} blir starkare ju djupare du kommer och ger mer erfarenhet:

{table.mimic}

Ingen erfarenhet: {none}.

## Inriktningar {#subclasses}

Att läsa {tomeItem} ger en inriktning. {tengu} på våning {tome.depth} släpper boken. Hur du får boken och vad var och en av de åtta inriktningarna gör: se [hjältar](page:heroes#subclasses).

## Att uppgradera föremål {#upgrading}

{upgradeScroll} fungerar på vapen, rustningar, trollstavar och ringar. Dessa kan inte uppgraderas: {notUpgradable}, samt andra kastvapen än bumerangen. En uppgradering tar också bort en förbannelse, återställer hållbarheten och visar att föremålet inte är förbannat. Den avslöjar inte nivån på ett oidentifierat föremål. På ett trasigt föremål reparerar skriftrullen bara och tar bort förbannelsen, utan att lägga till någon nivå.

{table.upgrade}

Andra sätt att lägga till en nivå:

- Efter uppdraget smider {blacksmith} om en enda gång: ge två föremål av samma sort, båda identifierade och inget av dem förbannat eller under nivå noll. Det med högst nivå uppgraderas och det andra förstörs.
- Ett uppgraderat {shortSword} kan smidas om: det förbrukas och ett annat närstridsvapen (inte {boomerang}) uppgraderas. Det tar {reforge.turns} turer.
- En trollstav kan slås ihop när du bär fler än en av samma sort. Inget uppdrag och ingen identifiering behövs. Trollstaven du slår ihop från försvinner. Den du väljer blir kvar, en nivå över den högsta av de två. Det tar {merge.turns} turer. Resultatets nivå visas bara om båda nivåerna var kända.
- En uppgraderad {magicMissile} kan avförtrollas: den försvinner och en annan trollstav som du väljer uppgraderas. Det tar {disenchant.turns} turer.

## Att förlora en förtrollning {#enchantment-loss}

Att uppgradera ett förtrollat vapen eller en rustning med glyf kan ta bort förtrollningen eller glyfen. Med nivån L före uppgraderingen är chansen (L − {loss.one}) / L. Det händer aldrig vid nivå {loss.one} eller lägre. Nivåer över tabellen följer samma regel. Att smida om med {shortSword} behåller alltid förtrollningen. När {blacksmith} smider om kan den gå förlorad precis som vid alla andra uppgraderingar. {enchantScroll} fungerar bara på närstridsvapen, {boomerang} och rustningar: den ger en ny förtrollning eller glyf utan att ändra nivån.

{table.loss}

## Hållbarhet {#durability}

Bara uppgraderade föremål slits. Ett vapen förlorar en användning per träff, en rustning per mottagen träff, en trollstav per avfyrning och en ring per tur den bärs. När du känner till ett föremåls nivå varnas du när det är nära att gå sönder och när det går sönder. Ett föremål med okänd nivå ger ingen varning alls. Tills det repareras har ett trasigt vapen, en trasig rustning eller trollstav samma effekt som ett utan uppgraderingar, men styrkekravet och trollstavens högsta antal laddningar förblir som efter uppgraderingarna. En trasig ring fungerar som en ring på nivå ett. {upgradeScroll} reparerar vilket som helst av dem. {enchantScroll} reparerar närstridsvapen, {boomerang} och rustningar. {weightstone} reparerar ett närstridsvapen eller {boomerang}, och du måste välja en annan balansering än den nuvarande. Varje ytterligare nivå går sönder efter lika många användningar färre, ner till ett minimum som nås vid nivå +{durability.floor}. Användningar tills det går sönder:

{table.durability}

## Förbannelser: så tar du av förbannad utrustning {#curses}

Ett förbannat vapen, en förbannad rustning eller ring kan inte tas av när föremålet väl är utrustat. Sätt att ta bort förbannelsen:

- Läs {removeCurse}. Den verkar på allt du har på dig och på föremålen i ryggsäcken, men inte på föremål inuti andra väskor.
- Uppgradera föremålet. Varje uppgradering tar bort förbannelsen på föremålet: {upgradeScroll}, att smida om med {shortSword}, att slå ihop trollstavar eller att avförtrolla {magicMissile}.
- Använd {enchantScroll} på ett närstridsvapen, {boomerang} eller en rustning.
- Drick ur {wellOfHealth} eller bli återuppväckt av {ankh}: båda befriar allt du har på dig.
