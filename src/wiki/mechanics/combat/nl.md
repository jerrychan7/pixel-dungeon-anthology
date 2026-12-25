<!-- en: 8a37b421b978 -->
## De volgorde van een aanval {#attack-order}

Aanvallen van dichtbij en worpen verlopen allebei zo:

- Er wordt bepaald of de aanval raakt. Bij een misser stopt de aanval.
- Er wordt bepaald hoeveel het harnas van het doelwit deze keer opvangt.
- De schade van de aanvaller wordt bepaald. Daar gaat de opgevangen schade van af, tot niet minder dan nul.
- De extra’s van de aanvaller: de betovering van het wapen, de comboschade van de {gladiator}, de ladingen van de toverstaf van de {battlemageName} enzovoort.
- De effecten van het doelwit: de extra schade van de {assassinName} tegen een monster dat hem niet heeft opgemerkt; als de held wordt geraakt, {ringThorns}, {earthroot} en het symbool op het harnas.
- Weerstand of immuniteit tegen deze bron verlaagt de schade, daarna gaat er gezondheid af.

Bij toverstaven hoeft niet te worden bepaald of ze raken, en het harnas vermindert hun schade niet.

## Of je raakt {#hit-chance}

Beide kanten kiezen een willekeurig getal tussen nul en hun eigen nauwkeurigheid (of ontwijking). De aanval raakt als het getal van de aanvaller niet lager is dan dat van de verdediger.

| Ontwijking vergeleken met nauwkeurigheid | Gewone aanval | Magische aanval |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

De formule, met nauwkeurigheid A en ontwijking D:

- Als A minstens D is, is de kans om te raken 1 − D ÷ (2 × A). Voorbeeld: nauwkeurigheid {ex.hit.attack} tegen ontwijking {ex.hit.defense} raakt met een kans van {ex.hit.chance}.
- Als A lager is dan D, is de kans om te raken A ÷ (2 × D). Voorbeeld: nauwkeurigheid {ex.hit.attack} tegen ontwijking {ex.miss.defense} geeft {ex.miss.chance}; als magische aanval {ex.miss.magic}.

Bij magische aanvallen van monsters is het getal van de aanvaller {magicFactor}: de blik van een {eye} (ook van dichtbij), en, van een afstand, de bliksem van de {shaman}, de schaduwschicht van de {warlock} en de aanval van de {burningFist} (deze drie vallen van dichtbij gewoon aan). Het harnas vermindert magische aanvallen niet, en {ringThorns}, {earthroot} en symbolen op harnassen werken er niet op.

Per monster staan je trefkans en de trefkans van het monster tegen jou op de [monsterpagina](page:monsters).

## Verrassingsaanvallen {#surprise}

Als een monster je in zijn laatste beurt niet had opgemerkt, telt zijn ontwijking als nul en raak je altijd. Dit geldt voor slapende monsters, voor monsters die je niet konden zien achter een deur of een hoek, en voor aanvallen terwijl je het effect {invisibility} hebt. Als een monster wordt geraakt, merkt het je niet meteen op: het moet eerst aan de beurt komen. Een monster met het effect {paralysis} of {frost} heeft ook ontwijking nul. De {mimic} en de {wraith} merken je op zodra ze verschijnen.

De {assassinName} doet extra schade aan een monster dat hem niet heeft opgemerkt. Met de schade is hier bedoeld wat overblijft na het harnas en de extra’s van de aanvaller. De extra schade is een getal van één tot één minder dan die schade, bijvoorbeeld {assassin.extra} bij {assassin.damage} schade; bij heel weinig schade is het {assassin.small}, ook als het harnas alles opving. Deze monsters krijgen de extra schade niet: {exempt}.

Voor {yog} zelf geldt altijd dat hij je niet heeft opgemerkt: elke aanval op hem raakt.

## Je nauwkeurigheid en ontwijking {#accuracy-evasion}

