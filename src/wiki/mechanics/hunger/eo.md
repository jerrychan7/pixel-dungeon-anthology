<!-- en: 861ac6730dc1 -->

## Kiel kreskas la malsato {#growth}

Ĉiu heroo havas valoron de malsato. Ĝi komenciĝas ĉe nulo, pliiĝas je {gain} ĉiujn {interval} temperojn kaj malpliiĝas, kiam la heroo manĝas.

| Stadio | Valoro | En tempero | {rogue} |
|---|---|---|---|
| Malsata | {hungry} | {hungryAfter} | {rogue.hungry} |
| Malsatega | {starving} | {starvingAfter} | {rogue.starving} |

Por heroo {rogue} ĝi pliiĝas nur ĉiujn {rogue.interval} temperojn. La tabelo montras la temperon, en kiu nova heroo atingas ĉiun stadion. La unua pliiĝo okazas en la tempero nulo; kiam la kalkulo rekomenciĝas, post kiam vi manĝis ĝis nulo, ĝi daŭras maksimume unu intervalon pli longe. Dum vi havas la efikon {shadows} (vi staras en la lumo de {garden} kaj neniu malamiko estas videbla), la intervalo estas {shadows.interval} temperoj anstataŭ {interval} ({rogue}: {shadows.rogue}).

## Kion faras ĉiu stadio {#stages}

**Malsata**: mesaĝo kaj piktogramo, nenio alia.

**Malsatega**:

- Ĉiujn {interval} temperojn ({rogue}: {rogue.interval}) estas ŝanco de {starve.chance} perdi {starve.damage} poenton de sano, kio ankaŭ interrompas vian agon. Vi povas morti pro malsato. La sola escepto: ĝi ne damaĝas, dum vi havas la efikon {paralysis} kaj nur unu poenton de sano. Averaĝe tio estas unu poento de sano en ĉirkaŭ {starve.average} temperoj (pli malrapide ĉe {rogue}).
- La sano ne plu regeneriĝas, kaj ripozado ĝis plena sano ĉesas.
- La aldonoj al evito kaj rapido de la specialiĝo {freerunner} perdiĝas.

## Regenerado {#regeneration}

Dum vi ne estas malsatega kaj via sano ne estas plena, vi regajnas unu poenton de sano ĉiujn {regen.interval} temperojn. La aĵo {ringMending} mallongigas la intervalon; tia ringo kun negativa nivelo plilongigas ĝin:

| Nivelo de la ringo | Temperoj por poento de sano |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Kiom satigas ĉiu manĝaĵo {#food}

Manĝado daŭras {eat.turns} temperojn. La tabelo montras, je kiom malpliiĝas la valoro de malsato. Ĝi ne povas iri sub nulon; la resto estas perdita. Ekzemple, se vi manĝas {ration.name} ĉe {meal.before}, restas {meal.after}.

| Manĝaĵo | Malpliigo de malsato |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: ŝanco de {mystery.side} pri io malbona ({burning}, {roots}, {poison} aŭ {slowName}). Kuirado aŭ frostigo forigas tion.
- {carpaccio.name}: ŝanco de {carpaccio.side} pri io bona ({invisibility}, {barkskin}, kuraco aŭ resaniĝo).
- Heroo {warrior} regajnas ĝis {warrior.heal} poentojn de sano kun ĉiu manĝo. Heroo {mage} reŝargas vergojn per manĝado.

## Aliaj aferoj, kiuj ŝanĝas la malsaton {#other-changes}

- Trinkado el puto de sano: la malsato falas al nulo.
- Revivigo per {ankh}: la malsato rekomenciĝas de nulo, kio ajn mortigis vin.
- Heroo {warlock}, kiu ricevas sperton (pro mortigo aŭ eliksiro de sperto): la malsato malpliiĝas je {warlock.energy} kaj sano estas regajnata (ĝis {warlock.heal} en la keletaĝo {warlock.depth}, pli en pli profundaj keletaĝoj).
- Uzo de ŝtuparo supren aŭ malsupren: la malsato pliiĝas je {stairs}.
- Minado de ombra oro per {pickaxe}: pliiĝas je {pickaxeCost}.
- Kiam {metabolism} resanigas vin per sia skribaĵo: pliiĝas je {metabolismCost}.

La lastaj tri nenion aldonas, kiam vi jam estas malsatega, kaj la skribaĵo tiam ne resanigas.

## {ringSatiety} {#ring-of-satiety}

Ĉiu pliiĝo estas {gain} minus la nivelo de la ringo, kaj la efikoj de du ringoj sumiĝas. Ekzemple, ringo +{satiety.example} faras ĉiun pliiĝon {satiety.exampleGain}. Ringo kun negativa nivelo malsatigas vin pli rapide. Pli altaj niveloj sekvas la saman regulon. La tabelo validas por aliaj herooj ol {rogue}.

| Nivelo de la ringo | Pliiĝo ĉiufoje | Malsata en tempero | Malsatega en tempero |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## De kie venas manĝaĵo {#food-sources}

- Ĉiu heroo komencas kun unu {ration.name}.
- En ĉiu keletaĝo dum ĝia kreado aperas unu manĝaĵo ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), krom en la jenaj keletaĝoj: {floors.none}.
- Provizejoj kaj fosaĵoj povas enhavi pli da manĝaĵo.
- La vendejoj en la keletaĝoj {shops.all} vendas la varon {overpriced.name}, po {shops.rations}; ĉiuj iliaj varoj estas sur la [paĝo pri keletaĝoj](page:floors). {shopFloor21}
- Kelkaj monstroj faligas manĝaĵon: vidu la [paĝon pri monstroj](page:monsters).
- En la defio “{noFood}” manĝaĵo, kiu kuŝus sur la planko, fariĝas oro.
