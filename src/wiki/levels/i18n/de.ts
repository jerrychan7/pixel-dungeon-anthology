import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Die Werte für Räume und ganze Spiele stammen aus {runs} erzeugten Spielen; eine Chance auf einer Ebene heißt: mindestens eines. Gezählt werden Gegenstände in Räumen, auf dem Boden und in Läden, nicht die Beute von Monstern, Funde im hohen Gras oder die Waffe einer belebten Statue.',
  region: {
    '5': 'Kanalisation',
    '10': 'Gefängnis',
    '15': 'Höhlen',
    '20': 'Zwergenmetropole',
    '26': 'Dämonenhallen',
  },
  bossFloor: 'Boss-Ebene: {boss}',
  shopFloor: 'Auf dieser Ebene gibt es einen Laden.',
  lastFloor: 'Die letzte Ebene. Keine Monster.',
  monsters: 'Monster:',
  startCount: 'Anzahl der Monster',
  variant:
    'Ein nachrückendes Monster wird mit einer Chance von {chance} zu seiner seltenen Variante.',
  always: 'Auf dieser Ebene immer:',
  maybe: 'Nach den Erzeugungsregeln verteilt. Zufällige Beute und Läden zählen nicht mit.',
  food: 'Auf jeder normalen Ebene wird eine Essensration oder eine Pastete erzeugt (bei der Herausforderung „Auf Diät“ stattdessen Gold); auf Boss-Ebenen nicht.',
  people: 'Charaktere:',
  feeling: {
    CHASM: 'Ebene mit Abgrund',
    WATER: 'Geflutete Ebene',
    GRASS: 'Überwucherte Ebene',
  },
  feelings:
    'Außer auf der ersten Ebene und auf Boss-Ebenen erhält eine Ebene jede besondere Anlage mit einer Chance von {chance} (direkt vor einem Boss nie die mit Abgrund; auf Ebene {depth} wirkt nur die mit Abgrund):',
  view: 'Sichtweite',
  viewCells: { one: '{n} Feld', other: '{n} Felder' },
  sale: 'Im Angebot',
  item: 'Gegenstand',
  saleRandom:
    'Außerdem zufällige Tränke ×{potions} und zufällige Schriftrollen ×{scrolls}. Nicht identifiziert: Trank {potion}, Schriftrolle {scroll}. Nach dem Identifizieren hängt der Preis von der Art ab: Tränke {potionKnown}, Schriftrollen {scrollKnown}.',
  traps: 'Fallen und Gelände',
  trapsIntro:
    'Die meisten Fallen sind anfangs versteckt. Eine Falle wirkt nur einmal. Schwebende Kreaturen lösen keine Fallen aus, und Monster lösen versteckte Fallen nicht aus. Ein Gegenstand, den du auf eine Falle wirfst, löst sie aus.',
  trap: {
    ToxicTrap:
      'Setzt Giftgas frei, das sich ausbreitet und in jedem Zug allen darin schadet, die nicht immun sind. Der Schaden steigt mit der maximalen Gesundheit und der Ebene. Eine geschlossene Tür hält das Gas zurück.',
    FireTrap: 'Entfacht ein Feuer. Jede Kreatur darin brennt bis zu {turns} Züge lang.',
    ParalyticTrap:
      'Setzt Lähmungsgas frei. Jede Kreatur darin, die nicht immun ist, wird gelähmt; jeder Zug im Gas setzt die Dauer wieder auf {turns} Züge.',
    PoisonTrap: 'Vergiftet, wer darauf tritt.',
    AlarmTrap:
      'Weckt die Monster der Ebene und lockt sie zur Falle. Belebte Statuen bleiben stehen.',
    LightningTrap:
      'Kostet dich {share} deiner aktuellen Gesundheit. Jeder deiner Zauberstäbe, der nicht voll ist, erhält eine Ladung.',
    GrippingTrap:
      'Verursacht eine Blutung und verkrüppelt für {turns} Züge. Rüstung schwächt die Blutung ab.',
    SummoningTrap: 'Beschwört Monster rund um die Falle: {counts}. Auf Boss-Ebenen wirkungslos.',
  },
  gasNote:
    'Nach Ebene: Schaden des Giftgases pro Zug (für einen Krieger, dessen Heldenstufe der Ebene entspricht), Dauer der Vergiftung in Zügen und Intensität der Blutung ohne Rüstung.',
  chasm:
    'Ein Held, der hineinfällt, landet auf der nächsten Ebene, verliert {share} der maximalen Gesundheit und wird verkrüppelt. Hineinfallende Monster sind einfach weg.',
  highGrass:
    'Wird zu Gras, wenn jemand darüberläuft oder ein Gegenstand darauf landet. Chance auf einen Samen: {seed}, auf einen Tautropfen: {dew}. {ring} erhöht beides; mit negativer Stufe verhindert er beides, ebenso die Herausforderung „Ödland“. Die Wächterin erhält hier außerdem den Effekt Rindenhaut.',
  roomsNote:
    'Dies sind die Spezialräume. Eine Ebene kann mehrere haben; jede Art kommt höchstens einmal auf einer Ebene vor.',
  room: {
    SHOP: 'Der Händler verkauft Waren, die auf dem Boden ausliegen, und kauft deine Gegenstände.',
    BLACKSMITH: 'Die Schmiede, von Feuerfallen umringt, in der Waffen oder Rüstungen herumliegen.',
    TREASURY:
      'Gold rund um eine Statue. In {chest} der Schatzkammern liegt es in Truhen, und dann ist eine davon immer ein Mimik.',
    ARMORY: 'Waffen, Rüstungen oder Bomben.',
    LIBRARY: 'Regale, Statuen und Schriftrollen.',
    LABORATORY: 'Ein Alchemiekessel und Tränke.',
    VAULT:
      'Ein Zauberstab oder ein Ring. Er liegt auf einem Podest, in einer verschlossenen Truhe oder in einer von zwei Kristalltruhen, zwischen denen du wählst: je {each}.',
    TRAPS:
      'Zwischen dir und dem Preis: Fallen mit giftigem Gas ({toxic}), Fallen mit lähmendem Gas ({paralytic}) oder ein Abgrund ({chasm}); auf der Ebene vor einem Boss ersetzen Beschwörungsfallen den Abgrund. Der Preis liegt mit einer Chance von {chest} in einer Truhe.',
    STORAGE: 'Verschiedene Vorräte.',
    MAGIC_WELL: 'Ein Brunnen mit einem von drei magischen Wassern. Er wirkt nur einmal.',
    GARDEN:
      'Hohes Gras. In {jar} der Gärten gibt es den Gegenstand {honeypot}, die übrigen haben Pflanzen aus {sungrass}.',
    CRYPT:
      'Ein Grabmal mit einer Rüstung. Wenn du es öffnest, erscheint {wraith}, einer oder mehrere.',
    STATUE:
      'Eine Reihe von Statuen und eine belebte Statue, die ihre Waffe bewacht. Töte sie, um die Waffe zu bekommen.',
    POOL: 'Ein gefluteter Raum mit Riesenpiranhas und einem Preis auf einem Podest am anderen Ende, mit einer Chance von {chest} in einer Truhe.',
    RAT_KING: 'Der Truhenschatz des Königs der Ratten. Eine der Truhen ist ein Mimik.',
    WEAK_FLOOR:
      'Etwa zur Hälfte Abgrund. Wenn du hier hineinspringst oder fällst, landest du meist in einer Grube auf der nächsten Ebene.',
    PIT: 'Hier landest du, wenn du durch einen brüchigen Boden fällst. In den Gebeinen liegen der Schlüssel und etwas Beute; ist etwas davon verflucht, kommt ein Spuk heraus.',
    ALTAR:
      'Ein Opferfeuer auf einer Plattform, umgeben von Abgrund (auf der Ebene vor einem Boss von hohem Gras). Eine Kreatur, die ins Feuer tritt, wird markiert; stirbt sie mit der Markierung, ist das ein Opfer. Nach genug Opfern gibt es eine Belohnung.',
  },
  door: {
    LOCKED: 'Verschlossene Tür.',
    BARRICADE: 'Der Durchgang ist durch eine Barrikade oder ein Bücherregal versperrt.',
    HIDDEN: 'Versteckte Tür; du musst suchen, um sie zu finden.',
    PLAIN: 'Normale Tür, eventuell versteckt.',
    OPEN: 'Normale Tür, nie versteckt.',
    ALTAR:
      'Eine Tür gibt es nur, wenn ein normaler Raum angrenzt ({chance}); sie kann versteckt sein.',
    PIT: 'Von außen verschlossen. Der Schlüssel ({key}) liegt in den Gebeinen drinnen, damit wieder herauskommt, wer hineingefallen ist.',
  },
  provided: 'Auf dieser Ebene gibt es außerdem den Gegenstand {item}.',
  vaultKey:
    'Für die Truhen brauchst du außerdem einen Schlüssel, der auf dieser Ebene liegt: {key}.',
  floorsSeen: 'Ebenen {floors}, je {chance}; mindestens einmal pro Spiel: {game}.',
  contents: 'Inhalt',
  kindColumn: 'Art',
  inRoom: 'Im Raum',
  kind: {
    weapons: 'Waffen',
    armor: 'Rüstungen',
    potions: 'Tränke',
    scrolls: 'Schriftrollen',
    wands: 'Zauberstäbe',
    rings: 'Ringe',
    food: 'Essen',
  },
  piles: 'Stapel von Gegenständen: {count}.',
  creatures: 'Darin:',
  count: 'Anzahl: {count}.',
  containers: 'Behälter:',
  heap: {
    CHEST: 'Truhe',
    MIMIC: 'Mimik',
    TOMB: 'Grabmal',
    SKELETON: 'Gebeine',
    LOCKED_CHEST: 'Verschlossene Truhe',
    CRYSTAL_CHEST: 'Kristalltruhen',
  },
  water: {
    health:
      'Trinken: volle Gesundheit; Vergiftung, Verkrüppelung, Schwäche und Blutung enden, Flüche auf angelegten Gegenständen werden gebrochen und der Hunger ist weg. Wirfst du den Gegenstand {vial} hinein, wird er gefüllt.',
    awareness:
      'Trinken: Waffe, Rüstung und Ringe, die du trägst, werden identifiziert, du erfährst, welche mitgeführten Gegenstände verflucht sind, Geheimnisse der Ebene werden aufgedeckt und du spürst {turns} Züge lang Gegenstände. Ein hineingeworfener Gegenstand wird identifiziert.',
    transmutation:
      'Trinken: Dein Held ist {turns} Züge lang verkleidet. Ein hineingeworfener Gegenstand wird zu einem anderen derselben Art: Waffe, Schriftrolle, Trank, Ring, Zauberstab oder Samen. Aufwertungen bleiben erhalten (bei einem Zauberstab verfällt eine negative Stufe).',
  },
  swapColumn: 'Hineingeworfen',
  resultColumn: 'Ergebnis',
  swapNote:
    '{sword} und Fernkampfwaffen verändern sich nicht. {upgrade} und {enchant} werden ineinander verwandelt; {strength} verwandelt sich in {might}.',
  altarNeed: 'Zu opfernde Erfahrung',
  altarWorth:
    'Jedes geopferte Monster zählt mit seiner Erfahrung mal {times}. Ist deine Stufe zu hoch, als dass es dir noch Erfahrung gibt, zählt es nichts. Die Markierung hält {turns} Züge und wird erneuert, solange die Kreatur im Feuer bleibt, und solange etwas im Feuer steht, kommen die anderen Monster herbei. Auch der Held zählt als Opfer.',
  altarReward: 'Belohnung: {item}.',
  altarMark:
    'Die Markierung bekommst du, wenn du im Feuer stehst. Ein markierter Held gibt sie an alles weiter, was er mit einem Nahkampfangriff (auch mit bloßen Händen) oder mit einer Fernkampfwaffe trifft, aber nicht durch das Abfeuern eines Zauberstabs. Siehe: {mark}.',
  altarAfter:
    'Nach der Belohnung erlischt das Feuer und markiert nichts Neues. Laufende Markierungen wirken weiter: Jedes markierte Monster, das stirbt und dir noch Erfahrung gibt, bringt noch einmal den Gegenstand {item}. Lädst du nach der Belohnung einen Spielstand oder verlässt du die Ebene, landet eine spätere Schriftrolle nicht mehr hier und ist meist nicht erreichbar.',
  respawnTitle: 'Neue Monster und Nacht',
  respawn:
    'Alle {day} Züge prüft der Dungeon die Ebene: Sind dort weniger Monster als ihr Höchstwert, erscheint ein weiteres in einem normalen Raum außerhalb deiner Sicht und wandert umher. Der Höchstwert wird bei jeder Prüfung neu aus demselben Bereich gewählt wie die Anzahl der Monster der Ebene. Monster in Spezialräumen und Charaktere zählen mit.',
  respawnNone: 'Auf den Ebenen {floors} erscheinen keine neuen Monster.',
  night:
    'Ob Nacht ist, wird bei jedem Betreten einer Ebene entschieden, auch beim Fortsetzen eines Spielstands: Es ist Nacht, wenn die Uhr deines Geräts vor {hour} Uhr morgens steht, und das bleibt so, solange du auf dieser Ebene bist. Nachts wird alle {night} Züge geprüft, beim Betreten einer Ebene ohne Boss wirst du gewarnt, getötete Gegner zählen zusätzlich für eines der Abzeichen, und die Oberfläche, an die du zurückkehrst, wird bei Nacht gezeigt.',
  respawnAmulet:
    'Sobald du den Gegenstand {amulet} hast, gilt der nächtliche Abstand zu jeder Uhrzeit, und neue Monster laufen dorthin, wo du bist.',
  torch: 'Eine brennende Fackel erhöht deine Sichtweite auf mindestens {cells} Felder.',
  usualView:
    'Ohne die Herausforderung „{challenge}“ beträgt die Sichtweite auf den meisten Ebenen {cells} Felder; Ebenen, auf denen sie kürzer ist, geben das an.',
  questSure: '{npc} erscheint einmal pro Spiel, auf einer der Ebenen {floors}.',
  questMostly:
    '{npc} erscheint höchstens auf einer der Ebenen {floors}; er kommt in {chance} der Spiele vor.',
  noSpawn:
    'Diese Ebene erhält nicht das Essen und die anderen Gegenstände, die eine normale Ebene bekommt. Was davon hier fällig wäre, geht verloren.',
  floorsMostly: 'Viel häufiger auf den Ebenen {floors}: {chance}.',
  goods: 'Waren und Preise stehen bei den Ebenen mit Laden: {floors}.',
  dewVial: '{item}: genau einmal pro Spiel, auf einer der Ebenen {floors}.',
  bossExit:
    'Der Ausgang ist verschlossen; der Boss hinterlässt den Schlüssel, der ihn öffnet: {key}.',
  priceHead: 'Preis (nicht identifiziert / identifiziert)',
  mustHave:
    'Lagerräume, Gruben, Fallenräume und Becken können Dinge enthalten, die die Ebene unterbringen muss (Schlüssel, Essen, Tränke der Stärke, Schriftrollen der Verbesserung und so weiter); Bibliotheken nur deren Schriftrollen, Labore nur deren Tränke.',
  shopPeople: 'Darin: {keeper}; auf Ebene {depth}: {imp}.',
  gardenShadows:
    'Solange kein Gegner in Sicht ist, gibt dir das Stehen im Licht den Effekt {shadows}.',
  rulesTitle: 'Regeln für alle',
  floorsColumn: 'Ebenen',
  regionColumn: 'Region',
  totalsNote:
    'Durchschnittliche Anzahl der Schriftrollen der Verzauberung, die pro Region erzeugt werden, aus den untersuchten Spielen.',
  startNote:
    'Die Anzahl der Monster sagt, wie viele bei deiner Ankunft da sind, ohne die Spezialräume. Getötete werden nach und nach ersetzt.',
  variantNames: 'Seltene Varianten: {names}',
  trapFloors: 'Ebenen: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Eine verschlossene Tür öffnest du mit einem Schlüssel von derselben Ebene: {key}.',
    door: 'Chance auf eine versteckte Tür: keine auf Ebene {first}, auf den Ebenen {rising} von {early} auf {last} steigend, ab Ebene {fixed} dann {later}. Der Laden auf Ebene {depth} hat nie eine.',
    barricade:
      'Barrikaden und Bücherregale kannst du niederbrennen: Auf derselben Ebene liegt dafür der Gegenstand {item}.',
  },
  usualFloors:
    'Wenn bei einem Raum nichts anderes steht, kann er auf den Ebenen {floors} vorkommen.',
  floorsUsual: 'Chance pro Ebene: {chance}; mindestens einmal pro Spiel: {game}.',
  quantity: 'Anzahl',
  from: {
    fireTrap: 'Feuerfalle',
    paralyticTrap: 'Falle mit lähmendem Gas',
    fire: 'Feuer',
    paralyticGas: 'Lähmungsgas',
    confusionGas: 'Verwirrungsgas',
    freezing: 'Gefrieren',
    web: 'Spinnennetz',
    regrowth: 'Nachwachsende Pflanzen',
    foliage: 'Das Licht eines Gartens',
    sacrificialFire: 'Opferfeuer',
    poisonTrap: 'Giftpfeil-Falle',
    grippingTrap: 'Fesselfalle',
    chasm: 'Sturz in einen Abgrund',
    highGrass: 'Hohes Gras niedertreten',
    wardenOnly: 'Nur Wächterin',
    transmutationWell: 'Brunnen der Verwandlung',
  },
} satisfies WikiTranslation<typeof en>;
