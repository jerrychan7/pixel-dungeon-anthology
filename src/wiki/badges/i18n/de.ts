import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Diese Seite zeigt, wie du jedes Abzeichen verdienst.',
  spoilerChallenges:
    'Diese Seite zeigt, was jede Herausforderung ändert und wie die Punktzahl berechnet wird.',
  intro:
    'Jedes verdiente Abzeichen bleibt für alle späteren Spiele erhalten. Die Zähler hinter den meisten Abzeichen beginnen in jedem neuen Spiel wieder bei null.',
  listTitle: 'So blendet die Abzeichenliste Abzeichen aus',
  listRule:
    'Die Liste im Spiel zeigt aus jeder Gruppe nur das beste: bei einem gestuften Abzeichen die höchste Stufe; das letzte der Boss-Abzeichen; das Abzeichen für alle vier Todesursachen statt der einzelnen; das Abzeichen für alle Gegenstände statt der vier Identifizierungsabzeichen; unter „Sieg“ jedes andere Abzeichen statt des ersten Amulett-Abzeichens; das Abzeichen für alle Unterklassen statt dem für alle Klassen. Ausgeblendete Abzeichen sind trotzdem verdient.',
  unlocks: 'Was Abzeichen freischalten',
  unlockNeeds: '{what}: benötigt {badge}',
  colon: ': ',
  unlockHuntress: 'die Klasse {name}',
  unlockTome:
    'Sobald eine Klasse ein {tome} vom Boden aufgehoben hat (auch bei vollem Rucksack zählt das), beginnen ihre späteren Spiele mit einem. Erreichst du dann {boss}, ohne eine Unterklasse gewählt zu haben, hinterlässt er kein zweites.',
  run: 'in einem Spiel',
  across: 'über alle Spiele',
  groupGrowth: 'Heldenstufe, Stärke, Gegenstände',
  groupKills: 'Kampf',
  groupBosses: 'Bosse',
  groupCollect: 'Sammeln und Identifizieren',
  groupDeaths: 'Tode',
  groupVictory: 'Sieg',
  groupGames: 'Anzahl der Spiele',
  level: 'Der Held erreicht die unten genannte Stufe.',
  strength:
    'Die Grundstärke erreicht den unten genannten Wert, nachdem du einen dieser Tränke getrunken hast: {a} oder {b}. Der Effekt Geschwächt senkt sie für diese Abzeichen nicht.',
  itemLevel:
    'Du hast einen Gegenstand, dessen Stufe du kennst und der die unten genannte Stufe erreicht. Geprüft wird, wenn du ihn aufhebst, identifizierst oder aufwertest.',
  monsters:
    'So viele feindliche Monster sterben in einem Spiel. Tode durch Fallen oder andere Ursachen zählen, solange du lebst.',
  piranhas: 'Getötet in einem Spiel: {n} × {piranha}.',
  night:
    '{n} Tötungen in der Nacht in Folge. Eine Ebene zählt als Nacht, wenn du sie vor {hour} Uhr Ortszeit betreten hast; öffnest du einen Spielstand erneut, wird dies nach der dann geltenden Zeit neu beurteilt. Eine Tötung auf einer Ebene, die nicht als Nacht zählt, setzt die Zählung zurück.',
  noKill:
    'Vom ersten Erreichen einer Ebene bis zum ersten Erreichen der nächsttieferen stirbt nirgends im Dungeon ein feindliches Monster; du erhältst das Abzeichen, wenn du die Treppe nach unten nimmst. Kommst du durch einen Sturz an oder gehst du von Ebene {shop} zur nächsten, gibt es sofort nichts, aber bis du eine neue, tiefere Ebene erreichst, bekommst du es noch, wenn du hinaufsteigst und wieder die Treppe nach unten nimmst. Boss-Ebenen zählen nicht. Schließt und öffnest du das Spiel neu, verfallen eine bereits verdiente Gelegenheit und auch der laufende Abschnitt.',
  combo:
    'Erreiche als {gladiator} eine Kombi aus {n} Treffern mit einer Nahkampfwaffe. Bloße Hände und Fernkampfwaffen zählen nicht.',
  grim: 'Triff mit einer Waffe, die die Verzauberung {death} trägt, und töte das Ziel durch deren sofortigen Tod.',
  rare: 'Töte jedes dieser seltenen Monster mindestens einmal, egal in welchen Spielen. Eines, das in einen Abgrund fällt, zählt für die Gesamtzahl der Monster, aber nicht hier. Es sind:',
  boss: 'Töte den {boss} ({floor}).',
  bossClasses: 'Töte den {boss} einmal mit jeder der vier Klassen.',
  bossSubclasses:
    'Töte den {boss} einmal mit jeder der acht Unterklassen. Ein Held ohne Unterklasse zählt nicht.',
  gold: 'Sammle in einem Spiel insgesamt so viel Gold ein. Geld aus Verkäufen zählt auch, und Ausgeben senkt die Summe nicht.',
  food: 'Iss in einem Spiel so oft. Jede Art von Essen zählt.',
  cooked: 'Verwandle in einem Spiel so oft Samen im Alchemiekessel in einen Trank.',
  identified:
    'Kenne in einem Spiel {n} der {total} Arten; die letzte wird dann automatisch bekannt. Von Beginn an bekannte Arten zählen.',
  identifiedRings:
    'Kenne in einem Spiel beliebige {n} der {total} Arten, obwohl die Beschreibung „alle“ sagt. Von Beginn an bekannte Arten zählen.',
  allItems:
    'Alle vier Identifizierungsabzeichen oben verdient haben, egal in welchen Spielen. Du erhältst es in dem Spiel, in dem du eines davon verdienst, während du die anderen drei schon hast.',
  bags: 'Besorge dir alle diese Taschen im selben Spiel:',
  soldOn: 'Laden auf Ebene {floors}',
  haggler:
    'Hebe einen {ring} auf. Er gehört nicht zu den zufällig erscheinenden Ringen. Auch die Gebeine eines früheren Helden können einen enthalten.',
  thorns:
    'Hebe einen {ring} auf. Er gehört nicht zu den zufällig erscheinenden Ringen. Auch die Gebeine eines früheren Helden können einen enthalten.',
  droppedBy: 'Hinterlassen von',
  deathNote:
    'Ein Tod zählt nur, wenn das Spiel wirklich vorbei ist: Wirst du durch den Gegenstand {ankh} wiederbelebt, zählt er nicht, außer bei einem Tod durch eine Glyphe.',
  fire: 'Stirb durch den Schaden des Effekts {what}.',
  poison: 'Stirb durch den Schaden des Effekts {what}.',
  gas: 'Stirb im Giftgas. Andere Gase zählen nicht.',
  hunger: 'Verhungere.',
  glyph: 'Stirb durch Schaden, den die Glyphe auf deiner eigenen Rüstung verursacht: {list}.',
  fall: 'Stirb durch den Schaden beim Sturz in einen Abgrund.',
  yasd: 'An Feuer, Gift, Giftgas und Hunger gestorben sein, egal in welchen Spielen.',
  victory: 'Hebe das {amulet} auf. Du musst nicht lebend hinauskommen.',
  victoryClasses: 'Hebe das {amulet} mit jeder der vier Klassen auf.',
  happyEnd: 'Trage das {amulet} nach oben und verlasse die erste Ebene.',
  champion:
    'Gewinne mit mindestens einer aktiven Herausforderung: Verlasse den Dungeon oder beende das Spiel beim Amulett.',
  games:
    'Beende insgesamt so viele Spiele: Es zählt jeder Tod oder Sieg, der in die Rangliste kommt. Aufgegebene Spiele zählen nicht.',
  hidden: 'Verborgene Aufzeichnungen',
  hiddenText:
    'Manche Bedingungen werden ohne eigenes Abzeichen festgehalten: welche Klassen den ersten Boss getötet haben, welche Unterklassen den dritten, welche Klassen das Buch der Meisterschaft (das „Meisterschaftsabzeichen“, das andere Seiten erwähnen) oder das Amulett aufgehoben haben, welche seltenen Monster getötet wurden und welche Taschen du in diesem Spiel bekommen hast.',
  threshold: 'Benötigt',
  comboTable: 'Kombi-Tabelle',
  unobtainable: 'Nicht erhältliche Abzeichen',
  unobtainableText:
    'Dieses Abzeichen steht in den Spieldaten, aber nichts vergibt es (die Spendenfunktion, zu der es gehörte, ist nicht Teil dieses Spiels):',
  challengesIntro:
    'Herausforderungen werden freigeschaltet, sobald du dieses Abzeichen hast: {badge}. Wähle sie vor Beginn eines neuen Spiels, in beliebiger Kombination. Während dieses Spiels kannst du sie nicht ändern.',
  effectsOnRecords:
    'Die Punkteformel und die Rangfolge beachten Herausforderungen nicht, aber Gold, das verbotene Gegenstände ersetzt, zählt trotzdem für die Punktzahl und die Gold-Abzeichen. Abzeichen verdienst du wie üblich, außer den unter jeder Herausforderung genannten; ein Sieg bringt außerdem dieses Abzeichen: {badge}.',
  goldTitle: 'Was „durch Gold ersetzt“ bedeutet',
  goldRule:
    'Immer wenn ein verbotener Gegenstand auf den Boden käme (Funde auf der Ebene, Waren im Laden, Beute von Monstern, Ergebnisse der Alchemie, etwas, das du weglegst, oder ein Wurf, der landet), wird er zu Gold in Höhe seines Verkaufspreises (ein nicht identifizierter Gegenstand zählt mit seinem Preis ohne Identifizierung). In einem Laden darfst du dieses Gold kostenlos nehmen. Gegenstände, die direkt in den Rucksack kommen, werden nicht verändert.',
  replaced: 'Durch Gold ersetzt',
  blocks: 'Macht diese Abzeichen unmöglich',
  noFood: 'Das Essen, mit dem du beginnst, bleibt.',
  noArmor:
    'Du behältst die {cloth} vom Anfang. Die Belohnung an Rüstung vom Geist ({ghost}) ist immer eine {cloth} der Stufe {level}; bei vollem Rucksack landet sie auf dem Boden und wird zu Gold. Klassenrüstung kannst du weiterhin herstellen, aber ihr Verkaufspreis ist null: Sobald sie auf den Boden kommt (weggelegt, geworfen oder bei vollem Rucksack abgelegt), ist sie verloren.',
  noHealing:
    'Der {well} kann trotzdem einen anderen Trank in einen Heiltrank verwandeln. Andere Arten der Heilung sind nicht betroffen. Das Abzeichen „{badge}“ kannst du weiterhin verdienen: Sobald die anderen Arten bekannt sind, wird der Heiltrank automatisch bekannt.',
  noHerbalism:
    'Hohes Gras niederzutreten bringt keine Samen und keine Tautropfen. Samen aus anderen Quellen bleiben. Die {warden} erhält durch Gras weiterhin Rindenhaut.',
  swarm:
    'Wenn ein schlafendes Monster sein Ziel bemerkt (meist dich, vielleicht ein Spiegelbild), werden alle anderen Monster der Ebene dorthin gerufen, wo dieses Ziel in dem Moment ist. {statue}, {yog}, Händler und andere nicht feindliche Charaktere ignorieren den Ruf.',
  darkness:
    'Auf den unten genannten Ebenen ist die Sichtweite kürzer; andere Ebenen bleiben gleich, ebenso wie weit Monster sehen. Im Licht einer {torch} siehst du selbst dann {n} Felder weit.',
  floorsHead: 'Ebenen',
  normalHead: 'Normal',
  darkHead: 'Finsternis',
  noScrolls:
    'Die {upgrade} kann weiterhin gefunden werden, und die {wipe} ist nicht betroffen. Der {well} verwandelt die {upgrade} in die {enchant}. Schriftrollen, die du von Beginn an kennst, bleiben bekannt.',
  rankings: 'Rangliste und Punktzahl',
  scoreRule:
    'Punktzahl = (im Spiel eingesammeltes Gold + Heldenstufe × tiefste erreichte Ebene × {k}), bei einem Sieg multipliziert mit {win}. Geld aus Verkäufen zählt als eingesammelt, und Ausgeben senkt die Punktzahl nicht.',
  rankingKept:
    'Die Rangliste behält {n} Spiele, sortiert nach Punktzahl. Das neueste bleibt immer erhalten, auch mit niedriger Punktzahl.',
  identifiedWands:
    'Kenne in einem Spiel {n} der {total} Arten; die letzte wird dann automatisch bekannt. Von Beginn an bekannte Arten zählen. Der {wand} ist immer bekannt und gehört nicht zu den {total}.',
} satisfies WikiTranslation<typeof en>;
