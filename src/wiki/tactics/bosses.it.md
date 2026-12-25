<!-- en: 32f80fce0698 -->
## Che cosa funziona contro i boss {#what-works}

La tabella confronta solo paralisi, terrore, ninna nanna, veleno, fuoco e gas tossico; ciò che una riga non nomina funziona.

{table.works}

Il terrore impedisce per un po' di attaccare a questi boss: {actors.mobs.Goo}, {actors.mobs.Tengu} e {actors.mobs.King}. È un'occasione per bere una pozione. La ninna nanna aiuta poco: se sei accanto a loro si svegliano presto.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Appena si muove, le scale per salire vengono allagate finché non muore. In acqua recupera {goo.heal} punto di salute per turno.
- Fase: prima di attaccare può caricarsi per {goo.pumpTurns} turni (“!!!”); l'attacco caricato arriva a {goo.reach} caselle.
- I suoi colpi possono ricoprirti di [melma](entry:actors.buffs.Ooze).

{advice}

- Mentre dorme, lancia prima qualcosa da lontano: [non può schivare prima di averti notato](page:mechanics/combat#surprise). A meno che tu non indossi un {items.rings.RingOfShadows}, non stia levitando o non abbia l'invisibilità, avvicinandoti a piedi lo svegli sempre.
- Al “!!!”, portati ad almeno {goo.away} caselle di distanza: [appena deve fare un passo, la carica si perde](entry:actors.mobs.Goo). Se non riesci ad andare così lontano, resta e continua a colpire.
- Attiralo sul terreno asciutto: [l'acqua lo cura](entry:actors.mobs.Goo).
- La melma non se ne va da sola: entra in acqua per [lavarla via](entry:actors.buffs.Ooze), poi attiralo di nuovo lontano.
- La {items.potions.PotionOfLiquidFlame} funziona: [non è immune al fuoco](entry:actors.mobs.Goo), ma [l'acqua spegne le fiamme](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Colpisce da qualsiasi distanza lungo una linea retta libera; quando ti vede ma non può colpirti, si teletrasporta.
- Fase: dal suo attacco numero {tengu.attacks} in poi, se è adiacente si teletrasporta via invece di attaccare, poi ricomincia a contare. Ogni teletrasporto può trasformare il pavimento dell'arena in trappole a dardi avvelenati visibili. Le caselle lungo i muri non cambiano mai.
- La porta dell'arena è chiusa a chiave; la {items.keys.IronKey} è in un forziere nella stanza esterna.

{advice}

- Prendi prima la chiave: [il suo forziere è nella stanza esterna](entry:items.keys.IronKey).
- Non fare deviazioni per evitare le trappole: [quelle nuove sono visibili](entry:actors.mobs.Tengu) e quando tocchi una casella lontana l'eroe ci gira intorno; ogni passo in più è un altro colpo che ricevi.
- Se hai solo la mischia, avvicinati e basta: [la distanza non gli impedisce di colpirti](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Ogni turno rilascia gas tossico dove si trova.
- Fase: solo quando cammina cadono dei massi (possono paralizzare chi gli sta accanto), e se calpesta una trappola inattiva si ripara.
- L'ingresso si chiude alle tue spalle finché non muore.

{advice}

- Resta accanto a lui e non indietreggiare: [da adiacente non cammina](entry:actors.mobs.DM300); se ti allontani ti segue, facendo cadere massi e riparandosi.
- Porta delle cure e usale sul posto invece di allontanarti per recuperare: [rilascia altro gas a ogni turno](entry:actors.mobs.DM300).
- Usa attacchi a distanza mentre si avvicina, poi combatti in mischia. [La paralisi funziona](page:tactics/bosses#what-works): lancia una {items.potions.PotionOfParalyticGas} da lontano, usa attacchi a distanza mentre è bloccato e resta fuori dal gas.
- Non usare il terrore su di lui: se ne va camminando, e su una trappola inattiva [si ripara](entry:actors.mobs.DM300).
- Bere una {items.potions.PotionOfPurity} [ti protegge da gas tossico e paralisi](entry:actors.buffs.GasesImmunity) per {purity.turns} turni, utile per finire lo scontro in mischia.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- La sua armatura è pesante. Quando gli mancano servitori, invece di attaccare va a un piedistallo per evocarne altri ({actors.mobs.King.Undead}); i due piedistalli si alternano.
- Fase: più bassa è la sua salute, più servitori possono esistere insieme ([tabella](entry:actors.mobs.King)).

{advice}

- Mentre va a un piedistallo non attacca, quindi seguilo e colpiscilo: [se gli mancano servitori va a evocarli](entry:actors.mobs.King).
- Non eliminare prima i servitori: [ne evoca solo altri](entry:actors.mobs.King).
- Usa le bacchette se ne hai: [con la bacchetta non si tira per colpire e l'armatura non ne riduce il danno](page:mechanics/combat#attack-order).
- Non farti circondare dai servitori: i loro colpi possono [paralizzare](entry:actors.mobs.King.Undead).
- I servitori gli sopravvivono e continuano ad attaccare: puoi semplicemente andartene, perché ucciderli [non dà esperienza](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Quando lasci le scale, compare con due pugni e le scale spariscono. Non si muove né attacca.
- Fase: finché i pugni sono vivi subisce molti meno danni ([percentuali](entry:actors.mobs.Yog)). Ucciderlo uccide anche i pugni.
- Un colpo in mischia o con un'arma da lancio su di lui fa nascere una {actors.mobs.Yog.Larva} accanto.
- Il {actors.mobs.Yog.RottingFist} si cura in acqua; il {actors.mobs.Yog.BurningFist} attacca da lontano e incendia ciò che ha intorno.

{advice}

- Uccidi i pugni prima del corpo: [colpire il corpo mentre sono vivi è quasi sprecato](entry:actors.mobs.Yog).
- Usa le bacchette sul corpo: [solo i colpi in mischia e i lanci fanno nascere le larve](entry:actors.mobs.Yog.Larva).
- Attira il {actors.mobs.Yog.RottingFist} sul terreno asciutto: [l'acqua lo cura](entry:actors.mobs.Yog.RottingFist).
- Con una bacchetta o con i lanci, combatti il {actors.mobs.Yog.BurningFist} da lontano: [il suo attacco a distanza richiede il doppio del tempo](entry:actors.mobs.Yog.BurningFist). Avvicinarsi conviene solo con un'armatura molto pesante.
- L'acqua non serve mentre stai accanto a lui, perché il pugno riaccende il pavimento a ogni turno: allontanati, poi [entra in acqua](entry:actors.buffs.Burning).
- Non tornare al titolo a metà scontro per poi ricaricare: [un bug mantenuto dall'originale rende il corpo più resistente](entry:actors.mobs.Yog). Se devi fermarti, chiudi l'intera pagina e riaprila.