Een held van niveau één heeft {hero.accuracy} nauwkeurigheid en {hero.evasion} ontwijking, en krijgt er met elk niveau {level.accuracy} en {level.evasion} bij. Voorbeeld: op niveau {ex.level} is de nauwkeurigheid {ex.levelAccuracy}.

Tel eerst op: een {rogue} die een harnas draagt en kracht over heeft, krijgt voor elk punt overtollige kracht {rogueEvasion} ontwijking. Vermenigvuldig daarna met het volgende en rond naar beneden af:

- Elk niveau van de {ringAccuracy}: nauwkeurigheid {ring.accuracy}. Elk niveau van de {ringEvasion}: ontwijking {ring.evasion}. De niveaus stapelen door vermenigvuldiging, zo is een +{ex.ringLevel} ring van nauwkeurigheid {ex.ringTwice}.
- De eigen nauwkeurigheid van elk wapen staat op de [wapenpagina](page:weapons). Bij een wapen dat met een {weightstone} op nauwkeurigheid is uitgebalanceerd, wordt de nauwkeurigheid nog eens vermenigvuldigd: {imbue.accuracy}.
- Gooien naar een vijand naast je: nauwkeurigheid {adjacentThrow}.
- Als de {warrior} gooit, telt de vereiste kracht voor de nauwkeurigheid {warrior.throw} hoger. Als de {huntress} gooit, telt die voor de nauwkeurigheid en de snelheid {huntress.throw} lager.
- Zolang je het effect {paralysis} hebt: ontwijking {paralysed}.
- Een {freerunnerName} die niet uitgehongerd is, sterk genoeg is voor het gedragen harnas en midden in een handeling zoals lopen zit: ontwijking {freerunner.evasion}.

Uitgewerkte voorbeelden:

- Een held van niveau {ex.level} met een +{ex.ringLevel} ring van nauwkeurigheid heeft nauwkeurigheid {ex.ringAccuracy}.
- Een {rogue} van niveau één met {ex.rogueSpare} overtollige kracht voor het harnas en een ring van ontwijking van niveau één heeft ontwijking {ex.rogueEvasion}.

## Harnas {#armor}

Elke keer dat je wordt geraakt, vangt het harnas een geheel getal van nul tot zijn harnaswaarde op, elk getal even waarschijnlijk. Harnaswaarde = rang × ({armor.tier} + verbeteringsniveau, plus {armor.glyph} met een symbool). Voorbeeld: {plate} +{ex.plate.level} met een symbool, rang {ex.plate.tier}, heeft harnaswaarde {ex.plate.value}. Een kapot harnas telt als niet verbeterd. Het effect {barkskin} telt op bij de harnaswaarde.

Het harnas van een monster wordt op dezelfde manier bepaald. Worpen van de {sniper} negeren het harnas van het doelwit.

Het harnas vangt geen schade op die niet van een treffer komt: gassen, brand, gif, honger en dergelijke. Bij drie uitzonderingen telt de harnaswaarde toch mee:

- De klemval: de sterkte van het bloeden wordt verlaagd met een getal van nul tot de helft van de harnaswaarde.
- De ontploffing van een {bomb}: de schade wordt verlaagd met een getal van nul tot, maar niet tot en met, de harnaswaarde.
- De ontploffing van een stervend {skeleton}: de schade wordt verlaagd met een getal van nul tot de helft van de harnaswaarde.

## Je schade {#damage}

