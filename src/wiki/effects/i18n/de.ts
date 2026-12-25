import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Ein Monster greift andere Monster an, die es sieht; sieht es keine, geht es weiter auf dich los.',
    Barkskin: 'Zusätzliche Rüstung, die nach und nach nachlässt.',
    Bleeding: 'Du verlierst in jedem Zug Lebenspunkte, immer weniger.',
    Blindness: 'Du siehst nur die angrenzenden Felder und kannst keine Schriftrollen lesen.',
    Burning: 'Du erleidest Feuerschaden.',
    Charm:
      'Wer dich betört hat, den kannst du nicht im Nahkampf angreifen; Fernkampfwaffen und Zauberstäbe gehen wie gewohnt.',
    Combo: 'Treffer eines Gladiators kurz hintereinander verursachen zusätzlichen Schaden.',
    Cripple: 'Du bewegst dich langsamer.',
    Disguise: 'Du siehst wie eine andere Klasse aus. Nur das Aussehen ändert sich.',
    Frost: 'Eingefroren: Du kannst nicht handeln.',
    Hunger: 'Du musst etwas essen.',
    Invisibility: 'Monster können dich nicht sehen.',
    Levitation: 'Du schwebst über Fallen, Abgründe und Wasser.',
    Light: 'Du siehst an dunklen Orten weiter.',
    MindVision: 'Du spürst jedes Monster auf der Ebene.',
    Ooze: 'Ätzender Schlamm frisst an dir, bis du ihn abwäschst.',
    Paralysis: 'Du kannst nicht handeln.',
    Poison: 'Du verlierst in jedem Zug Lebenspunkte; je mehr Züge übrig sind, desto mehr Schaden.',
    Rage: 'Ein Monster stürmt zum Lärm und läuft auch über Felder, die es sonst meidet, etwa Fallen.',
    Roots: 'Du kannst dich nicht bewegen, aber noch angreifen.',
    Shadows: 'Monster können dich nicht sehen, und du siehst nur die angrenzenden Felder.',
    Terror: 'Ein Monster flieht vor dem, der es erschreckt hat.',
    Vertigo:
      'Jeder Schritt geht in eine zufällige Richtung; ist der Weg dorthin versperrt, bleibst du stehen.',
    Slow: 'Alles, was du tust, dauert länger.',
    Health: 'Kräuter heilen dich langsam, solange du dich nicht bewegst.',
    HerbalArmor: 'Wurzeln um dich absorbieren Schaden, solange du dich nicht bewegst.',
    Marked: 'Für das Opferfeuer markiert.',
    DeferedDamage: 'Schaden, den eine Glyphe aufschiebt und den du nach und nach erleidest.',
  },
  does: {
    barkskin:
      'Die Intensität sinkt in jedem Zug um eins. Bei Intensität {level} zum Beispiel wird bis zu {armor} mehr Schaden absorbiert, und der Effekt hält {turns} Züge an.',
    barkskinFrom:
      'Betritt eine Wächterin hohes Gras oder eine Pflanze, erhält sie den Effekt mit einer Intensität von einem Drittel der maximalen Gesundheit (abgerundet); isst du {carpaccio}, gibt es manchmal ein Viertel (abgerundet). Erhältst du den Effekt erneut, steigt die Intensität nur dann auf den neuen Wert, wenn er höher ist; addiert wird nicht.',
    bleeding:
      'In jedem Zug sinkt die Intensität auf einen zufälligen Wert zwischen der Hälfte und knapp unter dem bisherigen, und du verlierst so viele Lebenspunkte.',
    burning:
      'Dabei kann eine Schriftrolle im Rucksack vernichtet oder Mysteriöses Fleisch gebraten werden, und brennbarer Boden fängt Feuer. Je mehr Gesundheit dir fehlt, desto eher erlischt der Effekt vorzeitig; bei voller Gesundheit nie.',
    charm:
      'Ein betörtes Monster kann meist nicht angreifen, wer es betört hat, manche aber doch. Die Liste steht hier: {glyph}.',
    combo:
      'Die Kombi endet, wenn der nächste Treffer zu spät kommt. Die Tabelle steht hier: {page}',
    cripple: 'Angriffe sind nicht betroffen.',
    disguise:
      'Trinkst du erneut aus dem {well}, kommen {again} Züge dazu, und du bekommst eine andere Verkleidung, nie deine eigene Klasse.',
    fury: 'Nur ein Berserker erhält den Effekt, und zwar bei höchstens {health} Gesundheit.',
    gases:
      'Giftgas verursacht keinen Schaden, und du bekommst keinen dieser Effekte: {list}. Bereits vorhandene bleiben.',
    hunger:
      'Der Hunger wird zu Beginn geprüft und danach in den Abständen unten. Solange du am Verhungern bist, regeneriert sich deine Gesundheit nicht, und jede Prüfung hat eine Chance von {chance}, {damage} Schaden zu verursachen. Solange du den Effekt {shadows} hast, ist der Abstand länger.',
    paralysis:
      'Solange du gelähmt oder eingefroren bist, beträgt dein Ausweichwert {evasion} des normalen Werts; ein gelähmtes Monster kann gar nicht ausweichen. Schaden kann die Lähmung beenden: je größer er im Vergleich zu deinen Lebenspunkten ist, desto eher.',
    shadows:
      'Du bekommst den Effekt, wenn du im {garden} im Licht stehst und kein Gegner in Sicht ist. Er verschwindet {turns} Züge, nachdem du das Licht verlassen hast. Solange du verborgen bist, wächst der Hunger {slower}-mal langsamer.',
    slowness:
      'Je mehr Züge übrig sind, desto langsamer bist du; gegen Ende wirst du wieder fast normal schnell.',
    sniper:
      'Der nächste Wurf einer Fernkampfwaffe auf den anvisierten Gegner dauert {time} der üblichen Zeit.',
    terror: 'Schaden beendet den Effekt, außer wenn noch mindestens {turns} Züge übrig sind.',
    weakness: 'Zu Beginn werden alle Zauberstäbe entladen.',
    marked:
      'Stirbt eine Kreatur mit dieser Markierung, zählt das als Opfer für ein Opferfeuer auf der Ebene. Ein Monster zählt nur, wenn es dir noch Erfahrung geben würde. Ein markierter Held gibt die Markierung an alles weiter, was er mit einem Nahkampfangriff oder einer Fernkampfwaffe trifft, aber nicht beim Feuern eines Zauberstabs.',
    herbalArmor:
      'Trittst du auf die Pflanze, kann der Schutz Schaden bis zu {share} deiner maximalen Gesundheit absorbieren. Monstern bringt er nichts.',
    deferred:
      'Das geht weiter, bis der ganze aufgeschobene Schaden abgetragen ist. Neuer aufgeschobener Schaden kommt hinzu.',
    amok: 'Wie ein Monster mit dem Effekt {rage} läuft es auch über Felder, die es sonst meidet, etwa Fallen.',
    blindness: 'Auch ein geblendetes Monster sieht nur die angrenzenden Felder.',
    frost: 'Mysteriöses Fleisch in deinem Rucksack kann sich in Gefrorenes Carpaccio verwandeln.',
    levitation:
      'Wenn der Effekt endet, landest du und löst aus, was unter dir ist: Eine Falle schnappt zu, und über einem Abgrund fällst du.',
  },
  value: {
    upTo: 'bis zu {turns}',
    ofNormal: '{speed} des Normalwerts',
    atLeast: 'mindestens {distance} Felder',
    ofMaximum: '{share} der maximalen Gesundheit',
  },
  ends: {
    reload: 'Geht beim Laden eines Spielstands verloren.',
    burningWater: 'Ins Wasser treten, außer wenn du schwebst.',
    burningFrost: 'Eingefroren werden.',
    anyDamage: 'Jeder erlittene Schaden.',
    fury: 'Die Gesundheit steigt über die Grenze.',
    invisibility:
      'Mit einem Gegner in Sicht: ein Nahkampfangriff, das Benutzen eines Zauberstabs, das Lesen einer Schriftrolle oder der Sprung mit der Kriegerrüstung. Werfen beendet den Effekt nicht.',
    ooze: 'Ins Wasser treten.',
    roots: 'Schweben. Was bereits schwebt, kann nicht verwurzelt werden.',
    shadows: 'Ein Gegner kommt in Sicht.',
    sniper: 'Jeder Wurf einer Waffe auf einen Gegner verbraucht den Effekt.',
    herbalHealing: 'Bewegung oder volle Gesundheit.',
    herbalArmor: 'Bewegung, oder die Absorption ist aufgebraucht.',
  },
  ring: 'Er verkürzt einige negative Effekte (Quellen mit ◆) und kann den Schaden durch Feuer, Gift, Giftgas, Blitze und die Magie mancher Monster auf einen zufälligen niedrigeren Wert senken.',
  ringCursed: 'Ein Ring mit negativer Stufe verkürzt nichts.',
  stack: {
    adds: 'Dauer addiert sich',
    replaces: 'Ersetzt den alten Wert',
    larger: 'Der größere Wert bleibt',
  },
  from: {
    always: 'Hat der Held immer',
    berserker: 'Gesundheit eines Berserkers sinkt auf {percent}% oder weniger',
    gladiator: 'Nahkampftreffer eines Gladiators',
    sniper: 'Treffer mit einer Fernkampfwaffe als Scharfschützin oder Kampfmagier',
    markedHero: 'Treffer durch einen markierten Helden',
    warlock: 'Hexenmeister erhält Erfahrung',
  },
  condition: {
    heroOnly: 'Nur der Held',
    sniperTime: 'Hält {factor}-mal so lange wie ein üblicher Angriff mit der Waffe',
  },
  strength: 'Intensität',
  damageOf: '{damage} Schaden bei {health} Lebenspunkten',
  hero: {
    rogue: 'Schurke',
    others: 'Andere Klassen',
  },
  head: {
    ringDuration: 'Dauer der Effekte',
    ringResist: 'Chance, Schaden zu widerstehen',
    ends: 'Vorzeitiges Ende',
    immune: 'Immun',
    level: 'Anfangsintensität',
    total: 'Gesamtschaden',
    average: 'Durchschnitt',
    healthLeft: 'Restgesundheit',
    goesOut: 'Erlischt pro Zug',
    hero: 'Held',
    hungry: 'Hungrig nach',
    starving: 'Verhungernd nach',
    damageTaken: 'Erlittener Schaden',
    breaks: 'Chance auf Ende',
    left: 'Restzüge',
    now: 'Schaden in diesem Zug',
    actionTime: 'Zeit pro Aktion',
    every: 'Prüfung alle',
    food: 'Nahrung',
    restores: 'Hunger verzögert um',
  },
  rules: {
    title: 'Wiederholte Effekte und {ring}',
    repeat: 'Sagt eine Quelle nichts anderes, gilt für einen Effekt, den du schon hast:',
  },
  food: {
    all: 'Alles',
  },
  hunger: {
    more: 'Mehr auf dieser Seite: {page}',
  },
  fact: {
    damagePerTurn: 'Schaden pro Zug',
    damageDealt: 'Verursachter Schaden',
    speed: 'Bewegungsgeschwindigkeit',
    view: 'Sichtweite',
    strength: 'Stärke',
    restores: 'Gesundheit je Heilung',
    restoresEvery: 'Heilt alle',
  },
} satisfies WikiTranslation<typeof en>;
