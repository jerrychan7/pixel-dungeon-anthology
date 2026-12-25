<!-- en: 8a37b421b978 -->
## Ablauf eines Angriffs {#attack-order}

Nahkampfangriffe und Würfe laufen beide so ab:

- Auf Treffer würfeln. Ein Fehlschlag beendet den Angriff.
- Die Rüstung des Ziels würfeln: wie viel sie diesmal absorbiert.
- Den Schaden des Angreifers würfeln und den absorbierten Betrag abziehen, wobei nicht weniger als null übrig bleibt.
- Die Extras des Angreifers: die Verzauberung der Waffe, der Kombi-Zusatzschaden ({gladiator}), die Ladungen des Zauberstabs ({battlemageName}) und so weiter.
- Die Effekte beim Ziel: der Zusatzschaden gegen ein Monster, das den Angreifer noch nicht bemerkt hat ({assassinName}); wird der Held getroffen, {ringThorns}, {earthroot} und die Glyphe der Rüstung.
- Widerstand oder Immunität gegen diese Quelle verringert den Schaden, dann geht Gesundheit verloren.

Zauberstäbe würfeln nicht auf Treffer, und Rüstung verringert ihren Schaden nicht.

## Triffst du? {#hit-chance}

Jede Seite wählt eine Zufallszahl zwischen null und der eigenen Genauigkeit (oder dem eigenen Ausweichwert). Der Angriff trifft, wenn die Zahl des Angreifers nicht kleiner ist als die des Verteidigers.

| Ausweichwert im Verhältnis zur Genauigkeit | Normaler Angriff | Magischer Angriff |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Die Formel mit der Genauigkeit A und dem Ausweichwert D:

- Ist A mindestens so groß wie D, ist die Trefferchance 1 − D ÷ (2 × A). Beispiel: Genauigkeit {ex.hit.attack} gegen Ausweichwert {ex.hit.defense} trifft mit einer Chance von {ex.hit.chance}.
- Ist A kleiner als D, ist die Trefferchance A ÷ (2 × D). Beispiel: Genauigkeit {ex.hit.attack} gegen Ausweichwert {ex.miss.defense} ergibt {ex.miss.chance}; als magischer Angriff {ex.miss.magic}.

Bei magischen Angriffen von Monstern gilt für die Zahl des Angreifers {magicFactor}. Dazu zählen der Blick ({eye}, auch angrenzend) sowie aus der Entfernung der Blitz ({shaman}), der Schattenblitz ({warlock}) und der Angriff ({burningFist}); diese drei greifen angrenzend normal an. Rüstung verringert den Schaden magischer Angriffe nicht, und {ringThorns}, {earthroot} und Glyphen wirken nicht auf sie.

Deine Trefferchance gegen jedes Monster und seine gegen dich stehen auf der [Monsterseite](page:monsters).

## Überraschungsangriffe {#surprise}

Hat ein Monster dich in seinem letzten Zug nicht bemerkt, zählt sein Ausweichwert als null und du triffst immer. Das gilt für schlafende Monster, für Monster, die dich hinter einer Tür oder Ecke nicht sehen konnten, und für Angriffe, die du unter dem Effekt {invisibility} machst. Ein Treffer lässt es dich nicht sofort bemerken: Es muss erst an die Reihe kommen. Ein Monster unter dem Effekt {paralysis} oder {frost} hat ebenfalls den Ausweichwert null. Diese Monster bemerken dich, sobald sie erscheinen: {mimic} und {wraith}.

{assassinName} verursacht zusätzlichen Schaden an einem Monster, das ihn noch nicht bemerkt hat. Mit Schaden ist hier gemeint, was nach Abzug der Rüstung und mit den Extras des Angreifers übrig ist. Der Zusatz ist eine Zahl von eins bis zu eins weniger als dieser Schaden, zum Beispiel {assassin.extra} bei {assassin.damage} Schaden; bei sehr kleinem Schaden ist er {assassin.small}, auch wenn die Rüstung alles absorbiert hat. Diese Monster bekommen den Zusatz nicht: {exempt}.

{yog} selbst gilt immer so, als hätte er dich nicht bemerkt: Jeder Angriff auf ihn trifft.

## Genauigkeit und Ausweichwert {#accuracy-evasion}

Ein Held der ersten Stufe hat Genauigkeit {hero.accuracy} und Ausweichwert {hero.evasion} und bekommt mit jeder Stufe {level.accuracy} und {level.evasion} dazu. Beispiel: Auf Heldenstufe {ex.level} ist die Genauigkeit {ex.levelAccuracy}.

