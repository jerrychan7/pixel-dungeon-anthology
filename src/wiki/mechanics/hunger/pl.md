<!-- en: 861ac6730dc1 -->

## Jak rośnie głód {#growth}

Każdy bohater ma wartość głodu. Zaczyna się ona od zera, rośnie o {gain} w odstępach {interval} tur i maleje, gdy bohater je.

| Etap | Wartość | W turze | {rogue} |
|---|---|---|---|
| Głód | {hungry} | {hungryAfter} | {rogue.hungry} |
| Wygłodzenie | {starving} | {starvingAfter} | {rogue.starving} |

Gdy bohaterem jest {rogue}, wartość rośnie dopiero w odstępach {rogue.interval} tur. Tabela pokazuje turę, w której nowy bohater osiąga każdy etap. Pierwszy wzrost następuje w turze zerowej; po zjedzeniu do zera ponowne liczenie trwa najwyżej o jeden odstęp dłużej. Pod wpływem efektu {shadows} (gdy {garden} oświetla cię swoim światłem, a nie widzisz żadnego wroga) odstęp wynosi {shadows.interval} tur zamiast {interval} ({rogue}: {shadows.rogue}).

## Co daje każdy etap {#stages}

**Głód**: komunikat i ikona, nic więcej.

**Wygłodzenie**:

- W odstępach {interval} tur ({rogue}: {rogue.interval}) z szansą {starve.chance} tracisz {starve.damage} pkt zdrowia, co też przerywa to, co właśnie robisz. Możesz umrzeć z głodu. Jedyny wyjątek: nie tracisz zdrowia, gdy działa na ciebie efekt {paralysis}, a został ci tylko jeden punkt zdrowia. Średnio to jeden punkt zdrowia na około {starve.average} tury (gdy bohaterem jest {rogue}, wolniej).
- Zdrowie przestaje się regenerować, a odpoczynek do pełni zdrowia zostaje przerwany.
- Gdy bohaterem jest {freerunner}, traci premie do uniku i szybkości.

## Regeneracja {#regeneration}

Gdy nie cierpisz na wygłodzenie i nie masz pełnego zdrowia, odzyskujesz jeden punkt zdrowia w odstępach {regen.interval} tur. {ringMending} skraca ten odstęp, a pierścień z ujemnym poziomem go wydłuża:

| Poziom pierścienia | Tury na punkt zdrowia |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Ile syci jedzenie {#food}

Jedzenie trwa przez {eat.turns} tur. Tabela pokazuje, o ile spada wartość głodu. Nie może ona spaść poniżej zera; nadwyżka się marnuje. Na przykład jeśli zjesz przedmiot {ration.name} przy głodzie {meal.before}, zostanie {meal.after}.

| Jedzenie | Spadek głodu |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: z szansą {mystery.side} stanie się coś złego (jeden z efektów: {burning}, {roots}, {poison}, {slowName}). Upieczenie lub zamrożenie usuwa to ryzyko.
- {carpaccio.name}: z szansą {carpaccio.side} stanie się coś dobrego (efekt {invisibility}, efekt {barkskin}, wyleczenie dolegliwości lub przywrócenie zdrowia).
- Gdy bohaterem jest {warrior}, każdy posiłek przywraca mu do {warrior.heal} pkt zdrowia. Gdy bohaterem jest {mage}, jedzenie ładuje mu różdżki.

## Co jeszcze zmienia głód {#other-changes}

- Napicie się ze studni zdrowia: głód spada do zera.
- Powrót do życia dzięki przedmiotowi {ankh}: głód zaczyna się znów od zera, niezależnie od przyczyny śmierci.
- Gdy {warlock} zdobywa doświadczenie (za zabicie potwora lub z mikstury doświadczenia): głód spada o {warlock.energy}, a zdrowie wraca (do {warlock.heal} pkt na piętrze {warlock.depth}, na głębszych piętrach więcej).
- Wejście po schodach w górę lub w dół: głód rośnie o {stairs}.
- Wydobywanie ciemnego złota przedmiotem {pickaxe}: głód rośnie o {pickaxeCost}.
- Gdy {metabolism} leczy cię swoim glifem: głód rośnie o {metabolismCost}.

Trzy ostatnie przypadki nic nie dodają, gdy już cierpisz na wygłodzenie, a glif wtedy nie leczy.

## {ringSatiety} {#ring-of-satiety}

Każdy wzrost to {gain} minus poziom pierścienia, a dwa pierścienie się sumują. Na przykład przy pierścieniu +{satiety.example} każdy wzrost wynosi {satiety.exampleGain}. Pierścień z ujemnym poziomem sprawia, że głód rośnie szybciej. Wyższe poziomy działają według tej samej zasady. Tabela dotyczy wszystkich bohaterów poza tym, którym jest {rogue}.

| Poziom pierścienia | Każdy wzrost | Głód w turze | Wygłodzenie w turze |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Skąd bierze się jedzenie {#food-sources}

- Każdy bohater zaczyna z jednym przedmiotem {ration.name}.
- Każde piętro dostaje przy tworzeniu jedną porcję jedzenia ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), z wyjątkiem pięter: {floors.none}.
- W magazynach i pomieszczeniach z jamą może być więcej jedzenia.
- Sklepy na piętrach {shops.all} sprzedają przedmiot {overpriced.name}, liczba sztuk w każdym: {shops.rations}; wszystkie ich towary znajdziesz na [stronie pięter](page:floors). {shopFloor21}
- Niektóre potwory upuszczają jedzenie: zobacz [stronę potworów](page:monsters).
- Przy wyzwaniu „{noFood}” jedzenie, które leżałoby na ziemi, zamienia się w złoto.
