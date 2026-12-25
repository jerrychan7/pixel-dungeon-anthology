<!-- en: 8a37b421b978 -->

## Ordningen i en attack {#attack-order}

Attacker i närstrid och med kastvapen går båda till så här:

- Träffen slås fram. En miss avslutar attacken.
- Målets rustning slås fram: hur mycket den absorberar den här gången.
- Angriparens skada slås fram och det absorberade dras av, dock aldrig till mindre än noll.
- Angriparens tillägg: vapnets förtrollning, kombinationsskadan hos en {gladiator}, laddningarna i trollstaven hos en {battlemageName} och så vidare.
- Effekterna hos målet: den extra skadan från en {assassinName} mot ett monster som inte har upptäckt angriparen; när hjälten träffas {ringThorns}, {earthroot} och rustningens glyf.
- Motstånd eller immunitet mot den här källan minskar skadan, och sedan förloras hälsa.

Trollstavar slår inget träffslag, och rustning minskar inte deras skada.

## Om du träffar {#hit-chance}

Båda sidor väljer ett slumpmässigt tal mellan noll och sin egen träffsäkerhet (eller sitt eget undvikande). Attacken träffar om angriparens tal inte är lägre än försvararens.

| Undvikande jämfört med träffsäkerhet | Normal attack | Magisk attack |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Formeln, med träffsäkerheten A och undvikandet D:

- När A är minst D är träffchansen 1 − D ÷ (2 × A). Till exempel träffar träffsäkerhet {ex.hit.attack} mot undvikande {ex.hit.defense} med {ex.hit.chance} chans.
- När A är under D är träffchansen A ÷ (2 × D). Till exempel ger träffsäkerhet {ex.hit.attack} mot undvikande {ex.miss.defense} träffchansen {ex.miss.chance}. Som magisk attack blir den {ex.miss.magic}.

Vid monstrens magiska attacker är angriparens tal {magicFactor}: blicken från {eye} (även intill), samt blixten från {shaman}, skuggskottet från {warlock} och attacken från {burningFist} på avstånd (de tre sistnämnda attackerar normalt när de står intill). Rustning minskar inte magiska attacker, och {ringThorns}, {earthroot} och rustningsglyfer påverkar dem inte.

Chansen att träffa och att bli träffad för varje monster finns på [monstersidan](page:monsters).

## Överraskningsattacker {#surprise}

Om ett monster inte hade upptäckt dig under sin senaste tur räknas dess undvikande som noll och du träffar alltid. Det gäller sovande monster, monster som inte kunde se dig bakom en dörr eller ett hörn och attacker som görs medan du har effekten {invisibility}. Att bli träffat får inte monstret att upptäcka dig direkt: det måste först få sin tur. Ett monster som har effekten {paralysis} eller {frost} har också noll i undvikande. {mimic} och {wraith} upptäcker dig så fort de dyker upp.

En {assassinName} gör extra skada mot ett monster som inte har upptäckt angriparen. Med skadan menas här det som återstår efter rustningen och angriparens tillägg. Det extra är ett tal från ett upp till ett mindre än den skadan, till exempel {assassin.extra} vid {assassin.damage} skada. Vid mycket liten skada är det {assassin.small}, även när rustningen har absorberat allt. Följande får inte den extra skadan: {exempt}.

{yog} självt räknas alltid som att det inte har upptäckt dig: varje attack mot det träffar.

## Din träffsäkerhet och ditt undvikande {#accuracy-evasion}

En hjälte på nivå ett har {hero.accuracy} i träffsäkerhet och {hero.evasion} i undvikande och får {level.accuracy} respektive {level.evasion} till för varje nivå. Till exempel är träffsäkerheten på nivå {ex.level} lika med {ex.levelAccuracy}.

Lägg först till: en {rogue} som har på sig en rustning och har överflödig styrka får {rogueEvasion} i undvikande för varje överflödigt styrkepoäng. Multiplicera sedan med följande och avrunda nedåt:

- Varje nivå på {ringAccuracy}: träffsäkerhet {ring.accuracy}. Varje nivå på {ringEvasion}: undvikande {ring.evasion}. Nivåerna multipliceras med varandra, till exempel ger en ring av noggrannhet +{ex.ringLevel} värdet {ex.ringTwice}.
- Varje vapens egen träffsäkerhet finns på [vapensidan](page:weapons). Om ett vapen har balanserats för träffsäkerhet med {weightstone} multipliceras träffsäkerheten en gång till: {imbue.accuracy}.
- Kast mot en fiende intill: träffsäkerhet {adjacentThrow}.
- När en {warrior} kastar räknas styrkekravet som {warrior.throw} högre för träffsäkerheten. När en {huntress} kastar räknas det som {huntress.throw} lägre för träffsäkerhet och hastighet.
- Medan du har effekten {paralysis}: undvikande {paralysed}.
- En {freerunnerName} som inte svälter, har tillräcklig styrka för den burna rustningen och är mitt i en handling, till exempel en förflyttning: undvikande {freerunner.evasion}.

Räkneexempel:

- En hjälte på nivå {ex.level} med en ring av noggrannhet +{ex.ringLevel} har träffsäkerhet {ex.ringAccuracy}.
- En {rogue} på nivå ett med {ex.rogueSpare} överflödiga styrkepoäng i rustningen och en ring för undvikande på nivå ett har {ex.rogueEvasion} i undvikande.

