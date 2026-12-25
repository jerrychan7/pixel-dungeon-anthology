<!-- en: 8a37b421b978 -->
## L'ordine di un attacco {#attack-order}

Gli attacchi in mischia e i lanci si svolgono entrambi così:

- Si tira per colpire. Se il colpo manca, l'attacco finisce.
- Si tira l'armatura del bersaglio: quanto assorbe questa volta.
- Si tira il danno dell'attaccante e si sottraggono i danni assorbiti, scendendo al minimo a zero.
- Gli extra dell'attaccante: l'incantamento dell'arma, il danno da combo del {gladiator}, le cariche della bacchetta del {battlemageName} e così via.
- Gli effetti sul bersaglio: il danno extra dell'{assassinName} contro un mostro che non l'ha notato; quando viene colpito l'eroe, l'{ringThorns}, l'{earthroot} e il glifo dell'armatura.
- La resistenza o l'immunità a questa fonte riduce il danno, poi si perde salute.

Con le bacchette non si tira per colpire, e l'armatura non ne riduce il danno.

## Colpire o mancare {#hit-chance}

Ciascuna parte estrae un numero a caso tra zero e la propria precisione (o evasione). L'attacco va a segno se il numero dell'attaccante non è inferiore a quello del difensore.

| Evasione rispetto alla precisione | Attacco normale | Attacco magico |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

La formula, con precisione A ed evasione D:

- Quando A è almeno pari a D, la probabilità di colpire è 1 − D ÷ (2 × A). Per esempio, con precisione {ex.hit.attack} contro evasione {ex.hit.defense} si colpisce con probabilità {ex.hit.chance}.
- Quando A è inferiore a D, la probabilità di colpire è A ÷ (2 × D). Per esempio, precisione {ex.hit.attack} contro evasione {ex.miss.defense} dà {ex.miss.chance}; come attacco magico, {ex.miss.magic}.

Negli attacchi magici dei mostri il numero dell'attaccante è {magicFactor}: lo sguardo dell'{eye} (anche quando è adiacente), e il fulmine dello {shaman}, il dardo d'ombra dello {warlock} e l'attacco del {burningFist} a distanza (questi tre attaccano in modo normale quando sono adiacenti). L'armatura non riduce gli attacchi magici, e l'{ringThorns}, l'{earthroot} e i glifi dell'armatura non agiscono su di essi.

Le probabilità di colpire e di essere colpiti per ogni mostro si trovano nella [pagina dei mostri](page:monsters).

## Attacchi a sorpresa {#surprise}

Se un mostro non ti aveva notato nel suo ultimo turno, la sua evasione conta come zero e colpisci sempre. Vale per i mostri che dormono, per quelli che non potevano vederti dietro una porta o un angolo e per gli attacchi fatti mentre hai lo stato {invisibility}. Un colpo ricevuto non fa sì che il mostro ti noti subito: prima deve arrivare il suo turno. Anche un mostro che ha lo stato {paralysis} o {frost} ha evasione zero. Il {mimic} e lo {wraith} ti notano appena compaiono.

L'{assassinName} infligge danni extra a un mostro che non l'ha notato. Per danno qui si intende ciò che resta dopo l'armatura e gli extra dell'attaccante. L'extra è un numero da uno fino a quel danno meno uno, per esempio {assassin.extra} su {assassin.damage} danni; con un danno molto piccolo è {assassin.small}, anche quando l'armatura ha assorbito tutto. Non subiscono l'extra: {exempt}.

{yog} è sempre considerato come se non ti avesse notato: ogni attacco contro di lui va a segno.

## La tua precisione ed evasione {#accuracy-evasion}

Un eroe di livello uno ha precisione {hero.accuracy} ed evasione {hero.evasion}, e a ogni livello guadagna rispettivamente {level.accuracy} e {level.evasion}. Per esempio, la precisione al livello {ex.level} è {ex.levelAccuracy}.

Prima si somma: un {rogue} che indossa un'armatura avendo forza in eccesso riceve {rogueEvasion} punto di evasione per ogni punto in più. Poi si moltiplica per i valori seguenti e si arrotonda per difetto:

- Ogni livello dell'{ringAccuracy}: precisione {ring.accuracy}. Ogni livello dell'{ringEvasion}: evasione {ring.evasion}. I livelli si moltiplicano tra loro, per esempio un anello della precisione a +{ex.ringLevel} vale {ex.ringTwice}.
- La precisione propria di ogni arma è nella [pagina delle armi](page:weapons). Su un'arma bilanciata per la precisione con una {weightstone}, la precisione viene moltiplicata ancora una volta: {imbue.accuracy}.
- Lancio contro un nemico adiacente: precisione {adjacentThrow}.
- Quando il {warrior} lancia un'arma, per la precisione il requisito di forza conta come più alto di {warrior.throw} punti. Quando la {huntress} lancia, conta come più basso di {huntress.throw} punti per la precisione e la velocità.
- Mentre hai lo stato {paralysis}: evasione {paralysed}.
- Un {freerunnerName} che non sta morendo di fame, ha abbastanza forza per l'armatura indossata ed è nel mezzo di un'azione, come uno spostamento: evasione {freerunner.evasion}.

Esempi di calcolo:

- Un eroe di livello {ex.level} con un anello della precisione a +{ex.ringLevel} ha precisione {ex.ringAccuracy}.
- Un {rogue} di livello uno con {ex.rogueSpare} punti di forza in eccesso per l'armatura e un anello dell'evasione di livello uno ha evasione {ex.rogueEvasion}.

