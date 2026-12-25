<!-- en: 845a82434625 -->
## Esperienza e livelli dell'eroe {#hero-levels}

Per passare dal livello L al successivo servono {xp.base} + {xp.step} × L punti di esperienza: {xp.first} all'inizio. L'esperienza in eccesso viene conservata. Una {experiencePotion} dà esattamente quanto manca al livello successivo. Tornare in vita con un {ankh} fa perdere l'esperienza raccolta verso il livello successivo. La tabella elenca solo alcuni livelli; per gli altri vale la formula.

{table.xp}

Ogni livello dà +{gain.health} di salute massima (e ne fa recuperare altrettanta), +{gain.attack} di precisione e +{gain.defense} di evasione. Un eroe parte con precisione {start.attack} ed evasione {start.defense}. I livelli non danno forza.

La salute iniziale dipende dalla classe: vedi [Eroi](page:heroes#compare).

## Notare le cose nascoste {#noticing}

Mentre cammina, l'eroe può notare una porta nascosta o una trappola nelle vicinanze. La probabilità per ogni casella nascosta aumenta fino al livello {awareness.last} e poi resta invariata. Cercando di proposito si trova sempre ciò che è nascosto accanto a te.

Caricando una partita salvata, questa probabilità viene calcolata come se l'eroe fosse al livello {awareness.first}. Si corregge solo se in seguito l'eroe sale di livello arrivando al massimo al livello {awareness.last}, quindi dal livello {awareness.last} in poi resta al valore iniziale.

{table.awareness}

## Esperienza dai mostri {#monster-experience}

Un mostro dà esperienza solo finché il livello dell'eroe non supera il suo limite. La ricevi sia che il mostro l'abbia ucciso tu sia qualcos'altro. Il bottino casuale continua finché l'eroe non supera quel limite di più di {loot.margin} livelli, e oltre si interrompe; il livello confrontato è quello dopo aver ricevuto l'esperienza di questo mostro.

{table.mobs}

Il {mimic} diventa più forte quanto più profondo è il piano e dà più esperienza:

{table.mimic}

Senza esperienza: {none}.

## Sottoclassi {#subclasses}

Leggere il {tomeItem} dà una sottoclasse; lo lascia {tengu} al piano {tome.depth}. Come ottenere il libro e che cosa fa ciascuna delle otto sottoclassi: vedi [Eroi](page:heroes#subclasses).

## Migliorare gli oggetti {#upgrading}

La {upgradeScroll} funziona su armi, armature, bacchette e anelli. Non si possono migliorare questi oggetti: {notUpgradable}, e le armi da lancio diverse dal boomerang. Un miglioramento inoltre rimuove la maledizione, ripristina la Durabilità e rivela che l'oggetto non è maledetto. Non rivela il livello di un oggetto non identificato. Su un oggetto rotto la pergamena si limita a ripararlo e a rimuovere la maledizione, senza aggiungere un livello.

{table.upgrade}

Altri modi per aggiungere un livello:

- Dopo la missione, il {blacksmith} riforgia una volta sola: dagli due oggetti dello stesso tipo, entrambi identificati, nessuno maledetto né sotto il livello zero. Quello di livello più alto viene migliorato e l'altro viene distrutto.
- Una {shortSword} migliorata può essere riforgiata e sacrificata: si consuma e un'altra arma da mischia (non il {boomerang}) viene migliorata. Richiede {reforge.turns} turni.
- Una bacchetta si può unire quando ne porti più di una dello stesso tipo. Non servono missioni né identificazione. La bacchetta da cui avvii l'unione sparisce; quella che scegli resta, un livello sopra la più alta delle due. Richiede {merge.turns} turni. Il livello del risultato viene mostrato solo se erano noti entrambi i livelli.
- Una {magicMissile} migliorata si può disincantare: sparisce e un'altra bacchetta a tua scelta viene migliorata. Richiede {disenchant.turns} turni.

## Perdere un incantamento {#enchantment-loss}

Migliorare un'arma incantata o un'armatura con glifo può rimuovere l'incantamento o il glifo. Con livello L prima del miglioramento, la probabilità è (L − {loss.one}) / L. Non succede mai al livello {loss.one} o inferiore. I livelli oltre la tabella seguono la stessa regola. Riforgiare con una {shortSword} conserva sempre l'incantamento; la riforgiatura del {blacksmith} può farlo perdere come qualsiasi altro miglioramento. La {enchantScroll} funziona solo su armi da mischia, sul {boomerang} e sulle armature: dà un nuovo incantamento o glifo senza cambiare il livello.

{table.loss}

## Durabilità {#durability}

Solo gli oggetti migliorati si usurano. Un'arma perde un utilizzo per colpo a segno, un'armatura per colpo ricevuto e un anello per ogni turno al dito; anche quando usi una bacchetta, questa ne perde uno. Quando conosci il livello di un oggetto, vieni avvisato quando sta per rompersi e quando si rompe; un oggetto di livello ignoto non dà nessun avviso. Finché non viene riparata, un'arma, un'armatura o una bacchetta rotta ha l'effetto di una senza miglioramenti, ma la forza richiesta e le cariche massime della bacchetta restano quelle del livello migliorato; un anello rotto funziona come un anello di livello uno. La {upgradeScroll} li ripara tutti. La {enchantScroll} ripara le armi da mischia, il {boomerang} e le armature. La {weightstone} ripara un'arma da mischia o il {boomerang}, e devi scegliere un bilanciamento diverso da quello attuale. Ogni livello in più si rompe prima dello stesso numero di utilizzi, fino a un minimo raggiunto al livello +{durability.floor}. Utilizzi prima che si rompa:

{table.durability}

## Maledizioni: come togliere l'equipaggiamento maledetto {#curses}

Un'arma, un'armatura o un anello maledetti non si possono più togliere una volta equipaggiati. Modi per rimuovere la maledizione:

- Leggi una {removeCurse}. Agisce su tutto ciò che indossi e sugli oggetti nello zaino, ma non sugli oggetti dentro altre borse.
- Migliora l'oggetto. Ogni miglioramento ne rimuove la maledizione: la {upgradeScroll}, una riforgiatura con la {shortSword}, un'unione o il disincantamento di una {magicMissile}.
- Usa una {enchantScroll} su un'arma da mischia, sul {boomerang} o su un'armatura.
- Bevi dal {wellOfHealth}, o torna in vita con un {ankh}: entrambi liberano tutto ciò che indossi.
