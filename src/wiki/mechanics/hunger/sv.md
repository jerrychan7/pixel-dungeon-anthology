<!-- en: 861ac6730dc1 -->

## Hur hungern växer {#growth}

Varje hjälte har ett hungervärde. Det börjar på noll, ökar med {gain} var {interval}:e tur och sjunker när hjälten äter.

| Stadium | Värde | På tur | {rogue} |
|---|---|---|---|
| Hungrig | {hungry} | {hungryAfter} | {rogue.hungry} |
| Svälter | {starving} | {starvingAfter} | {rogue.starving} |

För en {rogue} ökar värdet bara var {rogue.interval}:e tur. Tabellen visar på vilken tur en ny hjälte når varje stadium. Den första ökningen sker på tur noll. Om du har ätit ner värdet till noll och räkningen börjar om tar det högst ett intervall längre. Medan du har effekten {shadows} (du står i ljuset från {garden} utan någon fiende i synfältet) är intervallet {shadows.interval} turer i stället för {interval} ({rogue}: {shadows.rogue}).

## Vad varje stadium gör {#stages}

**Hungrig**: ett meddelande och en ikon, inget annat.

**Svälter**:

- Var {interval}:e tur ({rogue}: {rogue.interval}) är chansen {starve.chance} att du förlorar {starve.damage} hälsa, vilket också avbryter det du gör. Du kan svälta ihjäl. Det enda undantaget: du tar ingen skada av hungern medan du har effekten {paralysis} och bara har en hälsa kvar. I genomsnitt blir det en hälsa på ungefär {starve.average} turer (långsammare för en {rogue}).
- Den naturliga läkningen av hälsan upphör, och vila tills du är helt läkt upphör.
- Bonusen på undvikande och hastighet för en {freerunner} försvinner.

## Naturlig läkning {#regeneration}

Medan du inte svälter och inte har full hälsa får du tillbaka en hälsa var {regen.interval}:e tur. {ringMending} förkortar intervallet, och en ring med negativ nivå förlänger det:

| Ringens nivå | Turer per hälsopoäng |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Hur mycket olika saker mättar {#food}

Att äta tar {eat.turns} turer. Tabellen visar hur mycket hungervärdet sjunker. Det kan inte gå under noll, och resten går till spillo. Om du till exempel äter {ration.name} vid {meal.before} blir värdet {meal.after}.

| Mat | Minskad hunger |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} chans till något dåligt (effekten {burning}, {roots}, {poison} eller {slowName}). Om köttet tillagas eller fryses försvinner den risken.
- {carpaccio.name}: {carpaccio.side} chans till något bra (effekten {invisibility} eller {barkskin}, ett botemedel eller läkning).
- En {warrior} får tillbaka upp till {warrior.heal} hälsa vid varje måltid. En {mage} laddar sina trollstavar genom att äta.

## Annat som ändrar hungern {#other-changes}

- Att dricka ur en hälsobrunn: hungern sjunker till noll.
- Att komma tillbaka med {ankh}: hungern börjar om från noll, vad som än dödade dig.
- När en {warlock} får erfarenhet (av att döda eller av en erfarenhetsdryck): hungern sjunker med {warlock.energy} och hälsa återställs (upp till {warlock.heal} på våning {warlock.depth}, mer på djupare våningar).
- Att gå i en trappa upp eller ner: hungern ökar med {stairs}.
- Att bryta mörk guldmalm med {pickaxe}: hungern ökar med {pickaxeCost}.
- När {metabolism} läker dig genom sin glyf: hungern ökar med {metabolismCost}.

De tre sista lägger inte till något när du redan svälter, och glyfen läker inte då.

## {ringSatiety} {#ring-of-satiety}

Varje ökning är {gain} minus ringens nivå, och två ringar läggs ihop. Till exempel gör en ring på +{satiety.example} att varje ökning blir {satiety.exampleGain}. En ring med negativ nivå gör dig hungrig snabbare. Högre nivåer följer samma regel. Tabellen gäller andra hjältar än en {rogue}.

| Ringens nivå | Ökning varje gång | Hungrig på tur | Svälter på tur |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Var maten kommer ifrån {#food-sources}

- Varje hjälte börjar med en {ration.name}.
- Varje våning får en matbit när den skapas ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), utom dessa våningar: {floors.none}.
- Förråd och gropar kan innehålla mer mat.
- Butikerna på våningarna {shops.all} säljer {overpriced.name} ({shops.rations} st i varje). Alla deras varor finns på [våningssidan](page:floors). {shopFloor21}
- Vissa monster släpper mat: se [monstersidan](page:monsters).
- Med utmaningen ”{noFood}” blir mat som skulle ha legat på marken till guld.