Zuerst wird addiert: Trägt dein Held der Klasse {rogue} eine Rüstung und hat überschüssige Stärke, bekommt er für jeden überschüssigen Punkt {rogueEvasion} Ausweichwert. Dann wird mit den folgenden Werten multipliziert und abgerundet:

- Jede Stufe beim {ringAccuracy}: Genauigkeit {ring.accuracy}. Jede Stufe beim {ringEvasion}: Ausweichwert {ring.evasion}. Die Stufen werden miteinander multipliziert, zum Beispiel ergibt ein Ring der Zielgenauigkeit +{ex.ringLevel} {ex.ringTwice}.
- Die eigene Genauigkeit jeder Waffe steht auf der [Waffenseite](page:weapons). Bei einer Waffe, die mit einem {weightstone} auf Genauigkeit ausbalanciert ist, wird die Genauigkeit noch einmal multipliziert: {imbue.accuracy}.
- Wurf auf einen angrenzenden Gegner: Genauigkeit {adjacentThrow}.
- Wirft der {warrior}, zählt die Stärkeanforderung für die Genauigkeit um {warrior.throw} höher. Wirft die {huntress}, zählt sie für Genauigkeit und Geschwindigkeit um {huntress.throw} niedriger.
- Solange du unter dem Effekt {paralysis} stehst: Ausweichwert {paralysed}.
- {freerunnerName}, der nicht am Verhungern ist, genug Stärke für die getragene Rüstung hat und gerade mitten in einer Handlung wie dem Gehen ist: Ausweichwert {freerunner.evasion}.

Rechenbeispiele:

- Ein Held auf Heldenstufe {ex.level} mit einem Ring der Zielgenauigkeit +{ex.ringLevel} hat die Genauigkeit {ex.ringAccuracy}.
- Ein Held der ersten Stufe (Klasse {rogue}) mit {ex.rogueSpare} Punkten überschüssiger Stärke bei der Rüstung und einem Ring des Ausweichens der ersten Stufe hat den Ausweichwert {ex.rogueEvasion}.

## Rüstung {#armor}

Jedes Mal, wenn du getroffen wirst, absorbiert die Rüstung eine ganze Zahl von null bis zu ihrem Rüstungswert, jede gleich wahrscheinlich. Rüstungswert = Rang × ({armor.tier} + Aufwertungsstufe, plus {armor.glyph} mit einer Glyphe). Beispiel: {plate} +{ex.plate.level} mit Glyphe, Rang {ex.plate.tier}, hat den Rüstungswert {ex.plate.value}. Eine kaputte Rüstung zählt als nicht aufgewertet. Der Effekt {barkskin} erhöht den Rüstungswert.

Die Rüstung der Monster wird genauso gewürfelt. Die Würfe der Unterklasse {sniper} ignorieren die Rüstung des Ziels.

Rüstung absorbiert keinen Schaden, der kein Treffer ist: Gase, Verbrennen, Gift, Hunger und Ähnliches. Drei Ausnahmen verwenden den Rüstungswert trotzdem:

- Die Fesselfalle: Die Intensität der Blutung wird um eine Zahl von null bis zum halben Rüstungswert verringert.
- Die Explosion durch den Gegenstand {bomb}: Der Schaden wird um eine Zahl von null bis unter den Rüstungswert verringert.
- Die Explosion beim Tod dieses Monsters: {skeleton}. Der Schaden wird um eine Zahl von null bis zum halben Rüstungswert verringert.

## Dein Schaden {#damage}

