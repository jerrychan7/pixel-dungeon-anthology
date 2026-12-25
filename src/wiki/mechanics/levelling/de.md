<!-- en: 845a82434625 -->
## Erfahrung und Heldenstufen {#hero-levels}

Von Stufe L zur nächsten brauchst du {xp.base} + {xp.step} × L Erfahrung: {xp.first} am Anfang. Überschüssige Erfahrung wird übernommen. Ein {experiencePotion} gibt genau so viel, wie bis zur nächsten Stufe fehlt. Wirst du durch den Gegenstand {ankh} wiederbelebt, verfällt die für die nächste Stufe gesammelte Erfahrung. Die Tabelle führt nur einige Stufen auf; die Formel gilt für die übrigen.

{table.xp}

Jede Stufe gibt +{gain.health} maximale Gesundheit (und heilt um so viel), +{gain.attack} Genauigkeit und +{gain.defense} Ausweichwert. Ein Held beginnt mit Genauigkeit {start.attack} und Ausweichwert {start.defense}. Stufen geben keine Stärke.

Die Anfangsgesundheit hängt von der Klasse ab: siehe [Helden](page:heroes#compare).

## Verstecktes bemerken {#noticing}

Beim Gehen kann der Held eine versteckte Tür oder Falle in der Nähe bemerken. Die Chance für jedes versteckte Feld steigt bis Heldenstufe {awareness.last} und bleibt dann gleich. Suchst du gezielt, findest du immer, was direkt neben dir versteckt ist.

Beim Laden eines Spielstands wird diese Chance so berechnet, als wäre der Held auf Heldenstufe {awareness.first}. Berichtigt wird sie erst durch einen späteren Stufenaufstieg auf höchstens Heldenstufe {awareness.last}; ab Heldenstufe {awareness.last} bleibt sie daher auf dem Anfangswert.

{table.awareness}

## Erfahrung durch Monster {#monster-experience}

Ein Monster gibt nur Erfahrung, solange die Heldenstufe nicht über der Grenze des Monsters liegt. Du bekommst sie, egal ob du das Monster getötet hast oder etwas anderes. Zufällige Beute gibt es weiter, solange der Held höchstens {loot.margin} Stufen über dieser Grenze ist, darüber nicht mehr; verglichen wird die Stufe, nachdem er die Erfahrung dieses Monsters erhalten hat.

{table.mobs}

Das Monster {mimic} wird mit der Ebene stärker und gibt mehr Erfahrung:

{table.mimic}

Keine Erfahrung: {none}.

## Unterklassen {#subclasses}

Das Lesen des Gegenstands {tomeItem} gibt eine Unterklasse; {tengu} auf Ebene {tome.depth} hinterlässt ihn. Wie du das Buch bekommst und was jede der acht Unterklassen bewirkt: siehe [Helden](page:heroes#subclasses).

## Gegenstände aufwerten {#upgrading}

Die {upgradeScroll} wirkt auf Waffen, Rüstungen, Zauberstäbe und Ringe. Nicht aufwerten lassen sich: {notUpgradable} sowie Fernkampfwaffen außer dem Bumerang. Eine Aufwertung bricht auch einen Fluch, stellt die Haltbarkeit wieder her und zeigt, dass der Gegenstand nicht verflucht ist. Die Stufe eines nicht identifizierten Gegenstands verrät sie nicht. Einen kaputten Gegenstand repariert die Schriftrolle nur und bricht den Fluch, ohne eine Stufe hinzuzufügen.

{table.upgrade}

Andere Wege zu einer Stufe:

- Nach der Quest schmiedet der {blacksmith} einmal um: Gib ihm zwei Gegenstände derselben Art, beide identifiziert, keiner verflucht oder unter Stufe null. Der mit der höheren Stufe wird aufgewertet, der andere zerstört.
- Ein aufgewertetes {shortSword} kann umgeschmiedet werden: Es wird verbraucht, und eine andere Nahkampfwaffe (nicht der {boomerang}) wird aufgewertet. Das dauert {reforge.turns} Züge.
- Einen Zauberstab kannst du verschmelzen, wenn du mehr als einen seiner Art trägst. Weder Quest noch Identifizierung sind nötig. Der Zauberstab, von dem aus du verschmilzt, verschwindet; der gewählte bleibt, eine Stufe über der höheren der beiden. Das dauert {merge.turns} Züge. Die Stufe des Ergebnisses wird nur angezeigt, wenn beide Stufen bekannt waren.
- Einen aufgewerteten {magicMissile} kannst du entzaubern: Er verschwindet, und ein anderer Zauberstab deiner Wahl wird aufgewertet. Das dauert {disenchant.turns} Züge.

## Verzauberung verlieren {#enchantment-loss}

Das Aufwerten einer verzauberten Waffe oder einer Rüstung mit Glyphe kann die Verzauberung oder Glyphe entfernen. Bei Stufe L vor der Aufwertung ist die Chance (L − {loss.one}) / L. Bei Stufe {loss.one} und darunter passiert das nie. Stufen über der Tabelle folgen derselben Regel. Beim Umschmieden mit dem {shortSword} bleibt die Verzauberung immer erhalten; beim Umschmieden durch den {blacksmith} kann sie wie bei jeder anderen Aufwertung verloren gehen. Die {enchantScroll} wirkt nur auf Nahkampfwaffen, den {boomerang} und Rüstungen: Sie gibt eine neue Verzauberung oder Glyphe, ohne die Stufe zu ändern.

{table.loss}

## Haltbarkeit {#durability}

Nur aufgewertete Gegenstände nutzen sich ab. Eine Waffe verliert eine Nutzung pro Treffer, eine Rüstung pro erlittenem Treffer, ein Zauberstab pro Schuss und ein Ring pro getragenem Zug. Kennst du die Stufe eines Gegenstands, wirst du gewarnt, wenn er bald kaputtgeht und wenn er kaputtgeht; ein Gegenstand mit unbekannter Stufe warnt gar nicht. Bis zur Reparatur wirkt eine kaputte Waffe, Rüstung oder ein kaputter Zauberstab wie ohne Aufwertungen, die Stärkeanforderung und die maximalen Ladungen eines Zauberstabs bleiben aber wie aufgewertet; ein kaputter Ring wirkt wie ein Ring der ersten Stufe. Die {upgradeScroll} repariert jeden davon. Die {enchantScroll} repariert Nahkampfwaffen, den {boomerang} und Rüstungen. Der {weightstone} repariert eine Nahkampfwaffe oder den {boomerang}, und du musst eine andere Ausbalancierung als die jetzige wählen. Jede weitere Stufe geht um dieselbe Zahl an Nutzungen früher kaputt, bis bei Stufe +{durability.floor} das Minimum erreicht ist. Nutzungen, bis er kaputtgeht:

{table.durability}

## Flüche brechen {#curses}

Eine verfluchte Waffe, Rüstung oder einen verfluchten Ring kannst du nicht mehr ablegen, sobald du den Gegenstand angelegt oder ausgerüstet hast. So brichst du den Fluch:

- Lies eine {removeCurse}. Sie wirkt auf alles, was du trägst, und auf die Gegenstände in deinem Rucksack, aber nicht auf Gegenstände in anderen Taschen.
- Werte den Gegenstand auf. Jede Aufwertung bricht seinen Fluch: die {upgradeScroll}, ein Umschmieden mit dem {shortSword}, ein Verschmelzen oder das Entzaubern mit einem {magicMissile}.
- Wende eine {enchantScroll} auf eine Nahkampfwaffe, den {boomerang} oder eine Rüstung an.
- Trinke aus dem {wellOfHealth}, oder lass dich durch den Gegenstand {ankh} wiederbeleben: Beides befreit alles, was du trägst.
