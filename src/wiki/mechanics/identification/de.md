<!-- en: fc420acaa43c -->
## Was anfangs unbekannt ist {#unknown}

Auf dieser Seite heißt einen Trank oder eine Schriftrolle identifizieren, zu erfahren, welche Art es ist. Ein Zauberstab, ein Ring, eine Waffe oder eine Rüstung gilt erst als identifiziert, wenn auch Stufe und Fluch bekannt sind.

Jedes neue Spiel mischt das Aussehen: die Farben der Tränke, die Runen der Schriftrollen, die Hölzer der Zauberstäbe und die Edelsteine der Ringe. Bis du eine Art identifizierst, siehst du nur ihr Aussehen. Kennst du die Art eines Gegenstands, kennst du diese Art überall.

- Tränke und Schriftrollen: welche Art es ist.
- Zauberstäbe und Ringe: welche Art es ist, dazu Stufe, Fluch und (bei Zauberstäben) Ladungen dieses einen Gegenstands.
- Waffen und Rüstungen: Stufe und Fluch dieses einen Gegenstands. Eine Verzauberung oder Glyphe steht von Anfang an im Namen.
- Immer bekannt: Fernkampfwaffen einschließlich {boomerang}, Essen, Samen und Schlüssel. Der {magicMissile} wird immer als diese Art Zauberstab erkannt.

{table.start}

Die letzte unbekannte Art identifiziert sich selbst: nach {potions.after} der {potions.kinds} Tränke, {scrolls.after} der {scrolls.kinds} Schriftrollen, {wands.after} der {wands.kinds} Zauberstäbe oder {rings.after} der {rings.kinds} Ringe.

## Tränke {#potions}

Jeden Trank identifizierst du, indem du ihn trinkst. Wirfst du ihn, werden nur manche identifiziert:

{table.throwing}

## Schriftrollen {#scrolls}

Das Lesen einer Schriftrolle identifiziert sie, außer bei diesem Gegenstand: {mirrorImage}, wenn für kein Spiegelbild Platz ist. Eine Schriftrolle, bei der du einen Gegenstand wählen sollst, wird schon beim Lesen identifiziert. Hat erst dieses Lesen sie identifiziert und du wählst nichts, wirst du um Bestätigung gebeten: Entweder ist die Schriftrolle dann verbraucht, oder du gehst zurück und wählst. Kanntest du die Art schon, kommt die Schriftrolle beim Abbrechen zurück in deinen Rucksack.

## Zauberstäbe {#wands}

- Der erste Schuss zeigt, welche Art es ist.
- Feuerst du einen Zauberstab ohne Ladungen ab, erfährst du auch seine Stufe.
- Nach {wand.uses} Schüssen, die eine Ladung verbrauchen, ist alles über diesen Zauberstab bekannt.

## Ringe {#rings}

- Legst du einen Ring an, siehst du, ob er verflucht ist.
- Ein Schurke erfährt seine Art sofort.
- Nach {ring.turns} Zügen, in denen er getragen wurde, ist alles über diesen Ring bekannt.

## Waffen und Rüstungen {#weapons-armor}

- Beim Anlegen oder Ausrüsten siehst du, ob der Gegenstand verflucht ist.
- Eine Waffe zeigt ihre Stufe nach {weapon.hits} Treffern.
- Eine Rüstung zeigt ihre Stufe nach {armor.hits} körperlichen Treffern auf dich.

Die Zählung gehört zum Gegenstand und bleibt erhalten, wenn du ihn ablegst.

## Andere Wege {#other-ways}

- Die {identifyScroll} macht alles über einen Gegenstand bekannt.
- Der {wellOfAwareness} wirkt nur einmal. Trinkst du daraus, wird alles identifiziert, was du trägst, und bei dem, was du im Gepäck hast, wird nur gezeigt, ob ein Fluch darauf liegt. Wirfst du einen Gegenstand hinein, wird stattdessen dieser identifiziert.
- Die {upgradeScroll} zeigt, dass der Gegenstand nicht verflucht ist, aber nicht seine Stufe. Einen kaputten Gegenstand repariert sie nur und bricht den Fluch.
- Schon identifiziert sind: Waffen und Rüstungen aus Läden, die Questbelohnungen beim Geist ({ghost}), beim Stabmacher ({wandmaker}) und beim Wicht ({imp}) sowie die Waffe, die eine {statue} hinterlässt.

