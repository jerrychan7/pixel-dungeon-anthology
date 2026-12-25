import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Verzauberungen liegen auf Waffen und können wirken, wenn du triffst. Glyphen liegen auf Rüstungen und können wirken, wenn du getroffen wirst. Ein Gegenstand trägt immer nur eine davon.',
  sources:
    'Herkunft: Liest du die {scroll}, erhält eine Nahkampfwaffe, eine Rüstung oder der {boomerang} eine Verzauberung oder Glyphe; eine vorhandene wird durch eine andere ersetzt. Außerdem wird ein Fluch gebrochen und der Gegenstand vollständig repariert. Gefundene Nahkampfwaffen und Rüstungen haben manchmal schon eine (Waffe: {weapon}, Rüstung: {armor}). Die Waffe, die {statue} hält, ist immer verzaubert.',
  price:
    'Eine verzauberte Nahkampfwaffe oder eine Rüstung mit Glyphe, außer Klassenrüstung, ist {percent} mehr wert.',
  broken:
    'Für Chancen und Wirkungen zählt eine Stufe unter null als null, ebenso ein kaputter Gegenstand.',
  blockTitle: 'Rüstung mit Glyphe absorbiert mehr',
  block:
    'Jede Glyphe erhöht, wie viel Schaden die Rüstung höchstens absorbieren kann. Klassenrüstung behält den Schutz, den sie bei der Herstellung hatte: Eine später hinzugefügte Glyphe erhöht ihn nicht.',
  classGold: 'Bei Klassenrüstung kostet jeder Treffer {gold} Gold.',
  extraBlock: 'Zusätzliche Absorption (höchstens)',
  weaponList: 'Waffenverzauberungen',
  glyphList: 'Rüstungsglyphen',
  glow: 'Leuchtfarbe',
  share: 'Anteil bei Zufallswahl',
  harmsYou: 'Nachteil oder Risiko für den Träger',
  yes: 'Ja',
  fast: ' (blinkt schneller)',
  statuses: 'Effekte:',
  immune: 'Wirkungslos gegen:',
  partly: 'Wirkt nur teilweise gegen:',
  extraDamage: 'Zusatzschaden',
  setOnFire: 'Chance auf Entzünden',
  poisonTotal: 'Giftschaden insgesamt',
  healUpTo: 'Heilt bis zu (vom Schaden)',
  hitDamage: 'Schaden des Treffers',
  picked: 'Wirkt als',
  averageExtra: 'Mittlerer Zusatzschaden',
  rooted: '{roots} (Züge)',
  shield: 'Absorbierter Schaden',
  attackerCharmed: 'Angreifer: {charm}, Dauer',
  youCharmed: 'Du: {charm}, Dauer',
  attackerFrozen: 'Angreifer: {freeze}, Dauer',
  youBurn: 'Du: {burn}, Dauer',
  upTo: 'höchstens {turns}',
  armorColumn: 'Rüstungen',
  goldPerHit: 'Gold pro erlittenem Treffer',
  onAttacker: 'Beim Angreifer',
  onWearer: 'Beim Träger',
  whenHeroHit: 'Wenn {statue} sie gegen dich einsetzt',
  fire: 'Verursacht zusätzlichen Feuerschaden und kann beim Ziel den Effekt {burn} auslösen.',
  poison:
    'Das Ziel erhält den Effekt {poison} und erleidet in jedem Zug Schaden. Erneutes Auslösen startet die Dauer neu; sie addiert sich nicht.',
  death:
    'Versucht, das Ziel sofort zu töten. Gegner mit Widerstand erleiden stattdessen zufälligen Schaden, von null bis zu ihrer aktuellen Gesundheit; immune Gegner erleiden keinen. Setzt {statue} sie gegen dich ein, kann sie auch dich sofort töten.',
  paralysis: 'Das Ziel erhält den Effekt {paralysis}. Erlittener Schaden kann ihn früher beenden.',
  slowness:
    'Das Ziel erhält den Effekt {slow}. Je länger er noch dauert, desto langsamer ist das Ziel.',
  leech:
    'Jeder Treffer stellt zufällig viel deiner Gesundheit wieder her, von nichts bis zum Anteil unten. Über dein Maximum geht es nicht.',
  shock:
    'Ein Blitz trifft das Ziel mit Zusatzschaden, weniger als die Hälfte des Treffers (mindestens eins). Dann springt er auf angrenzende Kreaturen über, ob Freund oder Feind. Jeder Schlag ist mindestens halb so stark wie der vorige, aber schwächer, sodass die Kette ausläuft. Er springt nie zum Angreifer zurück. Im Wasser ist der Schaden doppelt.',
  instability:
    'Jeder Treffer wirkt wie eine der anderen Verzauberungen, zufällig gewählt. Die Chance unten ist die, dass die gewählte auch wirkt.',
  horror:
    'Das Ziel erhält den Effekt {fear} und flieht; jedes Mal kommen {terror} Züge dazu. Schaden beendet ihn immer, solange weniger als {terror} Züge übrig sind; bei mindestens {terror} Zügen bleibt er. Setzt {statue} sie gegen dich ein, erhältst du stattdessen den Effekt {dizzy}, jedes Mal für {vertigo} Züge.',
  luck: 'Würfelt deinen Schaden erneut, einmal öfter als die Aufwertungsstufe. Jeder neue Wurf wird um seine Nummer gesenkt (der erste um eins, der zweite um zwei und so weiter), und das beste Ergebnis zählt. Die Rüstung des Ziels verringert neue Würfe nicht: Gegen gepanzerte Ziele bringt es mehr, ebenso mit einer besseren Waffe.',
  tempering:
    'Jeder Treffer stellt Haltbarkeit wieder her ({restored} Punkt), sodass sich eine noch funktionierende Waffe nicht bis zum Kaputtgehen abnutzt. Eine kaputte wird nicht repariert.',
  affection:
    'Ein angrenzender Angreifer erhält vielleicht den Effekt {charm}, und du erhältst ihn dann auch selbst, durch diesen Angreifer. Solange er dauert, kannst du diesen Gegner nicht im Nahkampf angreifen; Fernkampfwaffen und Zauberstäbe gehen wie sonst. Erneutes Auslösen verlängert die restliche Dauer. Die Chance steigt ab {level} nicht mehr.',
  antiEntropy:
    'Kann einem angrenzenden Angreifer den Effekt {freeze} und dir den Effekt {burn} geben. Schaden taut den eingefrorenen Angreifer auf.',
  autoRepair:
    'Jeder erlittene Treffer kostet Gold und stellt einen Punkt Haltbarkeit wieder her; derselbe Treffer nutzt die Rüstung dann wie üblich ab, sodass sie sich praktisch nicht mehr abnutzt. Eine kaputte wird nicht repariert. Du zahlst auch bei unbeschädigter Rüstung und bei nie aufgewerteter oder verschlechterter, die sich gar nicht abnutzt. Ohne genug Gold passiert nichts.',
  bounce:
    'Stößt vielleicht einen angrenzenden Angreifer ein Feld weg, wenn das Feld hinter ihm frei ist. Fallen und Abgründe gelten als frei, sodass er eine Falle auslösen oder abstürzen kann (fliegende Angreifer stürzen nicht ab).',
  displacement:
    'Teleportiert dich vielleicht auf ein zufälliges freies Feld in Sicht. Je mehr freien Boden du siehst, desto wahrscheinlicher klappt es. Wirkt nicht auf Boss-Ebenen.',
  entanglement:
    'Kann dir den Effekt {roots} und den Effekt {shield} geben. Dieser absorbiert Schaden aus gewöhnlichen Angriffen, bis du dich bewegst. Gas, Feuer und Magie hält er nicht auf, auch nicht den auslösenden Treffer. Höhere Stufen verwurzeln dich kürzer. Solange du schwebst, wirst du nicht verwurzelt.',
  metabolism:
    'Kann Nahrung in Gesundheit umwandeln: heilt weniger als {share} deiner maximalen Gesundheit und kostet so viel Hunger wie {turns} Züge. Wirkt nicht, solange du am Verhungern bist oder volle Gesundheit hast.',
  multiplicity:
    'Ist Platz, kann neben dir ein {image} entstehen, auf Kosten von bis zu {share} deiner maximalen Gesundheit. Daran kannst du sterben.',
  potential:
    'Trifft dich ein angrenzender Gegner, kann ein Blitz euch beide treffen. Er erleidet höchstens so viel Schaden, wie der Treffer verursacht, du höchstens so viel, wie er erlitten hat.',
  stench:
    'Kann unter einem angrenzenden Angreifer Giftgas freisetzen. Das Gas breitet sich aus und kann auch dir schaden.',
  viscosity:
    'Kann den Schaden eines Treffers zurückhalten und ihn dir später zufügen, {n} Punkt pro Zug. Er sammelt sich an.',
  orange: 'Orange',
  indigo: 'Dunkelviolett',
  black: 'Schwarz',
  gold: 'Gelb',
  darkRed: 'Dunkelrot',
  blue: 'Blau',
  darkGrey: 'Dunkelgrau',
  brightGreen: 'Hellgrün',
  dustyPink: 'Altrosa',
  white: 'Weiß',
  pink: 'Rosa',
  deepBlue: 'Tiefblau',
  beige: 'Beige',
  skyBlue: 'Himmelblau',
  red: 'Rot',
  green: 'Grün',
  purple: 'Violett',
  lightBlue: 'Hellblau',
  darkGreen: 'Dunkelgrün',
  rulesTitle: 'Allgemeine Regeln',
  higher: 'Bei {level}:',
  glyphTrigger:
    'Glyphen reagieren nur auf einen gewöhnlichen Angriff eines Gegners, der trifft. Fallen, Gas, Feuer und Magie wie Geschosse und Strahlen lösen sie nicht aus.',
  weaponSelf:
    'Die Verzauberung deiner eigenen Waffe schadet dir nicht direkt. Ein Ziel, das auf etwas Brennbarem angezündet wird, kann aber ein Feuer auslösen, das dich verbrennt.',
  instabilityScene:
    'Berechnet für ein {sword} mit gerade genug Stärke, ein Ziel ohne Rüstung und dich ohne volle Gesundheit: Was ein {sword} an Schaden verursachen kann, entscheidet, wie oft manche Wahlen wirken, und bei voller Gesundheit wirkt die Vampir-Wahl nie.',
  luckStrength: 'Die Tabellen gehen von gerade genug Stärke für die Waffe aus.',
  luckBare: '{sword} gegen ein Ziel ohne Rüstung:',
  luckArmored:
    '{sword} gegen ein Ziel mit derselben Rüstung wie dieses Monster: {foe} (absorbiert bis zu {n}):',
  frozenElemental: 'Wird ein {elemental} eingefroren, erleidet er außerdem {damage} Schaden.',
  openCells: '{cells} freie Felder',
  transmutation:
    'Der Brunnen der Verwandlung macht aus einer verzauberten Nahkampfwaffe (außer {sword}) eine andere mit neuer zufälliger Verzauberung.',
  classLevel:
    'Klassenrüstung behält die Stufe der Ausgangsrüstung nicht und kann auch nicht aufgewertet werden. Ihre Glyphe wirkt daher immer wie in der Spalte {level}.',
  glyphShare: 'Bei Zufallswahl hat jede Glyphe denselben Anteil: {share}.',
  immuneAttacker: 'Wirkungslos gegen diese Angreifer (dich kann es trotzdem treffen):',
  durationTurns: 'Dauer (Züge)',
  loss: 'Beim Aufwerten kann eine Verzauberung oder Glyphe verloren gehen; die Chancen stehen auf der Seite {page}.',
  ignoresCharm: 'Diese Gegner greifen dich auch an, wenn sie betört sind:',
  always: 'Die Chance ist auf jeder Stufe {chance}.',
  sameExtra: 'Mittlerer Zusatzschaden: {n} auf jeder Stufe.',
  pumped: 'Auch der {goo} ignoriert die Betörung, während er sich aufbläht.',
} satisfies WikiTranslation<typeof en>;
