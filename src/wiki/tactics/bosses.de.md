<!-- en: 32f80fce0698 -->
## Was gegen Bosse wirkt {#what-works}

Die Tabelle vergleicht nur Lähmung, Terror, Wiegenlied, Gift, Feuer und Giftgas; was eine Zeile nicht nennt, wirkt.

{table.works}

Terror hält diese Bosse eine Weile vom Angreifen ab: {actors.mobs.Goo}, {actors.mobs.Tengu} und {actors.mobs.King}. Das ist eine Gelegenheit, einen Trank zu trinken. Das Wiegenlied hilft wenig: Neben dir wachen sie bald auf.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Sobald er sich bewegt, ist die Treppe nach oben überflutet, bis er stirbt. Im Wasser gewinnt er {goo.heal} Lebenspunkte pro Zug zurück.
- Phase: Vor einem Angriff kann er sich {goo.pumpTurns} Züge lang aufblähen („!!!“); der Angriff nach dem Aufblähen reicht {goo.reach} Felder weit.
- Seine Treffer können dich mit [Schleim](entry:actors.buffs.Ooze) bedecken.

{advice}

- Wirf zuerst aus der Entfernung, während er schläft: [Er kann nicht ausweichen, bevor er dich bemerkt](page:mechanics/combat#surprise). Außer wenn du einen {items.rings.RingOfShadows} trägst, schwebst oder unsichtbar bist, weckt ihn das Herangehen immer.
- Bei „!!!“ geh auf mindestens {goo.away} Felder Abstand zu ihm: [In dem Moment, in dem er einen Schritt machen muss, ist das Aufblähen verloren](entry:actors.mobs.Goo). Kommst du nicht so weit, bleib und schlag weiter zu.
- Locke ihn auf trockenen Boden: [Wasser heilt ihn](entry:actors.mobs.Goo).
- Der Schleim an dir vergeht nicht von selbst: Geh ins Wasser, um [ihn abzuwaschen](entry:actors.buffs.Ooze), und locke den Boss dann wieder weg.
- Der {items.potions.PotionOfLiquidFlame} wirkt: [Er ist gegen Feuer nicht immun](entry:actors.mobs.Goo), aber [Wasser löscht Feuer](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Er trifft aus jeder Entfernung entlang einer freien geraden Linie; sieht er dich, kann dich aber nicht treffen, teleportiert er sich.
- Phase: Ab seinem Angriff Nummer {tengu.attacks} teleportiert er sich weg, statt anzugreifen, wenn er angrenzend steht, und zählt dann von vorn. Jede Teleportation kann Boden in der Arena in sichtbare Giftpfeil-Fallen verwandeln. Die Felder an den Wänden ändern sich nie.
- Die Tür zur Arena ist verschlossen; der {items.keys.IronKey} liegt in einer Truhe im Raum davor.

{advice}

- Hol zuerst den Schlüssel: [Seine Truhe steht im Raum davor](entry:items.keys.IronKey).
- Mach keine Umwege um Fallen: [Neue sind sichtbar](entry:actors.mobs.Tengu), und wenn du ein entferntes Feld antippst, geht der Held um sie herum; jeder zusätzliche Schritt bringt dir einen weiteren Treffer.
- Hast du nur Nahkampf, geh einfach heran: [Entfernung hindert ihn nicht daran, dich zu treffen](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- Er setzt jeden Zug Giftgas dort frei, wo er steht.
- Phase: Nur wenn er geht, fallen Steine (sie können lähmen, wer neben ihm steht), und tritt er auf eine inaktive Falle, repariert er sich.
- Der Eingang schließt sich hinter dir, bis er stirbt.

{advice}

- Bleib neben ihm und weich nicht zurück: [Angrenzend geht er nicht](entry:actors.mobs.DM300); trittst du weg, folgt er dir, lässt Steine fallen und repariert sich.
- Nimm Heilung mit und trinke sie an Ort und Stelle, statt zum Erholen wegzugehen: [Er setzt jeden Zug mehr Gas frei](entry:actors.mobs.DM300).
- Greif aus der Ferne an, während er herankommt, dann kämpfe im Nahkampf. [Lähmung wirkt](page:tactics/bosses#what-works): Wirf den {items.potions.PotionOfParalyticGas} von weitem, greif aus der Ferne an, solange er gelähmt ist, und bleib aus dem Gas heraus.
- Setze keinen Terror gegen ihn ein: Er läuft weg, und auf einer inaktiven Falle [repariert er sich](entry:actors.mobs.DM300).
- Trinkst du den {items.potions.PotionOfPurity}, [schützt er dich {purity.turns} Züge lang vor Giftgas und Lähmung](entry:actors.buffs.GasesImmunity), gut, um den Kampf im Nahkampf zu Ende zu bringen.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Seine Rüstung ist schwer. Solange ihm Diener fehlen, geht er zu einem Podest und beschwört dort, statt anzugreifen, neue Diener ({actors.mobs.King.Undead}); die beiden Podeste wechseln sich ab.
- Phase: Je weniger Gesundheit er hat, desto mehr Diener kann es gleichzeitig geben ([Tabelle](entry:actors.mobs.King)).

{advice}

- Während er zu einem Podest geht, greift er nicht an, also folge ihm und schlag zu: [Fehlen ihm Diener, geht er beschwören](entry:actors.mobs.King).
- Töte nicht zuerst die Diener: [Er beschwört nur neue](entry:actors.mobs.King).
- Nimm Zauberstäbe, wenn du welche hast: [Ein Zauberstab würfelt nicht auf Treffer, und Rüstung verringert seinen Schaden nicht](page:mechanics/combat#attack-order).
- Lass dich nicht von den Dienern umzingeln: Ihre Treffer können [lähmen](entry:actors.mobs.King.Undead).
- Die Diener überleben ihn und greifen weiter an: Du kannst einfach gehen, denn sie zu töten [gibt keine Erfahrung](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Sobald du die Treppe verlässt, erscheint er mit zwei Fäusten, und die Treppe verschwindet. Er bewegt sich nicht und greift nicht an.
- Phase: Solange die Fäuste leben, nimmt er viel weniger Schaden ([Anteile](entry:actors.mobs.Yog)). Tötest du ihn, sterben die Fäuste.
- Ein Treffer im Nahkampf oder mit einer Fernkampfwaffe lässt neben ihm eine neue {actors.mobs.Yog.Larva} entstehen.
- Die {actors.mobs.Yog.RottingFist} heilt im Wasser; die {actors.mobs.Yog.BurningFist} greift aus der Entfernung an und setzt ihre Umgebung in Brand.

{advice}

- Töte die Fäuste vor dem Körper: [Treffer auf den Körper sind größtenteils verschwendet, solange sie leben](entry:actors.mobs.Yog).
- Nimm gegen den Körper Zauberstäbe: [Nur Treffer im Nahkampf und mit Fernkampfwaffen erzeugen Larven](entry:actors.mobs.Yog.Larva).
- Locke die {actors.mobs.Yog.RottingFist} auf trockenen Boden: [Wasser heilt sie](entry:actors.mobs.Yog.RottingFist).
- Mit Zauberstab oder Würfen bekämpfe die {actors.mobs.Yog.BurningFist} aus der Entfernung: [Ihr Fernangriff dauert doppelt so lange](entry:actors.mobs.Yog.BurningFist). Heranzugehen lohnt sich nur in sehr schwerer Rüstung.
- Wasser hilft nicht, solange du neben ihr stehst, denn sie entzündet den Boden jeden Zug neu: Geh weg und dann [ins Wasser](entry:actors.buffs.Burning).
- Geh nicht mitten im Kampf zum Titelbildschirm und lade neu: [Ein aus dem Original beibehaltener Fehler macht den Körper zäher](entry:actors.mobs.Yog). Musst du aufhören, schließe die ganze Seite und öffne sie wieder.
