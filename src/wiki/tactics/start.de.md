<!-- en: f7bc77697729 -->
## Überraschung und Türen {#surprise}

{rules}

- Ein Monster, das dich nicht bemerkt hat, weicht nicht aus: Dein Angriff trifft immer ([Überraschungsangriff](page:mechanics/combat#surprise)). Das gilt auch für schlafende Monster.
- Eine geschlossene Tür versperrt die Sicht.

{advice}

- Folgt dir ein Monster, warte direkt neben der geschlossenen Tür: Beim Durchgehen hat es dich noch nicht gesehen, also [kann dein Schlag nicht danebengehen](page:mechanics/combat#surprise). Schnelle ({actors.mobs.Crab}, {actors.mobs.Bat}) sehen dich vielleicht zuerst.
- Wirf aus der Entfernung etwas auf ein schlafendes Monster: [Ein Monster, das dich nicht bemerkt hat, weicht nicht aus](page:mechanics/combat#surprise). Außer wenn du einen {items.rings.RingOfShadows} trägst, schwebst oder unsichtbar bist, weckt es das Herangehen sicher; das Aufwachen kostet es einen Zug, du schlägst also trotzdem zuerst zu, aber es kann ausweichen.

## Suchen {#searching}

{rules}

- Versteckte Türen und Fallen sind unsichtbar, bis du sie findest. Suchen findet immer die direkt neben dir; beim Vorbeigehen ist es Glückssache ([Verstecktes bemerken](page:mechanics/levelling#noticing)).

{advice}

- Suche in einer Sackgasse oder an einer langen Wand: [Eine versteckte Tür neben dir wird immer gefunden](page:mechanics/levelling#noticing).

## Ausruhen {#resting}

{rules}

- Du gewinnst alle {regen} Züge einen Lebenspunkt zurück, [aber nicht, solange du am Verhungern bist](page:mechanics/hunger#regeneration).
- Das Ausruhen dauert, bis die Gesundheit voll ist; ein neuer Gegner, Schaden oder das Verhungern beenden es.
- Getötete Monster werden [nach und nach ersetzt](page:floors).

{advice}

- Ruh dich nach einem Kampf aus, bevor du die nächste Tür öffnest, wenn du nicht am Verhungern bist: [Die Gesundheit kommt mit der Zeit zurück](page:mechanics/hunger#regeneration).
- Ruh dich nicht länger als nötig aus: Die Zeit vergeht, [der Hunger wächst](page:mechanics/hunger#growth), und Essen ist knapp.
- Eine {items.food.Food} reicht etwa {food.turns} Züge, genug, um nur {food.heal} Lebenspunkte [zurückzugewinnen](page:mechanics/hunger#regeneration): Bei großem Verlust nutze Heilung.

## Essen {#food}

{rules}

- Eine {items.food.Food} nimmt {food.energy} Hunger weg. Beim Wert {hungry} bist du hungrig; beim Wert {starving} bist du am Verhungern und verlierst Gesundheit ([Phasen](page:mechanics/hunger#stages)).
- Boss-Ebenen, die Ebene des letzten Ladens und die unterste Ebene bekommen kein Essen; jede andere Ebene bekommt eines ([woher Essen kommt](page:mechanics/hunger#food-sources)).

{advice}

- Iss, wenn du hungrig bist, nicht vorher: [Der Hunger kann nicht unter null sinken](page:mechanics/hunger#food), wer früh isst, verschwendet also etwas.
- Iss, bevor du am Verhungern bist: Ein verhungernder Held [regeneriert sich nicht und verliert Gesundheit](page:mechanics/hunger#stages).
- Lauf nicht zwischen Ebenen hin und her: [Jeder Gang über eine Treppe erhöht den Hunger](page:mechanics/hunger#other-changes).

## Unbekannte Tränke probieren {#testing-potions}

{rules}

- Diese Tränke verletzen den Trinkenden oder halten ihn fest: {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame} und {items.potions.PotionOfParalyticGas}. Sind sie bekannt, fragt das Spiel nach, bevor du einen trinkst.
- Manche identifizierst du durch Werfen ([wie Tränke identifiziert werden](page:mechanics/identification#potions)).
- Giftgas verursacht [auf tieferen Ebenen mehr Schaden](page:floors).

{advice}

- Lies die Schriftrollen, die du lesen willst, bevor du Tränke probierst: Ein {items.potions.PotionOfLiquidFlame} [kann Schriftrollen in deinem Rucksack verbrennen](entry:actors.buffs.Burning).
- Trinke, wenn kein Monster in der Nähe ist, im Wasser stehend oder direkt daneben: [Wasser löscht Feuer](entry:actors.buffs.Burning).
- Auch eine Tür in der Nähe hilft: Ist es Giftgas, geh hinaus; eine geschlossene Tür [hält Gas zurück](page:floors). Kannst du nicht beides haben, wähle das Wasser.
- Solange du gelähmt bist, kannst du dich nicht bewegen und [weichst schlechter aus](page:mechanics/combat#accuracy-evasion).
- Probiere keine Tränke oder Schriftrollen vor dem {actors.mobs.npcs.Shopkeeper}: [Er geht mit seinen Waren](entry:actors.mobs.npcs.Shopkeeper).
- Trinke den {items.potions.PotionOfStrength}, sobald du ihn kennst: [Die Stärke bleibt dauerhaft](entry:items.potions.PotionOfStrength).
- Probiere Tränke früh: [Giftgas schadet weiter unten mehr](page:floors).
- Werfen ist sicherer, aber [so werden nur manche Arten identifiziert](page:mechanics/identification#potions), und ein geworfener {items.potions.PotionOfStrength} ist verloren.

## Unbekannte Schriftrollen {#testing-scrolls}

{rules}

- Das Lesen einer Schriftrolle identifiziert sie. Bei Schriftrollen, die auf einen Gegenstand wirken, wählst du einen, den du trägst oder im Gepäck hast ([wie Schriftrollen identifiziert werden](page:mechanics/identification#scrolls)).
- Die {items.scrolls.ScrollOfChallenge} lockt jedes Monster der Ebene zu dir; die {items.scrolls.ScrollOfTeleportation} versetzt dich an eine andere Stelle der Ebene.
- Unter [Blindheit](entry:actors.buffs.Blindness) kannst du nicht lesen.

{advice}

- Habe beim Lesen nicht identifizierte Ausrüstung dabei oder solche, die du aufwerten willst: [Eine Schriftrolle, die einen Gegenstand verlangt](page:mechanics/identification#scrolls), nützt nur mit einem.
- Räume zuerst die Monster in der Nähe weg: Die {items.scrolls.ScrollOfChallenge} [ruft die ganze Ebene](entry:items.scrolls.ScrollOfChallenge).

## Verfluchte Ausrüstung {#curses}

{rules}

- Verfluchte Waffen, Rüstungen und Ringe [kannst du nicht ablegen](page:mechanics/identification#cursed). Ein Teil der zufällig erzeugten Ausrüstung ist verflucht ([Stufen gefundener Gegenstände](page:mechanics/identification#found-levels)).

{advice}

- Hat es keine Eile, lege keine nicht identifizierte Ausrüstung an: [Ein Fluch, den du erst beim Tragen entdeckst, hält sie an dir fest](page:mechanics/identification#cursed).
- Steckst du mit einem verfluchten Gegenstand fest, nutze zuerst die {items.scrolls.ScrollOfRemoveCurse}. Die {items.scrolls.ScrollOfUpgrade} [befreit dich auch](page:mechanics/identification#cursed), aber davon gibt es wenige: Das lohnt sich nur bei Ausrüstung, die du behalten willst.

## Schlüssel und Spezialräume {#rooms}

{rules}

- Der {items.keys.IronKey} für einen verschlossenen Raum wird auf derselben Ebene erzeugt.
- Eine Ebene mit einem dieser Räume: {rooms.STORAGE}, {rooms.TRAPS} oder {rooms.POOL}, bekommt auch den passenden Trank: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} oder {items.potions.PotionOfInvisibility}.

{advice}

- Stehst du vor einer verschlossenen Tür, suche den Schlüssel auf dieser Ebene: [Er ist hier](entry:items.keys.IronKey).
- Auf einer Ebene mit einem dieser drei Räume wirf dort gefundene unbekannte Tränke nicht weg und trinke sie nicht hastig: [Der für den Raum nötige ist darunter](entry:items.potions.PotionOfLiquidFlame).
- Bekämpfe den {actors.mobs.Piranha} nicht von der Tür aus: Das erste Feld drinnen ist Wasser, und dort kann er dich beißen. Lege etwas in die Tür, damit sie offen bleibt, geh ein Feld zurück und wirf: [Er kann das Wasser nicht verlassen](entry:actors.mobs.Piranha).

## Wohin mit den Schriftrollen zum Aufwerten? {#upgrading}

{rules}

- Wie viele Exemplare der {items.scrolls.ScrollOfUpgrade} die erste Region gibt, ist nicht fest ([wie viele erscheinen](entry:items.scrolls.ScrollOfUpgrade)).
- Aufwerten senkt die Stärke, die eine Waffe oder Rüstung verlangt; je höher der Rang einer Waffe, desto mehr Höchstschaden bringt jede Stufe ([Aufwerten](page:mechanics/levelling#upgrading)).
- Aufgewertete Ausrüstung [nutzt sich ab](page:mechanics/levelling#durability); eine weitere Aufwertung repariert sie.
- Ab +{enchant.lose} [kann das Aufwerten die Magie entfernen](page:mechanics/levelling#enchantment-loss), wenn eine Waffe verzaubert ist oder eine Rüstung eine Glyphe hat.

{advice}

- Stecke Schriftrollen in hochrangige Ausrüstung, die du behalten willst: [Jede Stufe bringt ihr mehr](page:mechanics/levelling#upgrading). Der Preis: [Je höher die Stufe, desto schneller nutzt sie sich ab](page:mechanics/levelling#durability).
- Bei Ausrüstung, für die deine Stärke nicht reicht, helfen Aufwertungen: [Jede Stufe senkt die Stärkeanforderung](page:mechanics/levelling#upgrading).
- Hebst du eine auf, nutze sie, bevor die Ausrüstung kaputtgeht: [Eine Aufwertung stellt die Haltbarkeit wieder her](page:mechanics/levelling#durability), aber kaputte Ausrüstung repariert sie nur und [fügt keine Stufe hinzu](entry:items.scrolls.ScrollOfUpgrade).
- Andere Wege: Umschmieden mit einem aufgewerteten {items.weapon.melee.ShortSword}, Verschmelzen von [Zauberstäben](page:wands) und das [Umschmieden](entry:actors.mobs.npcs.Blacksmith) beim {actors.mobs.npcs.Blacksmith} (hebe zwei Gegenstände derselben Art auf).

## Gräber, Gebeine, Truhen, Statuen {#dangers}

{rules}

- Öffnest du ein Grabmal, erscheint auf den freien Feldern über, unter und neben dir jeweils ein {actors.mobs.Wraith}; manche Truhen sind ein {actors.mobs.Mimic}.

{advice}

- Lass Grabmale zu, bis ein Zauberstab für jeden {actors.mobs.Wraith} eine Ladung hat, und öffne sie dort, wo wenige Felder um dich frei sind: [Zauberstäbe würfeln nicht auf Treffer](page:mechanics/combat#attack-order), im Nahkampf triffst du diese Gegner selten.
- Merke dir die nächste Tür, bevor du Gebeine durchsuchst: Ein verfluchter Gegenstand darin [ruft](page:mechanics/identification#cursed) einen {actors.mobs.Wraith} herbei. Geh hinaus, warte direkt neben der Tür, und dein Schlag, während er hereinkommt, [kann nicht danebengehen](page:mechanics/combat#surprise).
- Bist du verletzt, lass Truhen zu: [Eine könnte ein Mimik sein](entry:actors.mobs.Mimic).
- Lass die {actors.mobs.Statue} in Ruhe, bis du bereit bist: [Sie bewegt sich nicht, bis sie Schaden nimmt](entry:actors.mobs.Statue), aber auch das Lesen der {items.scrolls.ScrollOfTerror} oder {items.scrolls.ScrollOfLullaby}, während sie in Sicht ist, setzt sie in Bewegung.
- Bist du verletzt, bleib vom Feuer in diesem Raum weg: {rooms.ALTAR}. [Es lockt Monster an](entry:rooms.ALTAR).

## Tauflasche und Weg nach oben {#dew-vial}

{rules}

- Nur eine volle {items.DewVial} wird automatisch getrunken, wenn deine Gesundheit aufgebraucht ist. Je voller sie ist, desto mehr heilt jeder Anteil.
- Ist deine Gesundheit voll, kommt ein {items.Dewdrop}, über den du gehst, in die Flasche.
- Verlassene Ebenen bleiben gespeichert, wie sie waren, mit allem, was auf dem Boden liegt.

{advice}

- Sammle Tau, wenn deine Gesundheit voll ist, und behalte eine fast volle Flasche: [Nur eine volle rettet dir das Leben](entry:items.DewVial).
- Lass liegen, was du noch nicht tragen oder nutzen kannst, und komm später zurück: Ebenen bleiben, wie du sie verlassen hast, nur [erhöhen Treppen den Hunger](page:mechanics/hunger#other-changes).
