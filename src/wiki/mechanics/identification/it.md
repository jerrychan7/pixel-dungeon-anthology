<!-- en: fc420acaa43c -->
## Che cosa è ignoto all'inizio {#unknown}

In questa pagina, identificare una pozione o una pergamena significa scoprire di che tipo è. Una bacchetta, un anello, un'arma o un'armatura contano come identificati solo quando se ne conoscono anche il livello e la maledizione.

Ogni nuova partita rimescola gli aspetti: colori delle pozioni, rune delle pergamene, legni delle bacchette e gemme degli anelli. Finché non identifichi un tipo, ne vedi solo l'aspetto. Quando scopri il tipo di un oggetto, riconosci quel tipo ovunque.

- Pozioni e pergamene: di che tipo sono.
- Bacchette e anelli: di che tipo sono, più il livello, la maledizione e (per le bacchette) le cariche di quel singolo oggetto.
- Armi e armature: il livello e la maledizione di quel singolo oggetto. L'incantamento o il glifo compare nel nome fin dall'inizio.
- Sempre noti: le armi da lancio, compreso il {boomerang}, il cibo, i semi e le chiavi. La {magicMissile} viene sempre riconosciuta come quel tipo di bacchetta.

{table.start}

L'ultimo tipo ignoto si identifica da solo: dopo {potions.after} delle {potions.kinds} pozioni, {scrolls.after} delle {scrolls.kinds} pergamene, {wands.after} delle {wands.kinds} bacchette o {rings.after} dei {rings.kinds} anelli.

## Pozioni {#potions}

Bere una pozione qualsiasi la identifica. Lanciarla ne identifica solo alcune:

{table.throwing}

## Pergamene {#scrolls}

Leggere una pergamena la identifica, tranne la {mirrorImage} quando non c'è spazio per nessuna immagine. Una pergamena che chiede di scegliere un oggetto viene identificata appena la leggi. Se è stata questa lettura a identificarla e non scegli nulla, ti viene chiesta conferma: o la pergamena si consuma, oppure torni indietro a scegliere. Se ne conoscevi già il tipo, annullando la pergamena torna nello zaino.

## Bacchette {#wands}

- La prima volta che usi la bacchetta ne scopri il tipo.
- Usando una bacchetta senza cariche ne scopri anche il livello.
- Quando usi la bacchetta consumando una carica per un totale di {wand.uses} volte, di essa si sa tutto.

## Anelli {#rings}

- Indossando un anello si scopre se è maledetto.
- Un ladro ne conosce subito il tipo.
- Dopo {ring.turns} turni di utilizzo al dito, dell'anello si sa tutto.

## Armi e armature {#weapons-armor}

- Equipaggiandole si scopre se sono maledette.
- Un'arma rivela il suo livello dopo {weapon.hits} colpi a segno.
- Un'armatura rivela il suo livello dopo {armor.hits} colpi fisici che hai ricevuto.

Il conteggio appartiene all'oggetto e viene conservato quando lo togli.

## Altri modi {#other-ways}

- La {identifyScroll} fa sapere tutto di un oggetto.
- Il {wellOfAwareness} funziona una volta sola. Bevendone si identifica tutto ciò che indossi, e di ciò che porti con te si scoprono solo le maledizioni. Gettandovi un oggetto, invece, si identifica quell'oggetto.
- La {upgradeScroll} rivela che l'oggetto non è maledetto, ma non il suo livello. Su un oggetto rotto si limita a ripararlo e a rimuovere la maledizione.
- Già identificati: le armi e le armature vendute nei negozi, le ricompense delle missioni del {ghost}, del {wandmaker} e del {imp}, e l'arma lasciata da una {statue}.

## Livelli degli oggetti trovati {#found-levels}

Un oggetto generato a caso può essere sopra o sotto il livello normale. Per armi, armature e anelli, un livello sotto lo zero ottenuto con questa estrazione porta con sé una maledizione. Le bacchette non sono mai sotto lo zero. Le armi e le armature nella stanza del {ratKing} possono essere sotto lo zero senza maledizione. Le armi e le armature lasciate a caso vengono create a coppie e si tiene quella con il requisito di forza più adatto; la tabella indica le probabilità per un singolo oggetto. L'{haggler} e l'{thorns} non vengono mai generati a caso: li lasciano il {thief}, il {bandit} e {dm300}, e anche i resti di un eroe precedente possono contenerne uno che quell'eroe indossava, che è maledetto. Sono sempre a +{ring.fixed} e del tutto identificati quando li raccogli.

{table.found}

## Oggetti maledetti: come toglierli {#cursed}

Un'arma, un'armatura o un anello maledetti non si possono togliere. Per liberartene:

- Leggi una {removeCurse}. Agisce su tutto ciò che indossi e sugli oggetti nello zaino, ma non sugli oggetti dentro altre borse.
- Migliora l'oggetto: con la {upgradeScroll}, scegliendo l'arma in una riforgiatura con la {shortSword}, con la bacchetta che resta dopo un'unione, o con la bacchetta scelta quando disincanti una {magicMissile}.
- Usa una {enchantScroll} su un'arma da mischia, sul {boomerang} o su un'armatura.
- Bevi dal {wellOfHealth}, o torna in vita con un {ankh}: entrambi liberano ciò che indossi.

Sugli oggetti maledetti:

- Scopri una maledizione quando indossi l'oggetto, o prima grazie all'identificazione.
- Una volta che sai che è maledetto, si vende a metà prezzo. Non si può vendere mentre è equipaggiato. Il {blacksmith} lo rifiuta.
- Un pezzo di equipaggiamento rimasto nei resti di un eroe precedente è maledetto, tranne le armi da lancio tenute in mano; anche il {boomerang}, però, è maledetto. Il suo livello è ignoto ed è al massimo (piano − {bones.plus}) × {bones.times} ÷ {bones.per}, arrotondato per difetto, più {bones.plus}. Aprire resti che contengono un oggetto maledetto evoca uno {wraith} su quella casella; se la casella è occupata (per esempio ci sei sopra tu), perdi invece metà della salute attuale, arrotondata per difetto.
- Il {imp} dà un anello che è migliorato e maledetto allo stesso tempo.

## Livello negativo {#negative-level}

Maledizione e livello negativo sono due cose distinte: un oggetto può avere l'una senza l'altro. Ogni livello sotto lo zero annulla un miglioramento.

- Arma di grado {weapon.tier}: danno minimo −{weapon.min}, massimo −{weapon.max}, requisito di forza +{weapon.str}.
- Armatura di grado {armor.tier}: massimo di danni assorbiti −{armor.block}, mai meno di zero, requisito di forza +{armor.str}.
- Anello: l'effetto è invertito. Un {accuracyRing} due livelli sotto lo zero ti lascia una parte della tua precisione pari a {ring.accuracy}.
- Solo gli oggetti migliorati si usurano, quindi questi non si rompono mai.
