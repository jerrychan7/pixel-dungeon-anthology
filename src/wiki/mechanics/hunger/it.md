<!-- en: 861ac6730dc1 -->
## Come cresce la fame {#growth}

Ogni eroe ha un valore di fame. Parte da zero, sale di {gain} ogni {interval} turni e scende quando l'eroe mangia.

| Stadio | Valore | Al turno | {rogue} |
|---|---|---|---|
| Affamato | {hungry} | {hungryAfter} | {rogue.hungry} |
| Morendo di fame | {starving} | {starvingAfter} | {rogue.starving} |

Per il {rogue} sale solo ogni {rogue.interval} turni. La tabella mostra il turno in cui un eroe appena creato raggiunge ogni stadio. Il primo aumento avviene al turno zero; se si ricomincia a contare dopo aver mangiato fino a zero, ci vuole al massimo un intervallo in più. Mentre hai lo stato {shadows} (quando stai nella luce del {garden} senza nemici in vista) l'intervallo è di {shadows.interval} turni invece di {interval} ({rogue}: {shadows.rogue}).

## Che cosa fa ogni stadio {#stages}

**Affamato**: un messaggio e un'icona, nient'altro.

**Morendo di fame**:

- Ogni {interval} turni ({rogue}: {rogue.interval}) puoi perdere {starve.damage} punto di salute (probabilità: {starve.chance}), e questo interrompe anche ciò che stai facendo. Si può morire di fame. L'unica eccezione: non fa danno mentre hai lo stato {paralysis} e ti resta un solo punto di salute. In media si perde un punto di salute ogni {starve.average} turni circa (più lentamente per il {rogue}).
- La salute non si rigenera più, e il riposo fino a guarigione si interrompe.
- I bonus di evasione e velocità del {freerunner} vanno persi.

## Rigenerazione {#regeneration}

Se non stai morendo di fame e la salute non è piena, recuperi un punto di salute ogni {regen.interval} turni. L'{ringMending} accorcia l'intervallo; uno di livello negativo lo allunga:

| Livello dell'anello | Turni per punto di salute |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Quanto sfama ogni cibo {#food}

Mangiare richiede {eat.turns} turni. La tabella mostra di quanto scende il valore di fame. Non può andare sotto zero; il resto va sprecato. Per esempio, se mangi una {ration.name} quando il valore è {meal.before}, resta {meal.after}.

| Cibo | Fame ridotta |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: può succedere qualcosa di brutto, cioè uno di questi stati: {burning}, {roots}, {poison} o {slowName} (probabilità: {mystery.side}). Cuocerla o congelarla elimina il rischio.
- {carpaccio.name}: può succedere qualcosa di buono, come lo stato {invisibility} o {barkskin}, la cura degli stati negativi o il recupero di salute (probabilità: {carpaccio.side}).
- Il {warrior} recupera fino a {warrior.heal} punti di salute a ogni pasto. Il {mage} ricarica le bacchette mangiando.

## Altre cose che cambiano la fame {#other-changes}

- Bere da un pozzo della salute: la fame scende a zero.
- Tornare in vita con un {ankh}: la fame riparte da zero, qualunque sia la causa della morte.
- Uno {warlock} che ottiene esperienza (uccidendo o con una pozione dell'esperienza): la fame scende di {warlock.energy} e la salute viene recuperata (fino a {warlock.heal} punti al piano {warlock.depth}, di più ai piani più profondi).
- Salire o scendere le scale: la fame sale di {stairs}.
- Estrarre oro oscuro con un {pickaxe}: sale di {pickaxeCost}.
- L'{metabolism} che ti cura grazie al suo glifo: sale di {metabolismCost}.

Le ultime tre non aggiungono nulla quando stai già morendo di fame, e in quel caso il glifo non cura.

## {ringSatiety} {#ring-of-satiety}

Ogni aumento è pari a {gain} meno il livello dell'anello, e due anelli si sommano. Per esempio con un anello a +{satiety.example} ogni aumento è di {satiety.exampleGain}. Un anello di livello negativo fa venire fame più in fretta. I livelli più alti seguono la stessa regola. La tabella vale per gli eroi diversi dal {rogue}.

| Livello dell'anello | Aumento ogni volta | Affamato al turno | Morendo di fame al turno |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Da dove viene il cibo {#food-sources}

- Ogni eroe parte con una {ration.name}.
- Ogni piano riceve un cibo quando viene generato ({ration.name} con probabilità {floor.ration}, {pasty.name} con probabilità {floor.pasty}), tranne questi piani: {floors.none}.
- I magazzini e le stanze a fossa possono contenere altro cibo.
- I negozi ai piani {shops.all} vendono la {overpriced.name}, {shops.rations} per negozio; tutte le loro merci sono nella [pagina dei piani](page:floors). {shopFloor21}
- Alcuni mostri lasciano del cibo: vedi la [pagina dei mostri](page:monsters).
- Con la sfida “{noFood}”, il cibo che starebbe a terra diventa oro.
