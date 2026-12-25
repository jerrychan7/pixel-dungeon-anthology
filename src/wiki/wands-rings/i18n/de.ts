import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Alle Ringe',
  looks: 'Aussehen vor der Identifizierung (in jedem Spiel neu gemischt)',
  charges: 'Ladungen',
  recharge: 'Züge pro Ladung',
  mageRecharge: 'Züge pro Ladung (Magier)',
  uses: 'Anwendungen, bis er kaputtgeht',
  wornTurns: 'Getragene Züge, bis er kaputtgeht',
  never: 'Nie',
  melee: 'Nahkampfschaden',
  notSold: 'Läden verkaufen weder Zauberstäbe noch Ringe.',
  share: 'Anteil an zufälligen Zauberstäben',
  onTarget: 'Schaden',
  jump: 'Schaden nach einem Sprung',
  water: 'Schaden im Wasser',
  range: 'Reichweite (Felder)',
  oneTarget: 'Ein Ziel',
  twoTargets: 'Zwei Ziele',
  threeTargets: 'Drei Ziele',
  burning: 'Brennen (Züge)',
  radius: 'Radius (Felder)',
  centerDamage: 'Schaden im Zentrum',
  edgeDamage: 'Schaden am Rand',
  paralysisChance: 'Lähmung im Zentrum',
  poisonTotal: 'Gesamtschaden',
  effectTurns: 'Züge',
  actionTime: 'Anfangsdauer einer Ein-Zug-Aktion',
  sheep: 'Schafe',
  sheepTurns: 'Schafe bleiben (Züge)',
  blinkDistance: 'Entfernung (Felder)',
  reachDistance: 'Reichweite (Felder)',
  accuracy: 'Genauigkeit',
  evasion: 'Ausweichwert',
  actionCost: 'Dauer jeder Aktion',
  regenTurns: 'Züge pro Lebenspunkt',
  hungerRate: 'Hungertempo',
  wake: 'Schlafender Gegner wacht auf (pro Zug)',
  spot: 'Umherziehender Gegner bemerkt dich (pro Zug)',
  noRingOf: '{label}, ohne den Ring: {value}',
  noRing: 'Ohne den Ring: {value}',
  powerBonus: 'Änderung der Zauberstabstufe',
  resist: 'Widerstandschance',
  debuffTime: 'Dauer negativer Effekte',
  seed: 'Samen',
  dew: 'Tautropfen',
  recharging:
    'Auch Zauberstäbe im Rucksack laden sich auf. Beim Magier lädt sich ein Zauberstab umso schneller auf, je höher seine Stufe ist.',
  generatedWand:
    'Ein zufällig erzeugter Zauberstab ist +{a} ({zero}), +{b} ({one}) oder +{c} ({two}).',
  meleeRule: 'Nur der Magier kann einen Zauberstab als Nahkampfwaffe ausrüsten.',
  mergeExample: 'Zum Beispiel ergeben +{a} und +{b} zusammen +{result}.',
  slowness:
    'Je mehr Züge übrig sind, desto langsamer ist das Ziel. Lässt der Effekt nach, wird es wieder schneller; das „halbe Tempo“ in der Beschreibung des Spiels stimmt also nicht genau. Erneutes Feuern verlängert die verbleibende Dauer.',
  amok: 'Erneutes Feuern verlängert die verbleibende Dauer.',
  flock:
    'Schafe sind nicht zu töten, versperren die Sicht und lösen Fallen unter sich aus. Auf engem Raum können es weniger sein.',
  ringBreak: 'Ringe ab +{from} nutzen sich beim Tragen ab. Ein kaputter Ring wirkt wie +{broken}.',
  stackAdd: 'Bei zwei Ringen dieser Art addieren sich die Stufen. Zwei +{one} ergeben {value}.',
  stackSatiety: 'Bei zwei Ringen dieser Art addieren sich die Stufen. Zwei +{one} ergeben {value}.',
  stackMending: 'Bei zwei Ringen dieser Art addieren sich die Stufen. Zwei +{one} ergeben {value}.',
  haste:
    'Zauberstäbe laden sich dadurch pro Zug nicht schneller auf, und auch der Hunger wächst pro Zug nicht schneller.',
  shadows:
    'Die Tabelle gilt für einen Gegner in {distance} Feldern Entfernung, der dich sehen kann und nicht fliegt. Nähere Gegner bemerken dich leichter.',
  elementsSources: 'Quellen, denen du widerstehen kannst:',
  fromAvalanche: 'Im Zentrum; weiter außen geringer',
  missileCharges: 'Ladungen ({wand})',
  missileAt: 'Schaden mit +{base} ({wand})',
  battlemage: 'Bonus ({name})',
  disenchant:
    'Entzaubern (nur wenn aufgewertet): Der {wand} wird zerstört, und ein anderer Zauberstab steigt um eine Stufe. Das dauert {turns}.',
  lightning:
    'Der Blitz springt auf eine zufällige Kreatur neben der getroffenen über und springt weiter, solange es eine neue gibt und noch Schaden übrig ist, jedes Mal schwächer. Das kann auch dich treffen. Kreaturen im Wasser erleiden doppelten Schaden, außer wenn sie fliegen. Ein {ring} kann ihm widerstehen.',
  disintegration:
    'Der Strahl durchdringt alle auf seinem Weg innerhalb der Reichweite, und jede weitere Kreatur macht ihn für alle stärker. Er zerstört Türen und Schilder und drückt hohes Gras platt. Ein {ring} ändert seine Reichweite nicht.',
  firebolt:
    'Er setzt auch das getroffene Feld und brennbare Felder auf dem Weg in Brand. Der Effekt {burning} hält bis zu {turns} an; er kann früher erlöschen, und Wasser löscht ihn.',
  power:
    'Er ändert Schaden, Dauer und Reichweite von Zauberstäben (nicht Ladungen oder Aufladen, nicht den Nahkampfschaden und nicht die Reichweite beim {wand}). Die Wirkung eines Zauberstabs sinkt nie unter +{base}.',
  detection:
    'Beim Anlegen wird einmal gesucht. Bei zwei Ringen zählt nur die höhere positive Stufe, negative Stufen werden addiert.',
  haggler:
    'Beim Kauf im Laden zahlst du {factor} des üblichen Preises; der Erlös beim Verkaufen bleibt gleich. Er kann nicht aufgewertet werden und geht nie kaputt.',
  elements:
    'Widerstand ist keine Immunität: Greift er, richtet ein Treffer mit {amount} Schaden stattdessen {damage} an. Die Spalte zur Dauer betrifft nur Quellen, die diesen Ring berücksichtigen, darunter diese Effekte: {list}. Feste Dauern, etwa die Lähmung beim {avalanche}, bleiben gleich.',
  allWands: 'Alle Zauberstäbe',
  selfCondition: 'Wenn der Effekt dich selbst trifft',
  searchRadius: 'Suchradius in Feldern (Suchen und Gehen)',
  noticeChance: 'Chance je verstecktem Feld beim Gehen, verglichen mit ohne Ring',
  herbalism:
    'Chancen bei jedem Niedertreten von hohem Gras. Ein Ring mit negativer Stufe verhindert beide Funde, ob verflucht oder nicht; ein verfluchter Ring mit positiver Stufe erhöht die Chancen trotzdem. Manche Herausforderungen verhindern die Funde ganz.',
  grassWall: 'Felder mit hohem Gras: Schuss auf eine lange Wand',
  grassTarget: 'Felder mit hohem Gras: Treffer auf eine Kreatur im Freien',
  selfZap:
    'Zielst du auf eine Wand oder etwas anderes direkt neben dir, das du nicht betreten kannst (keine geschlossene Tür), bleibt das Geschoss bei dir stehen. Bei jedem Zauberstab steht, was dann passiert.',
  selfHit: 'Zielst du auf eine angrenzende Wand, trifft es dich.',
  selfLightning:
    'Zielst du auf eine angrenzende Wand, trifft dich der Blitz und kann von dir weiterspringen.',
  selfAvalanche:
    'Zielst du auf eine angrenzende Wand, fallen die Felsen um dich herum und treffen dich.',
  selfRegrowth:
    'Zielst du auf eine angrenzende Wand und stehst auf Boden oder Gras, wächst unter dir hohes Gras und verwurzelt dich.',
  selfTeleport:
    'Zielst du auf eine angrenzende Wand, wirst du an einen zufälligen Ort teleportiert.',
  selfAmok:
    'Zielst du auf eine angrenzende Wand, bekommst du für {turns} den Effekt {vertigo} (nicht Amok).',
  selfFlock: 'Zielst du auf eine angrenzende Wand, erscheinen die Schafe um dich herum.',
  selfBlink: 'Zielst du auf eine angrenzende Wand, bleibst du, wo du bist.',
  selfNothing:
    'Zielst du auf eine angrenzende Wand, passiert nichts, aber eine Ladung wird verbraucht.',
  teleport: 'Aufwertungen ändern nichts an der Wirkung der Teleportation.',
  wandBreak:
    'Nur aufgewertete Zauberstäbe nutzen sich ab. Ein kaputter Zauberstab behält seine Höchstzahl an Ladungen, aber Wirkung, Nahkampfschaden und Aufladetempo beim Magier fallen auf +{base} zurück; die Reichweite beim {wand} bleibt.',
  zapTime:
    'Das Abfeuern dauert {turns}, auch ohne Ladung (dann passiert nichts). Ein Geschoss fliegt über ein leeres Feld hinweg, bis es eine Wand oder etwas trifft, das die Sicht versperrt, etwa eine geschlossene Tür oder hohes Gras. Kreaturen im Weg halten es auf, außer bei diesen: {through}.',
  merge:
    'Verschmelzen: Bei zwei Zauberstäben derselben Art wird der, bei dem du „Verschmelzen“ wählst, verbraucht, und der, den du danach auswählst, erhält die höhere der beiden Stufen plus eins. Restliche Ladungen des verbrauchten gehen verloren. Das dauert {turns}.',
  battlemageRule:
    'Triffst du als {name} mit einem Zauberstab, bekommt er zuerst eine Ladung (wenn der Treffer Schaden verursacht und er nicht voll ist), dann kommt Schaden in Höhe der aktuellen Ladungen dazu. Absorbiert die Rüstung den Treffer und gibt es keine Ladungen, kommt also nichts dazu. Bei vollem Zauberstab gibt es den Zusatzschaden trotzdem, und der Zauberstab nutzt sich etwas ab. Der höchste Zusatzschaden entspricht der Höchstzahl an Ladungen, ist also beim {wand} höher.',
  regrowth:
    'Freier Boden auf dem Weg wird zu Gras. Ist das Feld, auf dem das Geschoss endet, Boden oder Gras, breitet sich von dort hohes Gras aus, und wer darin steht, bekommt den Effekt {roots}. Wie viel wächst, hängt von den Wänden ringsum ab.',
  avalanche:
    'Die Felsen fallen dort, wo das Geschoss endet, und verletzen Kreaturen im Bereich, auch dich. Überlebende werden vielleicht für {turns} gelähmt; weiterer Schaden kann das früher beenden. Je weiter vom Zentrum, desto geringer sind Schaden und Lähmungschance. Alle Fallen im Bereich werden ausgelöst, und hohes Gras wird niedergetreten.',
  blink:
    'Du gelangst so weit wie das Geschoss, höchstens bis zur Entfernung unten. Steht eine Kreatur im Weg, hältst du neben ihr. Bei der Landung kannst du eine Falle auslösen oder in einen Abgrund fallen.',
  reach:
    'Auf den Feldern am Weg werden Fallen ausgelöst und hohes Gras niedergetreten, und offene Türen schließen sich. Die erste Kreatur tauscht den Platz mit dir. Am ersten Haufen Gegenstände ist Schluss: Lose Gegenstände kommen zu dir; Truhen, Grabmale und Gebeine werden aus der Ferne geöffnet; Waren, verschlossene Truhen und Kristalltruhen bleiben unberührt.',
  satiety:
    'Bei +{stop} wächst der Hunger nicht mehr; liegen die addierten Stufen darüber, geht er wieder zurück. Wenn du am Verhungern bist, bewirkt der Ring nichts.',
  gasElectric: 'Giftgas, Blitzfallen',
  ringShare:
    '{haggler} und {thorns} erscheinen nie zufällig. Jeder der anderen {count} Ringe macht {share} der zufälligen Ringe aus.',
  ringLevels:
    'Ein zufällig gefundener Ring ist {goodLevels} ({good}) oder verflucht mit {badLevels} ({bad}). {haggler} und {thorns} sind immer +{fixed}. Die Questbelohnung vom Wicht ({imp}) ist höher, aber verflucht. Einen verfluchten Ring kannst du erst ablegen, wenn der Fluch gebrochen ist, etwa mit diesem Gegenstand: {scroll}. Einen Ring anzulegen dauert {turns}.',
  wandmakerWand:
    'Zauberstäbe, die du beim Stabmacher ({wandmaker}) bekommst, sind eine Stufe höher als zufällige.',
  cursedPrice:
    'Die Preise bei negativen Stufen gelten für einen verfluchten Ring; ist der Fluch gebrochen, bringen diese Ringe beim Verkauf {list}.',
  accuracyNote:
    'Die Zahl ist ein Faktor auf deine Genauigkeit, nicht auf die Trefferchance: siehe {page}.',
  evasionNote:
    'Die Zahl ist ein Faktor auf deinen Ausweichwert, nicht auf die Ausweichchance: siehe {page}.',
  thorns:
    'Nur normale Angriffe werden zurückgeworfen: ein zufälliger Teil des Schadens, der nach deiner Rüstung übrig bleibt, bei einem Treffer von {amount} also {damage}. Nicht zurückgeworfen werden Fernblitz ({shaman}), Geschoss ({warlock}), Blick ({eye}) und Fernangriff ({fist}). Er kann nicht aufgewertet werden und geht nie kaputt.',
  shopkeeper:
    'Der {shopkeeper} verschwindet, sobald ihn Schaden oder ein Effekt erreicht. Vorsicht also mit Zauberstäben, die mehrere Kreaturen treffen.',
  effectNote:
    'Ein {ring} verändert die Intensität der Zauberstab-Effekte, außer bei der Teleportation.',
  poison: 'Gift verursacht in jedem Zug Schaden, gegen Ende weniger.',
  higher: 'Bei +{level}:',
  tableTop: 'Die Tabellen gehen bis +{shown}; höhere Stufen folgen derselben Regel.',
  onlyFirst:
    'Zwei gleiche Ringe addieren sich bei diesen nicht: {power}, {elements} und {herbalism}. Nur einer wirkt, normalerweise der zuerst angelegte. Wird er aufgewertet oder geht kaputt, übernimmt der andere.',
  teleportFails: 'Hier wird nichts teleportiert: {floors} und die letzte Ebene.',
  startsWith: '{hero} beginnt mit einem solchen Ring.',
  startsOnly: '{hero} beginnt mit einem solchen Zauberstab; zufällig erscheint dieser nie.',
  foundRange: 'etwa {min}–{max}%, etwa {vault}% davon im {room}',
  foundSame: 'etwa {max}%, etwa {vault}% davon im {room}',
  meatOnly: 'nur durch {meat}',
} satisfies WikiTranslation<typeof en>;