- Ohne Waffe: immer {unarmed.weak}, solange die Stärke höchstens {unarmed.threshold} ist; bei Stärke {unarmed.strength} sind es {unarmed.strong}.
- Mit einer Waffe: zwischen Mindest- und Höchstschaden der Waffe, mittlere Werte häufiger als die Randwerte. Siehe die [Waffenseite](page:weapons).
- Hast du überschüssige Stärke, also mehr, als die Waffe braucht, kommt eine Zahl von null bis zur Zahl der überschüssigen Punkte dazu. Die {huntress} bekommt das nur beim Werfen, andere Klassen nur im Nahkampf.
- Unter dem Effekt {fury} gilt für den gewürfelten Schaden {fury.factor} (abgerundet), und die Rüstung wird danach abgezogen. Beispiel: {ex.rolled} gewürfelt und {ex.blocked} absorbiert ergibt normalerweise {ex.plain} Schaden und mit diesem Effekt {ex.furious}. {berserkerName} bekommt den Effekt, wenn er aus beliebigem Grund Gesundheit verliert und danach höchstens {fury.health} der maximalen Gesundheit übrig hat; der Effekt endet, wenn die Gesundheit wieder darüber liegt.
- {battlemageName} addiert bei einem Treffer mit einem Zauberstab dessen aktuelle Ladungen. Verursacht der Treffer Schaden und ist der Zauberstab nicht voll, wird zuerst eine Ladung wiederhergestellt; ein voller Zauberstab verliert stattdessen zusätzliche Haltbarkeit. Beispiel: Ein voller {missileWand} mit {mage.charges} Ladungen addiert {mage.extra}.
- {gladiator} verursacht zusätzlichen Schaden, wenn er wiederholt mit einer Nahkampfwaffe trifft: siehe die Kombi-Tabelle unten.

### Kombi-Tabelle {#combo}

{gladiator} bekommt ab Treffer {combo.from} zusätzlichen Schaden, wenn er wiederholt mit einer Nahkampfwaffe trifft. Vergehen bis zum nächsten Treffer mehr Züge als in der Tabelle, beginnt die Zählung von vorn.

| Treffer | Zusatzschaden | Höchstzahl Züge bis zum nächsten |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Jeder weitere Treffer gibt {combo.step} mehr und erlaubt {combo.shrink} Züge weniger. Beispiel: {ex.combo.damage} Schaden bei Treffer {combo.last} ergeben {ex.combo.extra} zusätzlich. Mit einem Treffer pro Zug endet die Kombi bei Treffer {combo.last}; mit Waffen, die mehr als {combo.window1} Züge pro Treffer brauchen, gibt es keine Kombi.

## Zu wenig Stärke {#low-strength}

Zähle, um wie viele Punkte die Stärkeanforderung eines Gegenstands über deiner Stärke liegt; jeder Punkt wird mit den anderen multipliziert. Waffe und Rüstung werden getrennt gezählt.

| Fehlende Punkte | Waffe: verbleibende Genauigkeit | Waffe: Angriffszeit |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Fehlende Punkte | Rüstung: verbleibender Ausweichwert | Rüstung: Gehzeit |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Beispiel: Ein Held der ersten Stufe, dem zwei Punkte fehlen, hat die Genauigkeit {ex.shortAccuracy}. Zu wenig Stärke senkt weder den Waffenschaden noch den Rüstungswert.

## Angriffstempo {#attack-speed}

Ein Angriff dauert so lange wie bei der Waffe angegeben (ohne Waffe einen Zug, siehe die [Waffenseite](page:weapons)), multipliziert mit:

- Dem Abzug für zu wenig Stärke (oben).
- Bei einer auf Tempo ausbalancierten Waffe: {imbue.speed}.
- Hat {berserkerName} mindestens {berserker.from} Kreaturen in den acht Feldern um sich, zieht jede von ihnen {berserker.share} von der Angriffszeit im Nahkampf ab, ob Freund oder Gegner. Mit zweien ist die Zeit {berserker.two}, mit allen acht Feldern besetzt {berserker.eight}.
- Jede Stufe beim {ringHaste} macht alles, was du tust, {ring.haste} so schnell.
- Solange du unter dem Effekt {slowName} stehst, wird die Zeit mit (1 + verbleibende Züge ÷ {slow.divisor}) multipliziert: {slow.factor} bei {slow.turns} verbleibenden Zügen, {slow.halfFactor} bei {slow.half}.
- Ein Treffer durch einen Wurf markiert das Ziel, wenn du {sniper} oder {battlemageName} bist; der nächste Wurf auf dieses Ziel dauert {sniperMark} so lange. Die Markierung hält nur {markLasts} der üblichen Angriffszeit der Waffe, wirf also gleich noch einmal.

Beispiel: Ein {spear} braucht {ex.spear.fit} Züge pro Treffer bei genug Stärke und {ex.spear.short}, wenn ein Punkt fehlt.

Der Effekt {crippleName} betrifft nur das Gehen (Zeit {cripple}), nicht das Angreifen. {freerunnerName}, der nicht am Verhungern ist und genug Stärke für die getragene Rüstung hat, läuft mit Geschwindigkeit {freerunner.speed}.
