<!-- en: f7bc77697729 -->
## Sorpresa e porte {#surprise}

{rules}

- Un mostro che non ti ha notato non schiva: il tuo attacco va sempre a segno ([sorpresa](page:mechanics/combat#surprise)). Anche i mostri che dormono.
- Una porta chiusa blocca la vista.

{advice}

- Quando un mostro ti segue, aspettalo proprio accanto alla porta chiusa: mentre la attraversa non ti ha ancora visto, quindi il tuo colpo [non può mancare](page:mechanics/combat#surprise). Quelli veloci ({actors.mobs.Crab}, {actors.mobs.Bat}) possono vederti prima.
- Lancia qualcosa da lontano contro un mostro che dorme: [un mostro che non ti ha notato non schiva](page:mechanics/combat#surprise). A meno che tu non indossi un {items.rings.RingOfShadows}, non stia levitando o non abbia l'invisibilità, avvicinandoti a piedi lo svegli di sicuro; svegliarsi gli costa un turno, quindi colpisci comunque per primo, ma può schivare.

## Cercare {#searching}

{rules}

- Le porte nascoste e le trappole nascoste sono invisibili finché non le trovi. Cercando trovi sempre quelle accanto a te; passandoci vicino è questione di fortuna ([notare le cose nascoste](page:mechanics/levelling#noticing)).

{advice}

- In un vicolo cieco o lungo un muro esteso, cerca: [una porta nascosta accanto a te viene sempre trovata](page:mechanics/levelling#noticing).

## Riposare {#resting}

{rules}

- Recuperi un punto di salute ogni {regen} turni, [ma non mentre stai morendo di fame](page:mechanics/hunger#regeneration).
- Il riposo dura finché la salute non è piena; un nuovo nemico, un danno o il cominciare a morire di fame lo interrompono.
- I mostri uccisi vengono [rimpiazzati a poco a poco](page:floors).

{advice}

- Dopo uno scontro, se non stai morendo di fame, riposa prima di aprire la porta successiva: [la salute torna col tempo](page:mechanics/hunger#regeneration).
- Non riposare più del necessario: il tempo passa, [la fame cresce](page:mechanics/hunger#growth) e il cibo è limitato.
- Una {items.food.Food} dura circa {food.turns} turni, sufficienti per [recuperare](page:mechanics/hunger#regeneration) solo {food.heal} punti di salute: per una grossa perdita, usa le cure.

## Cibo {#food}

{rules}

- Una {items.food.Food} toglie {food.energy} di fame. A {hungry} sei nello stato affamato; a {starving} stai morendo di fame e perdi salute ([stadi](page:mechanics/hunger#stages)).
- I piani dei boss, il piano dell'ultimo negozio e l'ultimo piano in fondo non ricevono cibo; ogni altro piano ne riceve uno ([da dove viene il cibo](page:mechanics/hunger#food-sources)).

{advice}

- Mangia quando hai fame, non prima: [la fame non può scendere sotto zero](page:mechanics/hunger#food), quindi mangiare presto ne spreca una parte.
- Mangia prima di cominciare a morire di fame: in quello stato l'eroe [non si rigenera e perde salute](page:mechanics/hunger#stages).
- Non fare avanti e indietro tra i piani: [ogni passaggio sulle scale aumenta la fame](page:mechanics/hunger#other-changes).

## Provare una pozione sconosciuta {#testing-potions}

{rules}

- La {items.potions.PotionOfToxicGas}, la {items.potions.PotionOfLiquidFlame} e la {items.potions.PotionOfParalyticGas} feriscono o bloccano chi le beve. Una volta che le conosci, il gioco chiede conferma prima di berne una.
- Alcune si identificano lanciandole ([come si identificano le pozioni](page:mechanics/identification#potions)).
- Il gas tossico fa [più danni ai piani più profondi](page:floors).

{advice}

- Leggi le pergamene che vuoi leggere prima di provare le pozioni: la {items.potions.PotionOfLiquidFlame} [può bruciare le pergamene nello zaino](entry:actors.buffs.Burning).
- Bevi senza mostri intorno, stando in acqua o proprio accanto: [l'acqua spegne il fuoco](entry:actors.buffs.Burning).
- Aiuta anche una porta vicina: se è gas tossico, esci; una porta chiusa [trattiene il gas](page:floors). Se non puoi avere entrambe le cose, scegli l'acqua.
- Con la paralisi non puoi muoverti e [schivi peggio](page:mechanics/combat#accuracy-evasion).
- Non provare pozioni o pergamene davanti al {actors.mobs.npcs.Shopkeeper}: [se ne va con la sua merce](entry:actors.mobs.npcs.Shopkeeper).
- Bevi la {items.potions.PotionOfStrength} appena la conosci: [la forza è permanente](entry:items.potions.PotionOfStrength).
- Prova le pozioni presto: [il gas tossico fa più male in profondità](page:floors).
- Lanciare è più sicuro, ma [solo alcuni tipi si identificano così](page:mechanics/identification#potions), e una {items.potions.PotionOfStrength} lanciata è persa.

## Leggere una pergamena sconosciuta {#testing-scrolls}

{rules}

- Leggere una pergamena la identifica. Le pergamene che agiscono su un oggetto ti fanno sceglierne uno che indossi o porti con te ([come si identificano le pergamene](page:mechanics/identification#scrolls)).
- La {items.scrolls.ScrollOfChallenge} attira da te tutti i mostri del piano; la {items.scrolls.ScrollOfTeleportation} ti manda altrove nel piano.
- Non puoi leggere mentre hai lo stato di [cecità](entry:actors.buffs.Blindness).

{advice}

- Quando leggi, porta con te equipaggiamento non identificato o che vuoi migliorare: [una pergamena che chiede un oggetto](page:mechanics/identification#scrolls) è utile solo se ne hai uno.
- Elimina prima i mostri vicini: la {items.scrolls.ScrollOfChallenge} [chiama tutto il piano](entry:items.scrolls.ScrollOfChallenge).

## Equipaggiamento maledetto {#curses}

{rules}

- Le armi, le armature e gli anelli maledetti [non si possono togliere](page:mechanics/identification#cursed). Parte dell'equipaggiamento generato a caso è maledetto ([livelli degli oggetti trovati](page:mechanics/identification#found-levels)).

{advice}

- Se non c'è fretta, non indossare equipaggiamento non identificato: [una maledizione scoperta indossandolo te lo lascia addosso](page:mechanics/identification#cursed).
- Se un oggetto maledetto ti è rimasto addosso, usa prima la {items.scrolls.ScrollOfRemoveCurse}. Anche la {items.scrolls.ScrollOfUpgrade} [ti libera](page:mechanics/identification#cursed), ma sono poche: ne vale la pena solo per l'equipaggiamento che vuoi tenere.

## Chiavi e stanze speciali {#rooms}

{rules}

- La {items.keys.IronKey} di una stanza chiusa a chiave viene generata sullo stesso piano.
- Un piano con una di queste stanze, {rooms.STORAGE}, {rooms.TRAPS} o {rooms.POOL}, riceve anche la pozione corrispondente: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} o {items.potions.PotionOfInvisibility}.

{advice}

- Davanti a una porta chiusa a chiave, cerca la chiave su questo piano: [è qui](entry:items.keys.IronKey).
- Su un piano con una di queste tre stanze, non buttare via né tracannare le pozioni sconosciute trovate lì: [quella che ti serve per la stanza è tra loro](entry:items.potions.PotionOfLiquidFlame).
- Non combattere il {actors.mobs.Piranha} dalla soglia: la prima casella all'interno è acqua e lì può morderti. Lascia cadere qualcosa sulla soglia perché la porta resti aperta, arretra di una casella e lancia: [non può lasciare l'acqua](entry:actors.mobs.Piranha).

## Dove usare le pergamene del miglioramento {#upgrading}

{rules}

- Quante {items.scrolls.ScrollOfUpgrade} offra la prima regione non è fisso ([quante ne compaiono](entry:items.scrolls.ScrollOfUpgrade)).
- Migliorare riduce la forza richiesta da un'arma o un'armatura; più alto è il grado di un'arma, più danno massimo aggiunge ogni livello ([migliorare](page:mechanics/levelling#upgrading)).
- L'equipaggiamento migliorato [si usura](page:mechanics/levelling#durability); un altro miglioramento lo ripara.
- Da +{enchant.lose} in su, migliorare un'arma incantata o un'armatura con glifo [può rimuovere la magia](page:mechanics/levelling#enchantment-loss).

{advice}

- Metti le pergamene sull'equipaggiamento di grado alto che vuoi tenere: [ogni livello gli dà di più](page:mechanics/levelling#upgrading). Il prezzo: [più alto è il livello, più in fretta si usura](page:mechanics/levelling#durability).
- L'equipaggiamento per cui non hai abbastanza forza si può recuperare con i miglioramenti: [ogni livello abbassa il requisito](page:mechanics/levelling#upgrading).
- Se ne tieni una di riserva, usala prima che l'oggetto si rompa: [un miglioramento ripristina la Durabilità](page:mechanics/levelling#durability), ma su un oggetto rotto si limita a ripararlo e [non aggiunge livelli](entry:items.scrolls.ScrollOfUpgrade).
- Altri modi: riforgiare con una {items.weapon.melee.ShortSword} migliorata, unire le [bacchette](page:wands) e la [riforgiatura](entry:actors.mobs.npcs.Blacksmith) del {actors.mobs.npcs.Blacksmith} (conserva due oggetti dello stesso tipo).

## Lapidi, resti, forzieri e statue {#dangers}

{rules}

- Aprire una tomba evoca uno {actors.mobs.Wraith} su ogni casella libera sopra, sotto e ai lati di te; alcuni forzieri sono {actors.mobs.Mimic}.

{advice}

- Lascia chiuse le tombe finché una bacchetta non ha una carica per ogni {actors.mobs.Wraith}, e aprile dove intorno a te ci sono poche caselle libere: [con le bacchette non si tira per colpire](page:mechanics/combat#attack-order), mentre in mischia li si colpisce di rado.
- Prima di frugare tra i resti, individua la porta più vicina: un oggetto maledetto al loro interno [evoca](page:mechanics/identification#cursed) uno {actors.mobs.Wraith}. Esci, aspetta proprio accanto alla porta e il tuo colpo mentre entra [non può mancare](page:mechanics/combat#surprise).
- Con delle ferite, lascia chiusi i forzieri: [uno potrebbe essere un mimic](entry:actors.mobs.Mimic).
- Lascia stare la {actors.mobs.Statue} finché non hai tutto pronto: [resta immobile finché non subisce danni](entry:actors.mobs.Statue), ma anche leggere la {items.scrolls.ScrollOfTerror} o la {items.scrolls.ScrollOfLullaby} quando ce l'hai in vista la mette in movimento.
- Con delle ferite, stai lontano dal fuoco della {rooms.ALTAR}: [attira i mostri](entry:rooms.ALTAR).

## Fiala di rugiada e tornare di sopra {#dew-vial}

{rules}

- Solo una {items.DewVial} piena viene bevuta automaticamente quando la tua salute si esaurisce. Più è piena, più cura ogni sua parte.
- Con la salute piena, una {items.Dewdrop} su cui passi finisce nella fiala.
- I piani che lasci vengono conservati com'erano, con tutto ciò che è a terra.

{advice}

- Raccogli la rugiada quando la salute è piena, e tieni da parte una fiala quasi piena: [solo una piena ti salva la vita](entry:items.DewVial).
- Lascia ciò che non puoi ancora portare o usare e torna a prenderlo: i piani vengono conservati come li hai lasciati, anche se le scale [aumentano la fame](page:mechanics/hunger#other-changes).
