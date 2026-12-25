import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Die vier Klassen',
  classColumn: 'Klasse',
  health: 'Gesundheit',
  strength: 'Stärke',
  weapon: 'Waffe',
  carried: 'Außerdem dabei',
  quickslot: 'Schnellzugriff',
  known: 'Von Beginn an bekannt',
  unlock: 'Freischaltung',
  none: 'Nichts',
  always: 'von Anfang an',
  unlockShort: 'Nach dem Sieg über den {boss}',
  quantity: '{item} × {n}',
  common:
    'Außerdem hat jede Klasse zu Beginn: {armor} (angelegt), {food} und {keyring}. Die gesamte Startausrüstung ist identifiziert.',
  unlockHuntress:
    'Die {huntress} bleibt gesperrt, bis {boss} (Ebene {depth}) einmal getötet wurde, in einem beliebigen Spiel mit einer beliebigen Klasse.',
  traits: 'Eigenschaften der Klasse',
  quoted: '„{text}“',
  warrior1: 'Die Stärke ist {str}; die anderen Klassen beginnen mit {base}.',
  warrior2: '{sword} kann umgeschmiedet werden: siehe {upgrading}.',
  warrior3:
    'Beim Werfen wird die Genauigkeit so berechnet, als bräuchte die Waffe {points} Stärke mehr. Schaden und Wurfdauer bleiben unverändert.',
  warrior4: 'Jedes Essen stellt außerdem bis zu {heal} Lebenspunkte wieder her.',
  warrior5: 'Von Beginn an identifiziert: {potion}.',
  mage1: '{wand} kann entzaubert werden: siehe {upgrading}.',
  mage2:
    'Beim Magier laden sich nur aufgewertete Zauberstäbe schneller auf: Eine Ladung dauert {base} Züge, geteilt durch die Quadratwurzel aus „Stufe des Zauberstabs plus eins“. Ein nicht aufgewerteter Zauberstab lädt sich genau so schnell auf wie bei allen anderen, auch der Startstab, obwohl der Spieltext das nicht sagt. Ein kaputter Zauberstab zählt als nicht aufgewertet.',
  chargeLevel: 'Stabstufe',
  chargeMage: 'Magier: Züge pro Ladung',
  chargeOther: 'Andere',
  mage3:
    'Jedes Essen gibt jedem Zauberstab, den du ausgerüstet oder im Rucksack hast, {charge} Ladung zurück.',
  mage4:
    'Nur ein Magier kann einen Zauberstab als Waffe ausrüsten. Als Waffe hat er keine Stärkeanforderung; zum Nahkampfschaden siehe {wands}.',
  mage5: 'Von Beginn an identifiziert: {scroll}.',
  rogue1: 'Ring zu Beginn, bereits angelegt: {ring} +{level}.',
  rogue2: 'Legst du einen Ring unbekannter Art an, erkennst du seine Art, aber nicht seine Stufe.',
  rogue3:
    'Jeder Punkt Stärke über der Anforderung der angelegten Rüstung erhöht den Ausweichwert um {bonus}. Das gilt mit jeder Rüstung; eine leichtere lässt nur mehr überschüssige Stärke übrig. Der Spieltext spricht nur von leichter Rüstung.',
  rogue4:
    'Die Chance, beim Gehen ein verborgenes Feld zu bemerken, ist höher: {low} auf Heldenstufe {first} und {high} ab Stufe {last}, gegenüber {otherLow} und {otherHigh} bei den anderen Klassen. Nach dem Laden eines Spielstands wird sie wie auf Heldenstufe {first} berechnet; siehe {noticing}.',
  rogue5: 'Der Hunger wächst nur alle {rogue} Züge statt alle {other} Züge. Siehe {hunger}.',
  rogue6: 'Von Beginn an identifiziert: {scroll}.',
  huntress1: 'Die Gesundheit zu Beginn ist {health} statt {base}.',
  huntress2:
    'Der {boomerang} kehrt nach dem Wurf zurück und kann, anders als andere Fernkampfwaffen, aufgewertet werden.',
  huntress3:
    'Überschüssige Stärke erhöht den Schaden von Fernkampfwaffen und nicht den von Nahkampfwaffen, umgekehrt wie bei den anderen Klassen. Beim Werfen werden außerdem Genauigkeit und Tempo so berechnet, als bräuchte die Waffe {points} Stärke weniger.',
  huntress4:
    'Ein Tautropfen heilt {extra} mehr: {near} auf den Ebenen {first} bis {every} und {far} ab Ebene {from}, wo andere {otherNear} und {otherFar} erhalten.',
  huntress5: 'Monster, die genau {distance} Felder entfernt sind, siehst du sogar durch Wände.',
  throwEquip:
    '{rogue} und {huntress} können auch Fernkampfwaffen im Waffenplatz ausrüsten; andere Klassen können das nicht.',
  armorTitle: 'Rüstungsfähigkeit der Klasse',
  armorFrom: 'Die Fähigkeit gehört zu diesem Gegenstand: {armor}.',
  subclassTitle: 'Unterklassen und das Buch der Meisterschaft',
  tomeWhere:
    'Eine Unterklasse erhältst du, indem du das {tome} liest; jede Klasse hat zwei zur Wahl. {tengu}, der Boss auf Ebene {depth}, hinterlässt es, mit der Ausnahme unten.',
  tomeBadge:
    'Hebst du ein solches Buch zum ersten Mal auf, erhältst du das Meisterschaftsabzeichen der Klasse.',
  choices: 'Unterklassen: {first}, {second}.',
  gladiator:
    'Nur Treffer mit einer Nahkampfwaffe zählen (nicht mit bloßen Händen, Zauberstäben oder Fernkampfwaffen). Ab Treffer Nummer {from} einer Kombi fügt jeder Treffer einen Anteil seines Schadens nach Abzug der Rüstung hinzu: zuerst {bonus}, mit jedem weiteren Treffer {step} mehr. Die Kombi reißt, wenn der nächste Treffer zu spät kommt. Siehe {combo}.',
  berserkerFury:
    'Hast du nach einem Verlust von Gesundheit höchstens {share} deiner maximalen Gesundheit, erhältst du den Effekt {fury}: Schaden × {factor}, mit Nahkampfwaffen, bloßen Händen und Fernkampfwaffen gleichermaßen, bis die Gesundheit wieder über {share} liegt. Du erhältst ihn auch, wenn du diese Unterklasse bei höchstens {share} wählst oder wenn dich die für den Heldensprung bezahlte Gesundheit dorthin bringt.',
  berserkerSpeed:
    'Mit mindestens {from} Kreaturen auf den angrenzenden Feldern, Verbündete eingeschlossen (der Spieltext sagt Gegner), sind Nahkampfangriffe schneller: {two} weniger Zeit bei {from}, {each} weniger für jede weitere, {eight} weniger, wenn alle acht Felder besetzt sind. Würfe sind nicht betroffen. Siehe {speed}.',
  warlock:
    'Wird immer ausgelöst, wenn du Erfahrung erhältst, auch durch den Gegenstand {experience}; der Spieltext sagt nach dem Töten eines Gegners, aber ein getöteter Gegner, der keine Erfahrung gibt, bewirkt nichts. Stellt auf den Ebenen {first} bis {every} Gesundheit wieder her ({min}), danach alle {every} Ebenen {step} mehr, {max} ab Ebene {from}, und senkt den Hunger um den Wert von {hunger} Zügen.',
  battlemage:
    'Braucht einen Zauberstab im Waffenplatz. Ein Treffer, der Schaden verursacht, gibt ihm zuerst {charge} Ladung zurück und addiert dann seine aktuellen Ladungen zum Schaden: von {empty} bei leerem Stab bis zur höchsten Ladungszahl des Stabs ({cap} beim Startstab, nach Aufwertungen höchstens {most}). Ein voller Stab erhält keine Ladung und verliert, wenn er aufgewertet ist, einen Punkt Haltbarkeit.',
  battlemageMark:
    'Ein Wurf, der trifft, markiert außerdem das Ziel, wie bei der Unterklasse {sniper}.',
  assassin:
    'Nahkampfangriffe (auch mit bloßen Händen) und Fernkampfwaffen verursachen zusätzlichen Schaden an einem Monster, das dich nicht bemerkt hat, und ein härterer Treffer kann mehr hinzufügen: Ein Treffer, der {damage} Schaden verursachen würde, bekommt zum Beispiel {min} bis {max} dazu. Schüsse aus Zauberstäben erhalten keinen Bonus. Diese Monster erleiden den zusätzlichen Schaden nicht: {exempt}. Siehe {surprise}.',
  freerunnerSpeed:
    'Solange du nicht am Verhungern bist und deine Stärke für deine Rüstung reicht, bewegst du dich {speed}-mal so schnell wie normal.',
  freerunnerEvasion:
    'Unter denselben Bedingungen ist der Ausweichwert × {evasion}, während du irgendwohin unterwegs bist, auch auf dem Weg zu einem Angriff oder zum Aufsammeln. Wirst du getroffen, endet der Weg, und der Bonus ist weg, bis du wieder gehst. Stehen bleiben oder von deinem Platz aus angreifen gibt keinen Bonus.',
  sniper:
    'Fernkampfwaffen ignorieren die Rüstung des Ziels. Ein Wurf, der trifft, markiert das Ziel für das {mark}-Fache der üblichen Angriffsdauer der Waffe; geht dein nächster Wurf auf das markierte Ziel, dauert er nur {half} der üblichen Zeit. Dein nächster Wurf auf irgendeine Kreatur verbraucht die alte Markierung. Nahkampfangriffe, auch die Geisterklingen, bringen nichts davon.',
  wardenBark:
    'Betrittst du hohes Gras oder eine Pflanze, erhältst du den Effekt {barkskin} in Höhe eines Drittels deiner maximalen Gesundheit (abgerundet); er kommt zum Rüstungswert hinzu und sinkt in jedem Zug um eins.',
  wardenLoot:
    'Wann immer eine Pflanze ausgelöst wird, egal von wem oder was, kann sie einen Samen ({seed}) und einen Tautropfen ({dew}) hinterlassen. Hohes Gras gibt nichts zusätzlich.',
  allTitle: 'Für alle Helden gleich',
  growth:
    'Jede Stufe erhöht maximale Gesundheit, Genauigkeit und Ausweichwert, nicht die Stärke. Zu den Werten und zur nötigen Erfahrung je Stufe siehe {levels}.',
  cap: 'Es gibt keine höchste Stufe. Sobald du über Heldenstufe {limit} bist, gibt kein Monster mehr Erfahrung; mit dem Gegenstand {experience} steigst du weiterhin eine Stufe auf.',
  searching:
    'Die Suche prüft die Felder bis zum Abstand {distance} und findet dort Verborgenes immer. Sie dauert {turns} Züge, wenn nichts gefunden wird; wird etwas gefunden, kann sie {long} Züge dauern: Die Chance dafür ist {low} auf Heldenstufe {first} und {high} ab Stufe {last} ({rogueLow} und {rogueHigh} für den {rogue}). Der Gegenstand {ring} ändert die Reichweite. Zum Bemerken beim Gehen: {noticing}.',
  regeneration:
    'Solange du nicht am Verhungern bist, gewinnst du alle {turns} Züge Gesundheit zurück ({health}). Siehe {regen}.',
  strengthLinks: 'Stärke: {potion} erhöht sie; siehe {short} und {damage}.',
  lowStrength: 'zu wenig Stärke',
  spareStrength: 'dein Schaden',
  comboLink: 'die Kombi-Tabelle',
  armorShared: 'Für alle Rüstungsfähigkeiten',
  armorKit: 'Klassenrüstung entsteht mit dem {kit}, das der {king} auf Ebene {depth} hinterlässt.',
  upgradingSection: '„Gegenstände aufwerten“',
  noticingSection: '„Verborgenes bemerken“',
  levelsSection: '„Erfahrung und Heldenstufen“',
  wandsLink: 'die Seite zu den Zauberstäben',
} satisfies WikiTranslation<typeof en>;