- Met blote handen: altijd {unarmed.weak} zolang je kracht hoogstens {unarmed.threshold} is; bij {unarmed.strength} kracht is het {unarmed.strong}.
- Met een wapen: tussen de minimale en de maximale schade van het wapen, waarbij middelste waarden vaker voorkomen dan de uitersten. Zie de [wapenpagina](page:weapons).
- Als je meer kracht hebt dan het wapen vereist, komt er een getal van nul tot je overtollige kracht bij. De {huntress} krijgt dit alleen bij het gooien, andere klassen alleen van dichtbij.
- Onder invloed van {fury} is de bepaalde schade {fury.factor} (naar beneden afgerond), en pas daarna gaat het harnas eraf. Voorbeeld: {ex.rolled} schade tegen {ex.blocked} opgevangen doet normaal {ex.plain} schade en bij woede {ex.furious}. Een {berserkerName} raakt in woede als hij door welke oorzaak ook gezondheid verliest en daarna {fury.health} van zijn maximale gezondheid of minder overhoudt; de woede eindigt als zijn gezondheid weer daarboven is.
- Een {battlemageName} die met een toverstaf slaat, telt de huidige ladingen van de toverstaf erbij op. Als de treffer schade doet en de toverstaf niet vol is, wordt eerst één lading hersteld; een volle toverstaf verliest in plaats daarvan extra duurzaamheid. Voorbeeld: een volle {missileWand} met {mage.charges} ladingen telt {mage.extra} op.
- Een {gladiator} die herhaaldelijk met een slagwapen raakt, doet extra schade: zie de combotabel hieronder.

### Combotabel {#combo}

Een {gladiator} die herhaaldelijk met een slagwapen raakt, krijgt extra schade vanaf treffer {combo.from}. Als de tijd tot de volgende treffer langer is dan het aantal beurten in de tabel, begint de telling opnieuw.

| Treffer | Extra | Max. beurten tot de volgende |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Elke treffer daarna geeft {combo.step} meer en laat {combo.shrink} beurt minder toe. Voorbeeld: {ex.combo.damage} schade bij treffer {combo.last} geeft {ex.combo.extra} extra. Met één treffer per beurt eindigt de combo bij treffer {combo.last}; met wapens die meer dan {combo.window1} beurt per treffer nodig hebben, kun je geen combo maken.

## Te weinig kracht {#low-strength}

Tel hoeveel punten de vereiste kracht van een voorwerp boven je kracht ligt; elk punt werkt door vermenigvuldiging. Wapen en harnas worden apart geteld.

| Punten te weinig | Wapen: overgebleven nauwkeurigheid | Wapen: aanvalstijd |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Punten te weinig | Harnas: overgebleven ontwijking | Harnas: looptijd |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Voorbeeld: een held van niveau één die twee punten te weinig heeft, heeft nauwkeurigheid {ex.shortAccuracy}. Te weinig kracht verlaagt de schade van het wapen en de harnaswaarde niet.

## Aanvalssnelheid {#attack-speed}

Een aanval duurt de eigen tijd van het wapen (één beurt met blote handen, zie de [wapenpagina](page:weapons)), vermenigvuldigd met:

- De straf voor te weinig kracht hierboven.
- Een wapen dat op snelheid is uitgebalanceerd: {imbue.speed}.
- Bij een {berserkerName} met minstens {berserker.from} wezens in de acht vakjes om zich heen haalt elk van hen {berserker.share} van de tijd van een aanval van dichtbij af, vriend of vijand. Met twee is de tijd {berserker.two}, met alle acht vakjes bezet {berserker.eight}.
- Elk niveau van de {ringHaste} maakt alles wat je doet {ring.haste} zo snel.
- Zolang je het effect {slowName} hebt, wordt de tijd vermenigvuldigd met (1 + resterende beurten ÷ {slow.divisor}): {slow.factor} met nog {slow.turns} beurten, {slow.halfFactor} met nog {slow.half}.
- Een geworpen treffer van een {sniper} of een {battlemageName} brengt het doelwit in het vizier; de volgende worp op dat doelwit duurt {sniperMark} de tijd. Het doelwit blijft maar {markLasts} de gebruikelijke aanvalstijd van het wapen in het vizier, dus gooi meteen weer.

Voorbeeld: een {spear} heeft {ex.spear.fit} beurten per treffer nodig met genoeg kracht en {ex.spear.short} met één punt te weinig.

Het effect {crippleName} raakt alleen het lopen (tijd {cripple}), niet het aanvallen. Een {freerunnerName} die niet uitgehongerd is en sterk genoeg is voor het gedragen harnas, rent met snelheid {freerunner.speed}.
