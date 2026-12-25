<!-- en: 861ac6730dc1 -->
## Wie der Hunger wächst {#growth}

Jeder Held hat einen Hungerwert. Er beginnt bei null, steigt alle {interval} Züge um {gain} und sinkt, wenn der Held isst.

| Phase | Wert | In Zug | {rogue} |
|---|---|---|---|
| Hungrig | {hungry} | {hungryAfter} | {rogue.hungry} |
| Verhungernd | {starving} | {starvingAfter} | {rogue.starving} |

Ist dein Held {rogue}, steigt der Wert nur alle {rogue.interval} Züge. Die Tabelle zeigt, in welchem Zug ein neuer Held jede Phase erreicht. Der erste Anstieg ist in Zug null; wird nach dem Essen bis auf null neu gezählt, dauert es höchstens einen Abstand länger. Solange du unter dem Effekt {shadows} stehst (im Licht durch die Pflanze {garden}, ohne Gegner in Sicht), ist der Abstand {shadows.interval} Züge statt {interval} ({rogue}: {shadows.rogue}).

## Was jede Phase bewirkt {#stages}

**Hungrig**: eine Meldung und ein Symbol, sonst nichts.

**Am Verhungern**:

- Alle {interval} Züge ({rogue}: {rogue.interval}) verlierst du mit einer Chance von {starve.chance} Gesundheit ({starve.damage}), was auch unterbricht, was du gerade tust. Du kannst verhungern. Die einzige Ausnahme: Es schadet nicht, solange du unter dem Effekt {paralysis} stehst und nur noch einen Lebenspunkt hast. Im Schnitt ist das ein Lebenspunkt in etwa {starve.average} Zügen (bei der Klasse {rogue} langsamer).
- Die Gesundheit regeneriert sich nicht mehr, und das Ausruhen bis zur vollen Gesundheit bricht ab.
- Die Boni auf Ausweichwert und Tempo gehen verloren ({freerunner}).

## Regeneration {#regeneration}

Solange du nicht am Verhungern bist und deine Gesundheit nicht voll ist, gewinnst du alle {regen.interval} Züge einen Lebenspunkt zurück. Der {ringMending} verkürzt den Abstand; ein Ring mit negativer Stufe verlängert ihn:

| Ringstufe | Züge pro Lebenspunkt |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Was wie sehr sättigt {#food}

Essen dauert {eat.turns} Züge. Die Tabelle zeigt, um wie viel der Hungerwert sinkt. Er kann nicht unter null sinken; der Rest ist verschwendet. Beispiel: Isst du eine {ration.name} beim Wert {meal.before}, bleibt {meal.after}.

| Essen | Verringerter Hunger |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: Mit einer Chance von {mystery.side} passiert etwas Schlechtes (einer der Effekte {burning}, {roots}, {poison} oder {slowName}). Braten oder Einfrieren beseitigt diese Gefahr.
- {carpaccio.name}: Mit einer Chance von {carpaccio.side} passiert etwas Gutes (der Effekt {invisibility} oder {barkskin}, eine Kur oder Heilung).
- Der {warrior} gewinnt bei jeder Mahlzeit bis zu {warrior.heal} Lebenspunkte zurück. Der {mage} lädt durch Essen Zauberstäbe auf.

## Was den Hunger noch ändert {#other-changes}

- Trinken aus einem Brunnen der Gesundheit: Der Hungerwert sinkt auf null.
- Wiederbelebung durch den Gegenstand {ankh}: Der Hunger beginnt wieder bei null, egal woran du gestorben bist.
- Bekommt {warlock} Erfahrung (durch einen getöteten Gegner oder einen Trank der Erfahrung), sinkt der Hungerwert um {warlock.energy} und Gesundheit wird wiederhergestellt (auf Ebene {warlock.depth} bis zu {warlock.heal} Lebenspunkte, auf tieferen Ebenen mehr).
- Eine Treppe nach oben oder unten nehmen: Der Hungerwert steigt um {stairs}.
- Dunkelgold mit dem Werkzeug {pickaxe} abbauen: Er steigt um {pickaxeCost}.
- Heilt dich die Glyphe der Rüstung ({metabolism}), steigt er um {metabolismCost}.

Die letzten drei bringen nichts mehr hinzu, sobald du am Verhungern bist, und die Glyphe heilt dann nicht.

## {ringSatiety} {#ring-of-satiety}

Jeder Anstieg ist {gain} minus die Ringstufe, und zwei Ringe addieren sich. Beispiel: Ein Ring +{satiety.example} macht aus jedem Anstieg {satiety.exampleGain}. Ein Ring mit negativer Stufe macht dich schneller hungrig. Höhere Stufen folgen derselben Regel. Die Tabelle gilt für alle Helden, außer wenn dein Held {rogue} ist.

| Ringstufe | Anstieg jedes Mal | Hungrig in Zug | Verhungernd in Zug |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Woher Essen kommt {#food-sources}

- Jeder Held beginnt mit einer {ration.name}.
- Jede Ebene bekommt beim Erzeugen ein Essen ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), außer diese Ebenen: {floors.none}.
- Lagerräume und Gruben können weiteres Essen enthalten.
- Die Läden auf den Ebenen {shops.all} verkaufen dieses Essen: {overpriced.name}, je {shops.rations} Stück; alle ihre Waren stehen auf der [Ebenenseite](page:floors). {shopFloor21}
- Manche Monster hinterlassen Essen: siehe die [Monsterseite](page:monsters).
- Bei der Herausforderung „{noFood}“ wird Essen, das auf dem Boden liegen würde, zu Gold.