## Armatura {#armor}

Ogni volta che vieni colpito, l'armatura assorbe un numero intero da zero al suo valore di armatura, tutti con uguale probabilità. Valore di armatura = grado × ({armor.tier} + livello dell'oggetto, più {armor.glyph} se ha un glifo). Per esempio un'{plate} a +{ex.plate.level} con un glifo, di grado {ex.plate.tier}, ha un valore di armatura di {ex.plate.value}. Un'armatura rotta conta come non migliorata. Lo stato {barkskin} si aggiunge al valore di armatura.

L'armatura dei mostri si tira allo stesso modo. Gli attacchi lanciati dal {sniper} ignorano l'armatura del bersaglio.

L'armatura non assorbe i danni che non vengono da un colpo: gas, fuoco, veleno, fame e simili. Anche tre eccezioni usano il valore di armatura:

- La trappola a tagliola: l'intensità del sanguinamento è ridotta di un numero da zero a metà del valore di armatura.
- L'esplosione di una {bomb}: il danno è ridotto di un numero da zero fino al valore di armatura, escluso.
- L'esplosione di uno {skeleton} che muore: il danno è ridotto di un numero da zero a metà del valore di armatura.

## Il tuo danno {#damage}

- A mani nude: sempre {unarmed.weak} finché la forza è al massimo {unarmed.threshold}; con forza {unarmed.strength} è {unarmed.strong}.
- Con un'arma: tra il minimo e il massimo dell'arma, con i valori centrali più frequenti di quelli estremi. Vedi la [pagina delle armi](page:weapons).
- Se hai più forza di quella richiesta dall'arma, aggiungi un numero da zero ai punti di forza in eccesso. La {huntress} ha questo bonus solo quando lancia, le altre classi solo in mischia.
- Con lo stato {fury}, il danno estratto è {fury.factor} (arrotondato per difetto), e l'armatura viene sottratta dopo. Per esempio, un tiro di {ex.rolled} contro {ex.blocked} danni assorbiti infligge {ex.plain} normalmente e {ex.furious} in furia. Un {berserkerName} vi entra quando perde salute per qualsiasi motivo e rimane con una salute pari o inferiore a {fury.health} della salute massima; lo stato finisce quando la salute torna sopra questa soglia.
- Un {battlemageName} che colpisce con una bacchetta aggiunge le cariche attuali della bacchetta. Quando il colpo infligge danno e la bacchetta non è piena, prima si recupera una carica; una bacchetta piena perde invece Durabilità in più. Per esempio una {missileWand} piena con {mage.charges} cariche aggiunge {mage.extra}.
- Un {gladiator} che colpisce ripetutamente con un'arma da mischia infligge danni extra: vedi la tabella delle combo qui sotto.

### Tabella delle combo {#combo}

Un {gladiator} che colpisce ripetutamente con un'arma da mischia ottiene danni extra dal colpo {combo.from} in poi. Se il tempo fino al colpo successivo supera i turni indicati nella tabella, il conteggio ricomincia.

| Colpo | Extra | Turni massimi fino al successivo |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Ogni colpo successivo aggiunge {combo.step} in più e concede {combo.shrink} turni in meno. Per esempio {ex.combo.damage} danni al colpo {combo.last} aggiungono {ex.combo.extra}. Con un colpo per turno la combo si ferma al colpo {combo.last}; le armi che impiegano più di {combo.window1} turni per colpo non possono fare combo.

## Forza insufficiente {#low-strength}

Conta di quanti punti il requisito di forza di un oggetto supera la tua forza; ogni punto si moltiplica con gli altri. Arma e armatura si contano separatamente.

| Punti mancanti | Arma: precisione rimasta | Arma: tempo di attacco |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Punti mancanti | Armatura: evasione rimasta | Armatura: tempo per camminare |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Per esempio, un eroe di livello uno a cui mancano due punti ha precisione {ex.shortAccuracy}. La forza insufficiente non riduce il danno dell'arma né il valore di armatura.

## Velocità di attacco {#attack-speed}

Un attacco richiede il tempo proprio dell'arma (un turno a mani nude, vedi la [pagina delle armi](page:weapons)), moltiplicato per:

- La penalità per la forza vista sopra.
- Un'arma bilanciata per la velocità: {imbue.speed}.
- Per un {berserkerName} con almeno {berserker.from} creature nelle otto caselle intorno, ognuna di esse toglie al tempo di attacco in mischia una parte pari a {berserker.share}, amica o nemica che sia. Con due il tempo è {berserker.two}, con tutte le otto caselle occupate {berserker.eight}.
- Ogni livello dell'{ringHaste} rende tutto ciò che fai più veloce: {ring.haste}.
- Mentre hai lo stato {slowName} il tempo è moltiplicato per (1 + turni rimasti ÷ {slow.divisor}): {slow.factor} con {slow.turns} turni rimasti, {slow.halfFactor} con {slow.half}.
- Un lancio a segno di un {sniper} o di un {battlemageName} segna il bersaglio; il lancio successivo contro di esso richiede un tempo {sniperMark}. Il segno dura solo il tempo di attacco abituale dell'arma ({markLasts}), quindi lancia di nuovo subito.

Per esempio una {spear} richiede {ex.spear.fit} turni per colpo con forza sufficiente e {ex.spear.short} se manca un punto.

Lo stato {crippleName} influisce solo sul camminare (tempo {cripple}), non sull'attacco. Un {freerunnerName} che non sta morendo di fame e ha abbastanza forza per l'armatura indossata corre a velocità {freerunner.speed}.
