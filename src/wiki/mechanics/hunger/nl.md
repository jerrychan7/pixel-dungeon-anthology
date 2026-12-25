<!-- en: 861ac6730dc1 -->
## Hoe de honger groeit {#growth}

Elke held heeft een hongerwaarde. Die begint op nul, stijgt elke {interval} beurten met {gain} en daalt als de held eet.

| Fase | Waarde | Op beurt | {rogue} |
|---|---|---|---|
| Hongerig | {hungry} | {hungryAfter} | {rogue.hungry} |
| Uitgehongerd | {starving} | {starvingAfter} | {rogue.starving} |

Bij de {rogue} stijgt de waarde maar elke {rogue.interval} beurten. De tabel toont de beurt waarop een nieuwe held elke fase bereikt. De eerste stijging is op beurt nul; nadat je tot nul hebt gegeten, duurt de volgende stijging hoogstens één interval langer. Zolang je het effect {shadows} hebt (je staat in het licht van de {garden} en er is geen vijand in zicht), is het interval {shadows.interval} beurten in plaats van {interval} ({rogue}: {shadows.rogue}).

## Wat elke fase doet {#stages}

**Hongerig**: een bericht en een pictogram, verder niets.

**Uitgehongerd**:

- Elke {interval} beurten ({rogue}: {rogue.interval}) is er {starve.chance} kans om {starve.damage} gezondheid te verliezen, wat ook onderbreekt wat je doet. Je kunt van de honger sterven. De enige uitzondering: als je het effect {paralysis} hebt en nog maar één gezondheid hebt, doet de honger geen schade. Gemiddeld is dat één gezondheid per ongeveer {starve.average} beurten (langzamer bij de {rogue}).
- Je natuurlijke genezing stopt, en rusten tot je gezondheid vol is stopt ook.
- De bonussen op ontwijking en snelheid van de {freerunner} vervallen.

## Natuurlijke genezing {#regeneration}

Zolang je niet uitgehongerd bent en je gezondheid niet vol is, krijg je elke {regen.interval} beurten één gezondheid terug. De {ringMending} verkort het interval; een ring met een negatief niveau verlengt het:

| Niveau van de ring | Beurten per punt gezondheid |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Wat hoeveel voedt {#food}

Eten duurt {eat.turns} beurten. De tabel toont hoeveel de hongerwaarde daalt. Die kan niet onder nul komen; de rest gaat verloren. Voorbeeld: als je bij {meal.before} een {ration.name} eet, blijft er {meal.after} over.

| Eten | Honger minder |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} kans op iets slechts (het effect {burning}, {roots}, {poison} of {slowName}). Koken of bevriezen haalt dat weg.
- {carpaccio.name}: {carpaccio.side} kans op iets goeds (het effect {invisibility} of {barkskin}, een geneesmiddel of genezing).
- De {warrior} krijgt bij elke maaltijd tot {warrior.heal} gezondheid terug. De {mage} laadt door te eten zijn toverstaven op.

## Andere dingen die de honger veranderen {#other-changes}

- Drinken uit een put van gezondheid: de honger daalt tot nul.
- Terugkeren met {ankh}: de honger begint weer op nul, waaraan je ook bent gestorven.
- Een {warlock} die ervaring krijgt (door een monster te doden of door een toverdrank van ervaring): de honger daalt met {warlock.energy} en gezondheid wordt hersteld (tot {warlock.heal} op verdieping {warlock.depth}, meer op diepere verdiepingen).
- Een trap op of af gaan: de honger stijgt met {stairs}.
- Donker gouderts hakken met een {pickaxe}: de honger stijgt met {pickaxeCost}.
- Het {metabolism} dat je met zijn symbool geneest: de honger stijgt met {metabolismCost}.

De laatste drie voegen niets toe als je al uitgehongerd bent, en het symbool geneest dan niet.

## {ringSatiety} {#ring-of-satiety}

Elke stijging is {gain} min het niveau van de ring, en twee ringen tellen op. Voorbeeld: met een +{satiety.example} ring is elke stijging {satiety.exampleGain}. Een ring met een negatief niveau maakt je sneller hongerig. Hogere niveaus volgen dezelfde regel. De tabel geldt voor andere helden dan de {rogue}.

| Niveau van de ring | Stijging per keer | Hongerig op beurt | Uitgehongerd op beurt |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Waar eten vandaan komt {#food-sources}

- Elke held begint met één {ration.name}.
- Elke verdieping krijgt bij het aanmaken één stuk eten ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), behalve deze verdiepingen: {floors.none}.
- In voorraadkamers en kuilen kan meer eten liggen.
- De winkels op de verdiepingen {shops.all} verkopen {overpriced.name}, {shops.rations} per winkel; al hun koopwaar staat op de [verdiepingenpagina](page:floors). {shopFloor21}
- Sommige monsters laten eten vallen: zie de [monsterpagina](page:monsters).
- Met de uitdaging “{noFood}” verandert eten dat op de grond zou liggen in goud.
