<!-- en: 861ac6730dc1 -->

## Hogyan nő az éhség {#growth}

Minden hősnek van egy éhségértéke. Nulláról indul, {interval} körönként {gain} ponttal nő, és evéskor csökken.

| Szakasz | Érték | Ebben a körben | {rogue} |
|---|---|---|---|
| Éhség | {hungry} | {hungryAfter} | {rogue.hungry} |
| Éhezés | {starving} | {starvingAfter} | {rogue.starving} |

A {rogue} éhsége csak {rogue.interval} körönként nő. A táblázat azt mutatja, melyik körben éri el egy új hős az egyes szakaszokat. Az első növekedés a nulladik körben történik; ha nullára eszed magad, az újraszámolás legfeljebb egy időközzel tovább tart. Amíg ez a hatás van rajtad: {shadows} (a {garden} fényében állsz, és nincs ellenség a látótérben), az időköz {interval} helyett {shadows.interval} kör ({rogue}: {shadows.rogue}).

## Mit okoznak az egyes szakaszok {#stages}

**Éhség**: egy üzenet és egy ikon, más nem történik.

**Éhezés**:

- {interval} körönként ({rogue}: {rogue.interval}) {starve.chance} eséllyel veszítesz {starve.damage} életerőt, és ez megszakítja, amit éppen csinálsz. Éhen is halhatsz. Egyetlen kivétel van: nem sebez, amíg ez a hatás van rajtad: {paralysis}, és már csak egy életerőd van. Átlagosan körülbelül {starve.average} körönként egy életerő vész el (a {rogue} esetében lassabban).
- Az életerő nem regenerálódik többé, és a teljes gyógyulásig tartó pihenés leáll.
- A {freerunner} kitérési és sebességbónusza elvész.

## Regeneráció {#regeneration}

Amíg nem éhezel, és az életerőd nincs tele, {regen.interval} körönként visszanyersz egy életerőt. A {ringMending} lerövidíti az időközt; a negatív szintű meghosszabbítja:

| Gyűrű szintje | Kör egy életerőpontra |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Melyik étel mennyit ér {#food}

Az evés {eat.turns} körbe telik. A táblázat azt mutatja, mennyivel csökken az éhségérték. Nulla alá nem mehet; a többlet kárba vész. Például ha {meal.before} értéknél megeszel egy adagot ebből: {ration.name}, {meal.after} marad.

| Étel | Éhségcsökkenés |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} eséllyel valami rossz történik ({burning}, {roots}, {poison} vagy {slowName}). Ha megsütöd vagy lefagyasztod, ez a veszély megszűnik.
- {carpaccio.name}: {carpaccio.side} eséllyel valami jó történik ({invisibility}, {barkskin}, egy baj megszűnése vagy gyógyulás).
- A {warrior} minden étkezéssel legfeljebb {warrior.heal} életerőt nyer vissza. A {mage} evéssel tölti a pálcáit.

## Mi változtatja még az éhséget {#other-changes}

- Ivás a Gyógykútból: az éhség nullára csökken.
- Ha az {ankh} feltámaszt: az éhség újra nulláról indul, bármi ölt is meg.
- Amikor a {warlock} tapasztalatot szerez (öléssel vagy tapasztalatitallal): az éhség {warlock.energy} ponttal csökken, és életerő tér vissza (a kazamata {warlock.depth}. emeletén legfeljebb {warlock.heal}, mélyebb emeleteken több).
- Lépcsőzés fel vagy le: az éhség {stairs} ponttal nő.
- Sötétarany bányászata ezzel: {pickaxe}: {pickaxeCost} ponttal nő.
- Ha a {metabolism} a varázsjelével gyógyít: {metabolismCost} ponttal nő.

Az utolsó három semmit sem ad hozzá, ha már éhezel, és a varázsjel ilyenkor nem is gyógyít.

## {ringSatiety} {#ring-of-satiety}

Minden növekedés {gain} mínusz a gyűrű szintje, és két gyűrű hatása összeadódik. Például egy +{satiety.example} szintű gyűrűvel minden növekedés {satiety.exampleGain}. A negatív szintű gyűrűtől gyorsabban éhezel meg. A magasabb szintek ugyanezt a szabályt követik. A táblázat a {rogue} kivételével a többi hősre érvényes.

| Gyűrű szintje | Növekedés alkalmanként | Éhség ebben a körben | Éhezés ebben a körben |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Honnan származik az étel {#food-sources}

- Minden hős egy adaggal kezd ebből: {ration.name}.
- Minden emelet kap egy ételt, amikor létrejön ({floor.ration} eséllyel {ration.name}, {floor.pasty} eséllyel {pasty.name}), kivéve ezeket az emeleteket: {floors.none}.
- A raktárakban és a vermekben lehet további étel.
- Ezeken az emeleteken a boltok árulják ezt: {overpriced.name}, egyenként {shops.rations} darabot: {shops.all}; minden árujuk az [emeletek oldalán](page:floors) látható. {shopFloor21}
- Néhány szörny ételt hagy hátra: lásd a [szörnyek oldalát](page:monsters).
- A „{noFood}” kihívásnál a földre kerülő étel helyett arany van.
