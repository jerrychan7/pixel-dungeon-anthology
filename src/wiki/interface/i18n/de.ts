import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Was jedes Element auf dem Bildschirm ist und was beim Antippen passiert.',
    alt: 'Der Dungeon-Bildschirm mit nummerierten Teilen. Die Liste darunter erklärt jede Nummer.',
  },
  head: {
    parts: 'Die Teile des Bildschirms',
    more: 'Nur manchmal sichtbar',
    icons: 'Nach Symbol suchen',
    marks: 'Zeichen auf der Karte',
    numbers: 'Farben der schwebenden Texte',
    messageColors: 'Farben der Meldungen',
    tap: 'Antippen der Karte',
    gestures: 'Touchscreen',
    mouse: 'Maus',
    keyboard: 'Tastatur',
    aiming: 'Werfen und Feuern über den Schnellzugriff',
    stopping: 'Anhalten, ausruhen und weitergehen',
    camera: 'Ansicht verschieben und zoomen',
    notAvailable: 'Nicht in diesem Spiel',
    bag: 'Rucksack',
    itemSlot: 'Zahlen und Farben auf Gegenständen',
    item: 'Gegenstandsfenster',
    wikiLink: 'Wiki-Schaltfläche in Fenstern',
    gameMenu: 'Spielmenü',
    settings: 'Einstellungen',
    title: 'Hauptmenü',
    chooseHero: 'Heldenwahl',
    rankings: 'Rangliste',
    badges: 'Abzeichen',
  },
  next: {
    controls: 'Weiter: {page}',
  },
  name: {
    hero: 'Porträt',
    compass: 'Kompass',
    level: 'Heldenstufe',
    experience: 'Erfahrungsbalken',
    statusIcons: 'Effektsymbole',
    depth: 'Nummer der Ebene',
    keys: 'Schlüssel',
    menu: 'Menü',
    enemies: 'Sichtbare Gegner',
    pickup: 'Aufsammeln',
    resume: 'Weiter',
    attack: 'Angreifen',
    messages: 'Meldungen',
    wait: 'Warten',
    search: 'Suchen',
    examine: 'Untersuchen',
    backpack: 'Rucksack',
    secondQuickslot: 'Zweiter Schnellzugriff',
    quickslot: 'Schnellzugriff',
    busy: 'Beschäftigt',
    prompt: 'Hinweisleiste',
    cancel: 'Abbrechen',
    gold: 'Gold',
    banners: 'Banner und Hinweise',
    crosshair: 'Fadenkreuz',
    asleep: 'Schlafend',
    alert: 'Hat dich bemerkt',
    targetHealth: 'Lebensbalken über einem Kopf',
    searched: 'Durchsuchtes Feld',
    fog: 'Schwarze und abgedunkelte Felder',
    'tab-backpack': 'Reiter Rucksack',
    'tab-seeds': 'Reiter Samenbeutel',
    'tab-scrolls': 'Reiter Schriftrollen-Rolle',
    'tab-wands': 'Reiter Stabtasche',
    'tab-keys': 'Reiter Schlüsselbund',
    'journal-depth': 'Ebene im Tagebuch',
    'title-settings': 'Einstellungen im Hauptmenü',
    exit: 'Zurück oder verlassen',
    'challenges-off': 'Herausforderungen, keine aktiv',
    'challenges-on': 'Herausforderungen, einige aktiv',
    starving: 'Verhungernd',
  },
  part: {
    hero: 'Dein Held, wie er gerade aussieht; das ändert sich mit der Rüstung. Bei sehr wenig Gesundheit wird er rot und tropft. Tippe darauf, um das Heldenfenster zu öffnen.',
    compass:
      'Zeigt von der Mitte der Ansicht zur Treppe nach unten. Er erscheint, sobald du die Treppe gesehen hast oder eine Schriftrolle der magischen Kartographie sie aufgedeckt hat.',
    level: 'Die Stufe deines Helden.',
    experience: 'Die dünne Linie am oberen Rand. Ist sie voll, steigst du eine Stufe auf.',
    health: 'Deine Gesundheit. Hier steht keine Zahl; das Heldenfenster zeigt eine.',
    statusIcons:
      'Was gerade auf deinen Helden wirkt. Die verbleibende Dauer wird nicht angezeigt. Die Namen stehen im Heldenfenster auf dem Reiter {tab}.',
    depth: 'Die Ebene, auf der du bist.',
    keys: 'Wie viele Eisenschlüssel für diese Ebene du trägst. Andere Schlüssel werden hier nicht gezählt; sieh im Rucksack nach.',
    menu: 'Öffnet das Spielmenü.',
    enemies:
      'Wie viele Gegner du sehen kannst, auch schlafende. Jedes Antippen bewegt die Ansicht zum nächsten und zeigt einen Lebensbalken über ihm; hat er den Balken schon, entfernt das Antippen ihn.',
    pickup: 'Unter deinen Füßen liegt etwas. Tippe darauf, um es aufzusammeln oder zu öffnen.',
    resume:
      'Erscheint, wenn das Spiel deinen Helden angehalten hat, zum Beispiel weil ein neuer Gegner in Sicht kam. Tippe darauf, um weiterzumachen. Hast du ihn selbst durch Antippen angehalten, erscheint die Schaltfläche nicht.',
    attack:
      'Greift das abgebildete Monster an, das neben deinem Helden steht. Stehen mehrere neben dir, wird eines zufällig gewählt; es bleibt, bis es nicht mehr neben dir steht oder du ein anderes triffst.',
    messages:
      'Was gerade passiert ist. Neue Zeilen verdrängen alte, und du kannst nicht zurückblättern. Das Bild zeigt keine Meldung.',
    wait: 'Tippe darauf, um einen Zug verstreichen zu lassen. Halte die Schaltfläche gedrückt, um dich auszuruhen, bis deine Gesundheit voll ist, du am Verhungern bist, du verletzt wirst oder ein neuer Gegner in Sicht kommt.',
    search: {
      one: 'Durchsucht die Umgebung deines Helden nach versteckten Türen, Fallen und Objekten. Was in Reichweite und in Sicht ist, wird immer gefunden. Das dauert mindestens {n} Zug.',
      other:
        'Durchsucht die Umgebung deines Helden nach versteckten Türen, Fallen und Objekten. Was in Reichweite und in Sicht ist, wird immer gefunden. Das dauert mindestens {n} Züge.',
    },
    examine:
      'Tippe darauf und dann auf ein Feld, um zu lesen, was dort ist. Das kostet keinen Zug.',
    backpack:
      'Antippen öffnet den Rucksack. Gedrückt halten öffnet den Katalog der Tränke und Schriftrollen.',
    secondQuickslot:
      'Schalte ihn in den Einstellungen im Spiel ein. Bleibt er leer, ist er wieder ausgeschaltet, nachdem du das Spiel verlassen und fortgesetzt hast.',
    quickslot:
      'Benutzt den Gegenstand darin. Ist er leer oder der Gegenstand aufgebraucht, kannst du durch Antippen einen wählen. Gedrückt halten, um ihn zu wechseln.',
    busy: 'Kreisende Punkte unter dem Porträt bedeuten, dass dein Held beschäftigt ist; die Werkzeugleiste ist abgedunkelt und reagiert nicht.',
    prompt: 'Erscheint, wenn du ein Feld wählen musst, und sagt wofür. Das Kreuz bricht ab.',
    gold: 'Ändert sich dein Gold, erscheint die Menge kurz über der Rucksack-Schaltfläche. Aufgesammelte Dinge fliegen in diese Schaltfläche.',
    banners:
      'Große Banner melden einen besiegten Boss und das Spielende, und unter dem letzten startet eine Schaltfläche ein neues Spiel. Ein Banner erscheint auch, wenn du ein Abzeichen erhältst. Fehlgeschlagenes Speichern wird unter der Statusleiste gemeldet.',
  },
  mark: {
    asleep: 'Über einem Monster: Es schläft. Über deinem Helden: Er ruht sich aus.',
    alert:
      'Das Monster hat gerade etwas bemerkt: Es hat deinen Helden gesehen oder wurde von einem Geräusch angelockt. Das Zeichen verschwindet, wenn das Monster am Zug ist.',
    targetHealth:
      'Grün ist die restliche Gesundheit. Der Balken erscheint bei dem Monster, das du im Nahkampf getroffen, beworfen oder mit der Gegner-Schaltfläche gewählt hast oder auf das du gefeuert hast. Nur ein Monster hat ihn zur selben Zeit.',
    crosshair: 'Der Schnellzugriff zielt auf dieses Monster.',
    searched: 'Gerade durchsuchte Felder blinken blau.',
    fog: 'Schwarz: nicht besucht und unbekannt. Abgedunkelt: besucht, aber außer Sicht, und Monster dort werden nicht angezeigt. Abgedunkelt und bläulich: nicht besucht, aber durch eine Schriftrolle der magischen Kartographie aufgedeckt.',
    noLost:
      'Für ein Monster, das deine Spur verloren hat, gibt es kein Zeichen. Mit der Schaltfläche {button} siehst du, was es gerade tut.',
  },
  numbers: {
    intro: 'Text, der über einem Kopf aufsteigt:',
  },
  floating: {
    default: 'Weiß: Warten und Suchen.',
    positive: 'Grün: Heilung, Erfahrung, eine neue Stufe und gute Effekte.',
    neutral: 'Gelb: ein ausgewichener oder absorbierter Angriff und aufgesammeltes Gold.',
    warning:
      'Orange: Schaden, nach dem mehr als die Hälfte der Gesundheit bleibt. Die Farbe zeigt, was übrig ist, nicht wie hart der Treffer war.',
    negative:
      'Rot: Schaden, nach dem höchstens die Hälfte der Gesundheit bleibt, und schlechte Effekte.',
  },
  log: {
    info: 'Weiß: ein gewöhnliches Ereignis.',
    positive: 'Grün: etwas Gutes.',
    warning: 'Orange: eine Warnung.',
    negative: 'Rot: etwas Schlechtes.',
    highlight: 'Gelb: etwas, das du beachten solltest.',
  },
  controls: {
    intro: 'Wie du per Touchscreen, mit der Maus und mit der Tastatur spielst.',
  },
  tap: {
    intro: 'Tippe oder klicke auf ein Feld. Die erste passende Zeile bestimmt, was dein Held tut:',
    pot: 'Ein Alchemiekessel: Sobald du ihn sehen kannst, wählst du direkt einen Samen zum Brauen; sonst gehst du zuerst hin.',
    char: 'Eine Kreatur in Sicht: ein Monster angreifen oder zu einem Questgeber oder Händler gehen und mit ihm sprechen.',
    heap: 'Ein Gegenstand in Sicht: hingehen und ihn aufsammeln, kaufen oder öffnen, auch wenn er unter deinen Füßen liegt.',
    door: 'Eine verschlossene Tür: hingehen und aufschließen.',
    stairs:
      'Treppe: hingehen und hinauf- oder hinabsteigen, ohne weitere Nachfrage. Der Weg nach oben auf der ersten Ebene führt nur hinaus, wenn du das Amulett trägst.',
    else: 'Alles andere: dorthin gehen. Schwarze, unbekannte Felder sind nicht erreichbar. Bei einem Abgrund neben dir wirst du erst gefragt, ob du springen willst.',
    busy: 'Ist dein Held gerade beschäftigt, hält ihn ein Antippen irgendwo nur an.',
  },
  col: {
    want: 'Ziel',
    how: 'So geht es',
  },
  want: {
    walk: 'Gehen, angreifen, aufsammeln, öffnen',
    pan: 'Ansicht verschieben',
    zoom: 'Karte zoomen',
    hold: 'Schaltfläche lange drücken',
    stop: 'Deinen Helden anhalten',
    close: 'Fenster schließen',
    menu: 'Menü öffnen',
    bag: 'Rucksack öffnen',
    focus: 'Zwischen Schaltflächen wechseln',
  },
  how: {
    tapCell: 'Feld antippen',
    clickCell: 'Feld anklicken',
    noKeys: 'Nicht möglich; nur die Werkzeugleiste und die Schaltflächen am Rand funktionieren',
    dragFinger: 'Mit einem Finger ziehen',
    dragMouse: 'Mit gedrückter Maustaste ziehen',
    pinch: 'Mit zwei Fingern auf- oder zuziehen',
    zoomButtons: 'Zoom-Schaltflächen in den Einstellungen benutzen',
    holdFinger: { one: '{n} Sekunde gedrückt halten', other: '{n} Sekunden gedrückt halten' },
    holdMouse: {
      one: '{n} Sekunde gedrückt halten oder Rechtsklick',
      other: '{n} Sekunden gedrückt halten oder Rechtsklick',
    },
    shiftEnter: 'Bei fokussierter Schaltfläche Umschalt und Eingabetaste drücken',
    tapAnywhere: 'Irgendwo auf die Karte tippen',
    clickAnywhere: 'Irgendwo auf die Karte klicken',
    esc: 'Esc drücken',
    tapOutside: 'Außerhalb davon tippen',
    clickOutside: 'Außerhalb davon klicken',
    menuButton: 'Menü-Schaltfläche antippen',
    clickMenuButton: 'Menü-Schaltfläche anklicken',
    escMenu: 'Esc drücken, wenn es nichts abzubrechen gibt',
    bagButton: 'Rucksack-Schaltfläche antippen',
    clickBagButton: 'Rucksack-Schaltfläche anklicken',
    menuKey:
      'Die Kontextmenütaste drücken; sie öffnet die zuletzt angesehene Tasche, erneutes Drücken schließt sie',
    tab: 'Tab und Umschalt mit Tab; Eingabetaste oder Leertaste drückt. In Reitern: Pfeiltasten, Pos eins und Ende',
  },
  android:
    'Die Zurück-Geste oder Zurück-Taste von Android wirkt wie Esc, wenn der Browser das unterstützt. Auf dem iPhone verlässt du durch Zurückwischen die Seite.',
  closableWhere:
    'Einige Fragen brauchen eine Antwort: Tippen außerhalb oder Esc schließt sie nicht.',
  longPressWhere:
    'Lange drücken kannst du nur die Schaltflächen für Warten, Rucksack und Schnellzugriff sowie Gegenstände im Rucksack.',
  aiming: {
    first:
      'Liegt eine Fernkampfwaffe oder ein Zauberstab im Schnellzugriff, tippe einmal darauf, um zu zielen. Kann ein sichtbarer Gegner getroffen werden, erscheint ein Fadenkreuz auf dem Platz und auf diesem Gegner.',
    second:
      'Tippe noch einmal auf den Platz, um auf ihn zu werfen oder zu feuern, oder tippe selbst auf ein Feld. Ohne Fadenkreuz musst du ein Feld wählen.',
    which:
      'Das letzte Ziel bleibt, solange es noch getroffen werden kann; sonst wird der erste treffbare Gegner gewählt, nicht immer der nächste.',
    cancel: 'Das Kreuz auf der Hinweisleiste oder Esc bricht ab.',
  },
  stopping: {
    text: 'Dein Held bleibt von selbst stehen, wenn ein neuer Gegner in Sicht kommt; mit der Schaltfläche {button} geht es dann weiter. Auch Antippen oder Esc hält ihn an.',
    rest: 'Halte die Schaltfläche {button} gedrückt, um dich auszuruhen. Währenddessen steht „Zz“ über deinem Helden.',
    windows:
      'Das Spiel pausiert nicht, während ein Fenster offen ist. Ein Held auf einem langen Weg läuft weiter, sogar die Treppe hinab, und das Fenster zeigt den Stand vom Öffnen.',
  },
  camera: {
    text: 'Nachdem du die Ansicht gezogen oder mit zwei Fingern gezoomt hast, folgt sie deinem Helden nicht mehr; nach einem Schritt folgt sie wieder. Zoomen kannst du die Karte mit zwei Fingern oder mit den Schaltflächen in den Einstellungen.',
  },
  no: {
    bossBar:
      'Bosse haben keinen eigenen Lebensbalken; ihrer steht über dem Kopf wie bei jedem Monster.',
    turns: 'Effekte zeigen nicht, wie viele Züge noch übrig sind.',
    minimap: 'Es gibt keine Minikarte; ziehe die Ansicht, um dich umzusehen.',
    keys: 'Mit der Tastatur kannst du deinen Helden nicht bewegen, und für Suchen oder Warten ist keine Buchstabentaste belegt. Das Mausrad zoomt nicht. Gamepads werden nicht unterstützt.',
    tooltips: 'Fährst du mit der Maus über eine Schaltfläche, erscheint kein Tooltip.',
    scrollback: 'Zu alten Meldungen kann nicht zurückgeblättert werden.',
  },
  windows: {
    intro: 'Was die Zahlen im Rucksack bedeuten und was jedes Fenster und Menü enthält.',
  },
  bag: {
    text: 'Die ersten vier Plätze sind für Waffe, Rüstung und zwei Ringe; leere zeigen deren Umriss. Der letzte Platz ist dein Gold. Beutel, Behälter und Schlüsselbunde, die du besitzt, bringen eigene Reiter.',
    hold: 'Halte einen Gegenstand gedrückt, der in den Schnellzugriff passt, um ihn in den ersten Platz zu legen; der Rucksack schließt sich.',
  },
  slot: {
    alt: 'Ein Gegenstand mit je einer Zahl an vier Stellen.',
    quantity:
      'Anzahl; übrige und höchste Ladungen eines Zauberstabs (Fragezeichen, wenn unbekannt); wie voll die Tauflasche ist; die Ebene, zu der ein Schlüssel gehört.',
    strength:
      'Stärkeanforderung einer Waffe oder Rüstung. Nach einem Doppelpunkt ist der Wert genau und rot, wenn du zu schwach bist; in Orange mit Fragezeichen ist er nur das Übliche für diese Art.',
    level:
      'Aufwertungsstufe: grün über null, rot darunter, orange, wenn kaputt. Bei null steht nichts, außer der Gegenstand ist als verflucht bekannt.',
    durability:
      'Drei kleine Quadrate zeigen die Haltbarkeit: Je weniger grüne, desto abgenutzter. Sie fehlen, solange die Stufe unbekannt ist.',
    equipped: 'Hellerer Hintergrund: Du trägst den Gegenstand.',
    unidentified: 'Violett: nicht identifiziert.',
    cursed: 'Rot: als verflucht bekannt.',
    faded: 'Blasses Symbol und blasse Zahlen: Der Gegenstand kann gerade nicht gewählt werden.',
  },
  item: {
    text: 'Der Name hat die Farbe der Aufwertungsstufe, und der Balken darunter ist die Haltbarkeit. Die Schaltflächen zeigen, was du tun kannst; die gelbe ist das, was der Schnellzugriff damit tut.',
  },
  hero: {
    text: 'Stärke, Leben, Erfahrung, gesammeltes Gold und tiefste Ebene; eine zweite Seite listet deine Effekte auf. Von hier aus öffnest du {catalogue} und {journal}.',
  },
  catalogue: {
    text: 'Alle Tränke und Schriftrollen. Bekannte zeigen ihr Aussehen und öffnen sich beim Antippen; die, die du trägst, zeigen die Anzahl und können von hier benutzt werden. Unbekannte zeigen ein Fragezeichen mit ihrem Namen und lassen sich nicht öffnen.',
    busy: 'Solange dein Held beschäftigt ist, tun die hier geöffneten Aktionsschaltflächen nichts.',
  },
  journal: {
    text: 'Auf welcher Ebene die Brunnen, Alchemiekessel, Gärten, Statuen, Opferfeuer und Questgeber sind, die du gefunden hast; die aktuelle Ebene ist hervorgehoben. Ein Eintrag verschwindet, sobald er aufgebraucht oder erledigt ist. Läden werden nicht aufgeführt.',
  },
  examine: {
    text: 'Ein Monster zeigt seine Beschreibung, Gesundheit, Effekte und was es gerade tut. Tippst du deinen eigenen Helden an, öffnet sich das Heldenfenster. Sonst liest du über den Gegenstand, die Pflanze oder den Boden. Außer Sicht wird nur der Boden genannt, und nicht besuchte Orte gelten als unbekannt.',
  },
  wikiLink: {
    text: 'Fenster zu einem Gegenstand, einem Monster, einer Pflanze oder manchen Bodenarten, auch die aus dem Katalog geöffneten, haben rechts in der Titelzeile eine kleine graue Schaltfläche Wiki, wenn das Wiki die Sache behandelt. Sie öffnet den Eintrag in einem neuen Tab; dein Spiel bleibt, wo es ist.',
    unknown:
      'Bei einem Trank, einer Schriftrolle, einem Zauberstab oder einem Ring, den du nicht identifiziert hast, öffnet sie nur die Seite zu dieser Art. Truhen, Grabmale, Gebeine sowie nicht gefundene Fallen oder Türen haben keine Schaltfläche. Die Kauf- und Verkaufsfenster des Ladens haben auch keine; beim Untersuchen angebotener Waren erscheint aber eine.',
  },
  menu: {
    settings: 'Öffnet die Einstellungen.',
    challenges: 'Zeigt die Herausforderungen dieses Spiels; nur vorhanden, wenn welche aktiv sind.',
    wiki: 'Öffnet dieses Wiki in einem neuen Tab.',
    start: 'Startet ein neues Spiel; nur, nachdem dein Held gestorben ist.',
    rankings: 'Öffnet die Rangliste; nur, nachdem dein Held gestorben ist.',
    mainMenu: 'Führt zum Hauptmenü. Das Spiel wird gespeichert.',
    return: 'Schließt das Menü.',
  },
  settings: {
    inGame: 'Im Spiel:',
    title: 'Im Hauptmenü:',
  },
  set: {
    zoomOut: 'Verkleinert die Karte.',
    defaultZoom: 'Zurück zur üblichen Größe.',
    zoomIn: 'Vergrößert die Karte.',
    scaleUp: 'Vergrößert die Oberfläche um eine Stufe.',
    immersive: 'Vollbild. Fehlt, wenn der Browser das nicht kann.',
    music: 'Musik an oder aus.',
    sound: 'Toneffekte an oder aus.',
    brightness: 'Macht den Dungeon heller.',
    quickslot: 'Zeigt den zweiten Schnellzugriff.',
    language: 'Ändert die Sprache des Spiels.',
    agent:
      'Ob eine KI in deinem Browser das Spiel sehen und spielen darf. An, solange du es nicht ausschaltest.',
  },
  title: {
    text: 'Vier Einträge: {play}, {rankings}, {badges} und {about}. In einer oberen Ecke liegen {settings}, die Sprachtaste und die Schaltfläche {wiki}, die dieses Wiki in einem neuen Tab öffnet; der Pfeil in der anderen führt zur Startseite der Website zurück.',
  },
  choose: {
    text: 'Tippe auf eine Klasse, um sie zu wählen, und noch einmal, um über sie zu lesen. Jede Klasse hat ihren eigenen Spielstand, und ein neues Spiel löscht ihn. Die Schaltfläche für Herausforderungen funktioniert, nachdem du ein Spiel gewonnen hast. Manche Klassen müssen erst freigeschaltet werden. Beim ersten Start eines neuen Spiels wird eine Geschichte auf schwarzer Seite gezeigt; schließe sie, um den Dungeon zu betreten.',
  },
  rankings: {
    text: 'Die besten Spiele nach Punktzahl, je eine Zeile, mit einem Leuchten hinter dem neuesten. Tippe auf eine Zeile für die Zahlen, die Ausrüstung und die darin erhaltenen Abzeichen.',
  },
  badges: {
    text: 'Deine Abzeichen stehen vorn; tippe eines an, um zu lesen, wie du es bekommen hast. Die anderen sind ausgegraut und lassen sich nicht öffnen.',
  },
  pages: {
    back: 'Auf diesen Seiten führt der Pfeil in der Ecke zurück, ebenso Esc. Im Hauptmenü schließt Esc nur Fenster.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Mehr dazu: {page}',
} satisfies WikiTranslation<typeof en>;