## Rustning {#armor}

Varje gång du träffas absorberar rustningen ett heltal från noll till sitt rustningsvärde, alla lika sannolika. Rustningsvärde = klass × ({armor.tier} + uppgraderingsnivå, plus {armor.glyph} med en glyf). Till exempel har {plate} +{ex.plate.level} med en glyf, av klass {ex.plate.tier}, rustningsvärdet {ex.plate.value}. En trasig rustning räknas som inte uppgraderad. Effekten {barkskin} läggs till rustningsvärdet.

Monstrens rustning slås fram på samma sätt. Kastattacker från en {sniper} ignorerar målets rustning.

Rustning absorberar inte skada som inte är en träff: gaser, eld, förgiftning, hunger och liknande. Tre undantag använder också rustningsvärdet:

- Greppfälla: blödningens styrka minskas med ett tal från noll till halva rustningsvärdet.
- En explosion från {bomb}: skadan minskas med ett tal från noll upp till, men inte med, rustningsvärdet.
- Explosionen när {skeleton} dör: skadan minskas med ett tal från noll till halva rustningsvärdet.

## Din skada {#damage}

- Obeväpnad: alltid {unarmed.weak} så länge styrkan är högst {unarmed.threshold}. Vid styrka {unarmed.strength} är skadan {unarmed.strong}.
- Med ett vapen: mellan vapnets lägsta och högsta skada, där mittvärdena förekommer oftare än ytterkanterna. Se [vapensidan](page:weapons).
- Om du har mer styrka än vapnet kräver läggs ett tal från noll till de överflödiga styrkepoängen till. En {huntress} får detta bara vid kast, andra klasser bara i närstrid.
- Under effekten {fury} är den framslagna skadan {fury.factor} (avrundat nedåt), och rustningen dras av efteråt. Om till exempel {ex.rolled} slås fram och {ex.blocked} absorberas blir skadan normalt {ex.plain} och under effekten {ex.furious}. En {berserkerName} får effekten efter att ha förlorat hälsa av vilken orsak som helst och har högst {fury.health} av maxhälsan kvar. Den upphör när hälsan är över den gränsen igen.
- En {battlemageName} som träffar med en trollstav lägger till trollstavens nuvarande laddningar. När träffen gör skada och trollstaven inte är full återställs först en laddning. En full trollstav förlorar i stället extra hållbarhet. Till exempel ger en full {missileWand} med {mage.charges} laddningar {mage.extra} extra.
- En {gladiator} som träffar flera gånger i rad med ett närstridsvapen gör extra skada: se kombinationstabellen nedan.

### Kombinationstabell {#combo}

En {gladiator} som träffar flera gånger i rad med ett närstridsvapen får extra skada från och med träff {combo.from}. Om tiden till nästa träff överstiger antalet turer i tabellen börjar räkningen om.

| Träff | Extra | Högst antal turer till nästa |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Varje träff efter det lägger till {combo.step} mer och tillåter {combo.shrink} turer mindre. Till exempel ger {ex.combo.damage} skada på träff {combo.last} ett tillägg på {ex.combo.extra}. Med en tur per träff tar kedjan slut vid träff {combo.last}. Vapen som tar mer än {combo.window1} turer per träff kan inte bygga någon kedja.

## För lite styrka {#low-strength}

Räkna hur många poäng ett föremåls styrkekrav ligger över din styrka. Effekten multipliceras en gång för varje poäng. Vapen och rustning räknas var för sig.

| Poäng som saknas | Vapen: kvarvarande träffsäkerhet | Vapen: attacktid |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Poäng som saknas | Rustning: kvarvarande undvikande | Rustning: gångtid |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Till exempel har en hjälte på nivå ett som saknar två poäng {ex.shortAccuracy} i träffsäkerhet. För lite styrka sänker varken vapnets skada eller rustningsvärdet.

## Attackhastighet {#attack-speed}

En attack tar vapnets egen tid (en tur obeväpnad, se [vapensidan](page:weapons)), multiplicerad med:

- Straffet för otillräcklig styrka ovan.
- Ett vapen balanserat för hastighet: {imbue.speed}.
- För en {berserkerName} med minst {berserker.from} varelser på de åtta rutorna omkring tar var och en av dem bort {berserker.share} av tiden för en närstridsattack, vän eller fiende. Med två är tiden {berserker.two}, med alla åtta rutor upptagna {berserker.eight}.
- Varje nivå på {ringHaste} gör att allt du gör går {ring.haste} så fort.
- Medan du har effekten {slowName} multipliceras tiden med (1 + antal turer kvar ÷ {slow.divisor}): {slow.factor} med {slow.turns} turer kvar, {slow.halfFactor} med {slow.half} kvar.
- En kastträff av en {sniper} eller en {battlemageName} markerar målet. Nästa kast mot det tar {sniperMark} så lång tid. Markeringen varar bara {markLasts} så länge som vapnets vanliga attacktid, så kasta igen direkt.

Till exempel tar {spear} {ex.spear.fit} turer per träff med tillräcklig styrka och {ex.spear.short} turer när ett poäng saknas.

Effekten {crippleName} påverkar bara gång (tid {cripple}), inte attacker. En {freerunnerName} som inte svälter och har tillräcklig styrka för den burna rustningen springer med {freerunner.speed} hastighet.