## Stufen gefundener Gegenstände {#found-levels}

Ein zufällig erzeugter Gegenstand kann über oder unter der normalen Stufe liegen. Bei Waffen, Rüstungen und Ringen bringt eine Stufe unter null aus diesem Wurf einen Fluch mit. Zauberstäbe sind nie unter null. Waffen und Rüstungen im Raum, in dem der {ratKing} ist, können unter null liegen, ohne verflucht zu sein. Zufällig fallen gelassene Waffen und Rüstungen werden paarweise erzeugt, und behalten wird die, deren Stärkeanforderung besser passt; die Tabelle gibt die Chancen für einen einzelnen Gegenstand an. Diese Ringe werden nie zufällig erzeugt: {haggler} und {thorns}. Sie werden von diesen Gegnern hinterlassen: {thief}, {bandit} und {dm300}; auch die Gebeine eines früheren Helden können einen enthalten, den dieser Held getragen hat, und der ist verflucht. Sie sind immer +{ring.fixed} und beim Aufheben vollständig identifiziert.

{table.found}

## Verfluchtes ablegen {#cursed}

Eine verfluchte Waffe, Rüstung oder einen verfluchten Ring kannst du nicht ablegen. So wirst du den Fluch los:

- Lies eine {removeCurse}. Sie wirkt auf alles, was du trägst, und auf die Gegenstände in deinem Rucksack, aber nicht auf Gegenstände in anderen Taschen.
- Werte den Gegenstand auf: mit der {upgradeScroll}, als gewählte Waffe beim Umschmieden mit dem {shortSword}, als Zauberstab, der nach dem Verschmelzen bleibt, oder als gewählter Zauberstab beim Entzaubern mit einem {magicMissile}.
- Wende eine {enchantScroll} auf eine Nahkampfwaffe, den {boomerang} oder eine Rüstung an.
- Trinke aus dem {wellOfHealth}, oder lass dich durch den Gegenstand {ankh} wiederbeleben: Beides befreit, was du trägst.

Über verfluchte Gegenstände:

- Von einem Fluch erfährst du, wenn du den Gegenstand anlegst oder ausrüstest, oder schon früher durch Identifizieren.
- Weißt du, dass er verflucht ist, verkauft er sich für die Hälfte. Solange er angelegt oder ausgerüstet ist, kannst du ihn nicht verkaufen. Der {blacksmith} nimmt ihn nicht an.
- Ein Ausrüstungsstück in den Gebeinen eines früheren Helden ist verflucht, außer Fernkampfwaffen, die in der Hand gehalten wurden; der {boomerang} ist ebenfalls verflucht. Seine Stufe ist unbekannt und höchstens (Ebene − {bones.plus}) × {bones.times} ÷ {bones.per}, abgerundet, plus {bones.plus}. Öffnest du Gebeine mit einem verfluchten Gegenstand, erscheint auf diesem Feld ein {wraith}; ist das Feld besetzt (zum Beispiel stehst du darauf), verlierst du stattdessen die Hälfte deiner aktuellen Gesundheit, abgerundet.
- Der Wicht ({imp}) gibt einen Ring, der zugleich aufgewertet und verflucht ist.

## Negative Stufe {#negative-level}

Ein Fluch und eine negative Stufe sind zwei verschiedene Dinge: Ein Gegenstand kann das eine ohne das andere haben. Jede Stufe unter null macht eine Aufwertung rückgängig.

- Waffe mit Rang {weapon.tier}: Mindestschaden −{weapon.min}, Höchstschaden −{weapon.max}, Stärkeanforderung +{weapon.str}.
- Rüstung mit Rang {armor.tier}: höchstens absorbierter Schaden −{armor.block}, nie unter nichts, Stärkeanforderung +{armor.str}.
- Ring: Die Wirkung ist umgekehrt. Ein {accuracyRing} zwei Stufen unter null lässt dir {ring.accuracy} deiner Genauigkeit.
- Nur aufgewertete Gegenstände nutzen sich ab, diese gehen also nie kaputt.
