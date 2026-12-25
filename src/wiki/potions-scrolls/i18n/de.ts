import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Mögliches Aussehen',
  scrollLooks: 'Mögliche Runen',
  drinking: 'Trinken',
  throwing: 'Werfen',
  reading: 'Lesen',
  where: 'Fundorte',
  potionShare: 'Anteil an Zufallstränken',
  scrollShare: 'Anteil an Zufallsschriftrollen',
  notRandom: 'Erscheint nie zufällig',
  notSold: 'Wird nicht verkauft',
  startKnown: 'Von Anfang an identifiziert bei: {classes}',
  region: 'Ebenen',
  count: 'Anzahl',
  average: 'Durchschnitt',
  quota: 'Fest eingeplant pro Region, gezählt über ein ganzes Spiel:',
  lost: 'Auf Ebene {depth} wird nie ausgelegt, was für sie eingeplant ist; dieser Anteil geht also verloren.',
  inShop: 'Jeder Laden verkauft davon mindestens {n}.',
  inRoom: 'Auf einer Ebene mit diesem Raum liegt außerdem ein solcher Trank: {room}',
  brew: {
    one: '{pot}: {n} Samen dieser Sorte ergibt mit einer Chance von {chance} diesen Trank: {seed}',
    other:
      '{pot}: {n} Samen dieser Sorte ergeben mit einer Chance von {chance} diesen Trank: {seed}',
  },
  brewOne:
    '{pot}: Ein Samen dieser Sorte und {others} andere Samen ergeben mit einer Chance von {chance} diesen Trank: {seed}',
  fromWell: 'Du bekommst diesen Gegenstand, wenn du Folgendes in einen {well} wirfst: {from}',
  fromAltar: 'Belohnung dafür, in diesem Raum genug Kreaturen zu opfern: {room}',
  noHealing: 'Bei der Herausforderung „{challenge}“ wird er durch Gold ersetzt.',
  // 药水页开头。
  potionRandom:
    'Welche Farbe zu welchem Trank gehört, wird in jedem Spiel neu gemischt. Solange du einen Trank nicht kennst, heißt er nach seiner Farbe.',
  potionUnknownPrice: 'Jeder nicht identifizierte Trank ist gleich viel wert:',
  potionThrowRule:
    'Ein geworfener Trank zerbricht dort, wo er landet. In einem Brunnen oder Abgrund zerbricht er nicht. Wirfst du ihn auf deine eigenen Füße, ist das dasselbe, wie ihn zu trinken.',
  potionAsk:
    'Bei bekannten Tränken wird nachgefragt, bevor du diese trinkst: {harmful}. Ebenso, bevor du diese wirfst: {helpful}.',
  potionWell:
    'Wirfst du einen Trank in einen {well}, kommt ein anderer heraus. Ausnahmen: {strength} und {might} ergeben beide {might}.',
  // 每种药水。
  healDrink: 'Stellt die ganze Gesundheit wieder her und entfernt diese Effekte: {effects}',
  expDrink: {
    one: 'Du steigst {n} Stufe auf.',
    other: 'Du steigst {n} Stufen auf.',
  },
  strengthDrink: 'Dauerhaft +{n} Stärke.',
  mightDrink: 'Dauerhaft +{str} Stärke und +{hp} maximale Gesundheit.',
  buffDrink: 'Du erhältst für {turns} Züge den Effekt {effect}.',
  invisibilityEnds:
    'Ist ein Gegner in Sicht, endet der Effekt, wenn du im Nahkampf angreifst, einen Zauberstab benutzt, eine Schriftrolle liest oder mit der Kriegerrüstung den Heldensprung machst. Fernkampfwaffen beenden ihn nicht.',
  noEffectThrown:
    'Wirfst du diese Tränke irgendwo anders hin als auf deine eigenen Füße, zerbrechen sie nur, wirken auf niemanden und bleiben nicht identifiziert: {list}',
  breaksInSight: 'Siehst du einen dieser Tränke zerbrechen, ist er identifiziert: {list}',
  asDrunk: 'Trinkst du einen dieser Tränke, zerbricht er zu deinen eigenen Füßen: {list}',
  gasSpread:
    'Setzt eine Wolke frei, die sich ausbreitet. Auf freier Fläche bedeckt sie bis zu {tiles} Felder und ist nach etwa {turns} Zügen verflogen; Wände ändern beides.',
  toxicHurts:
    'Kreaturen in der Wolke, auch du, erleiden in jedem Zug Schaden, außer wenn sie immun sind. Er steigt mit der maximalen Gesundheit und der Ebene:',
  maxHealth: 'Max. Gesundheit {n}',
  paralyses:
    'Kreaturen in der Wolke, auch du, erhalten den Effekt {effect}, außer wenn sie immun sind. Er hält nach dem Verlassen der Wolke noch {turns} Züge an. Erlittener Schaden kann ihn früher beenden.',
  gasesCancel:
    'Wo sich die Gase treffen, vertreibt das Gas ({toxic}) dünneres Gas ({paralytic}) und wird selbst nicht dünner.',
  flameBreaks:
    'Setzt das Feld in Brand; ist nichts Brennbares da, hält das Feuer {turns} Züge an. Es greift auf brennbare Dinge daneben über, etwa Gras und Türen.',
  burningDoes:
    'Eine Kreatur im Feuer erhält den Effekt {effect}, außer wenn sie immun ist: {damage} Schaden pro Zug, bis zu {turns} Züge lang. Wasser löscht sie, außer wenn du schwebst. Während du brennst, können lose Schriftrollen in deinem Rucksack verbrennen.',
  frostBreaks:
    'Friert die Felder ein, die höchstens {reach} Schritte entfernt sind, aber nicht durch Wände, und löscht dort Feuer.',
  frozenDoes:
    'Kreaturen dort, auch du, erhalten für {turns} Züge den Effekt {effect}, außer wenn sie immun sind, und können nicht handeln. Jeder Schaden beendet ihn. Er beendet auch das Brennen.',
  purityClears:
    'Entfernt bis zu {reach} Schritte weit das Gas dieser Tränke: {toxic} und {paralytic}. Identifiziert wird der Trank nur, wenn es Gas zu entfernen gab oder du in dieser Reichweite bist.',
  // 卷轴页开头。
  scrollRandom:
    'Welche Rune zu welcher Schriftrolle gehört, wird in jedem Spiel neu gemischt. Nur diese sieht immer gleich aus: {wipe}.',
  scrollUnknownPrice: 'Jede nicht identifizierte Schriftrolle ist gleich viel wert:',
  scrollRule:
    'Lesen dauert einen Zug und identifiziert die Schriftrolle ({mirror} nur, wenn mindestens ein {image} erscheint). Geblendet kannst du nicht lesen.',
  scrollBurns:
    'Lose am Boden liegende Schriftrollen verbrennen im Feuer, außer dieser: {wipe}. Schriftrollen in einer {holder} sind sicher, wenn du brennst.',
  scrollChallenge:
    'Bei der Herausforderung „{challenge}“ werden Schriftrollen durch Gold ersetzt, außer diesen: {upgrade} und {wipe}.',
  // 每种卷轴。
  identifyRead: 'Wähle einen Gegenstand, um ihn zu identifizieren.',
  mappingRead: 'Deckt die ganze Ebene auf, auch versteckte Türen und Fallen.',
  rechargeRead: 'Füllt die Ladungen aller Zauberstäbe, die du bei dir trägst.',
  uncurseRead:
    'Bricht den Fluch auf allem, was du angelegt hast und was direkt in deinem Rucksack liegt (nicht in den Taschen darin), und beendet den Effekt {effect}.',
  teleportRead: 'Versetzt dich an einen zufälligen Ort auf dieser Ebene.',
  teleportFails:
    'Auf diesen Ebenen wirst du nicht versetzt, und die Schriftrolle wird trotzdem verbraucht: {floors}',
  challengeRead:
    'Die Monster der Ebene erfahren, wo du bist, und kommen dorthin, und jeder {mimic} gibt sich zu erkennen. Monster in Sicht erhalten außerdem den Effekt {effect} für so viele Züge, wie sie Schritte von dir entfernt sind.',
  terrorRead:
    'Monster in Sicht erhalten für {turns} Züge den Effekt {effect} und fliehen vor dir. Schaden nach dem ersten Zug beendet ihn.',
  lullabyRead: 'Monster in Sicht schlafen ein, bis etwas sie weckt.',
  psionicRead:
    'Monster in Sicht erleiden Schaden und erhalten für {target} Züge den Effekt {effect}. Auch du erhältst ihn, für {hero} Züge.',
  psionicDamage: 'Der Schaden hängt von der maximalen Gesundheit des Monsters ab:',
  mirrorRead:
    'Erschafft auf freien Feldern neben dir bis zu {images} Abbilder ({image}). Sie gleiten nacheinander aus dir heraus und bekämpfen Monster, die sie selbst sehen können.',
  mirrorImage:
    'Jedes hat eine Gesundheit von {health} und verschwindet nach einem eigenen Treffer. Es behält deine Genauigkeit und einen Schadenswert, der bei seinem Erscheinen einmal ausgewürfelt wird. Das Gas ({toxic}) und der Effekt {burning} schaden ihm nicht.',
  upgradeRead: {
    one: 'Wähle einen Gegenstand: Er steigt um {n} Stufe, und ein Fluch darauf wird gebrochen. Ein kaputter Gegenstand wird repariert, statt eine Stufe zu gewinnen.',
    other:
      'Wähle einen Gegenstand: Er steigt um {n} Stufen, und ein Fluch darauf wird gebrochen. Ein kaputter Gegenstand wird repariert, statt Stufen zu gewinnen.',
  },
  enchantRead:
    'Wähle eine Waffe oder Rüstung: Sie erhält eine zufällige Verzauberung oder Glyphe, ein Fluch auf ihr wird gebrochen, und sie wird repariert.',
  wipeRead:
    'Tötet die Kreaturen auf der Ebene, außer Bosse. Auch Questgeber und Händler sterben. Für Erfahrung und Beute gelten die üblichen Regeln.',
  wipeShop:
    'Waren, die zum Verkauf stehen, werden kostenlos, und jede Truhe, die in Wahrheit ein {mimic} ist, wird zu einem gewöhnlichen Haufen.',
  wipeBurns:
    'Liegt sie lose in deinem Rucksack, während du brennst, und wählt das Feuer diese Schriftrolle, so verbrennt sie mit einer Chance von {chance}.',
  wipeBag:
    'Sie kommt wie andere Schriftrollen in die {holder}, wo sie nicht verbrennt, wenn du brennst.',
  shopkeeper:
    'Liest du eine dieser Schriftrollen, während ein {shopkeeper} in Sicht ist, geht er, und die Waren sind weg: {list}',
  unaffected: 'Keine Wirkung auf: {list}',
  resisted: 'Kann weniger Schaden verursachen bei: {list}',
  // 状态来源的条件。
  whenDrunk: 'beim Trinken',
  inFrost: 'im Bereich, der einfriert',
  rageCondition: 'Monster in Sicht; Züge entsprechen dem Abstand in Schritten',
  onEnemies: 'Monster in Sicht',
  onYou: 'du beim Lesen',
  shopOnFloors: 'Ladenpreis auf den Ebenen {floors}',
  immunityBlocks:
    'Solange du immun bist, schadet dir das Gas nicht ({gas}), und du erhältst diese Effekte nicht: {list}',
  images: 'Diese wirken auch auf deine Abbilder ({image}) in Sicht: {list}',
  deaf: 'Diese kommen nicht: {list}',
  wipeSkeleton: 'Ein {skeleton} platzt beim Sterben trotzdem und kann dich verletzen.',
  noneChance: 'Gar keins',
  shopRandomPotions: {
    one: 'Jeder Laden verkauft außerdem {n} zufälligen Trank.',
    other: 'Jeder Laden verkauft außerdem {n} zufällige Tränke.',
  },
  shopRandomScrolls: 'Jeder Laden verkauft außerdem zufällige Schriftrollen: {n}',
  laboratory:
    'Tränke, die in einem {room} liegen: {n}. Darunter können welche sein, die für diese Ebene fest eingeplant sind.',
  library:
    'Schriftrollen, die in einer {room} liegen: {n}. Darunter können welche sein, die für diese Ebene fest eingeplant sind.',
  brewQuest:
    '{seed} wird in einer der Quests verlangt (Questgeber: {wandmaker}): Braust du daraus einen Trank, kannst du diese Quest nicht abschließen.',
  brewMore:
    'Legst du einen Stapel mit mehr als {n} Samen auf einmal in den {pot}, werden alle für einen einzigen Trank verbraucht. Die Chance auf einen zufälligen Trank ist eins geteilt durch die Zahl der Samen; mehr Samen machen also den passenden Trank wahrscheinlicher.',
  foundNone: 'Auf Ebene {depth} gibt es nichts davon.',
  frozenElemental: '{elemental} erleidet im Moment des Einfrierens außerdem {damage} Schaden.',
  pickRule:
    'Bei diesen Schriftrollen musst du einen Gegenstand wählen: {list}. Brichst du die Auswahl bei einer nicht identifizierten ab und bestätigst das, ist die Schriftrolle verbraucht und der Zug vorbei. Eine bekannte kommt zurück in deinen Rucksack, und es vergeht kein Zug.',
  mindVisionRule:
    'Solange du den Effekt {effect} hast, gelten für diese Schriftrollen alle Monster der Ebene und jeder {shopkeeper} als in Sicht: {list}',
  rageMeans:
    'Der Effekt {effect} nimmt ihnen nicht die Sicht: Er bewirkt nur, dass sie beim Gehen Fallen und andere gefährliche Felder nicht mehr meiden.',
  labFloors: 'Auf den Ebenen {floors} gibt es oft ein {room}.',
  foundSplit:
    'Etwa {lab} auf normalen Ebenen, die oft ein Labor haben, etwa {other} auf anderen normalen Ebenen',
  foundEven: 'Normale Ebenen: etwa {chance}',
  quotaFloorTitle: 'Chance, dass eine Ebene eines der fest eingeplanten Exemplare bekommt:',
  upgradeMayStrip:
    'Beim Aufwerten kann ein Gegenstand seine Verzauberung oder Glyphe verlieren. Chancen: {page}',
  potionRulesTitle: 'Regeln für alle Tränke',
  scrollRulesTitle: 'Regeln für alle Schriftrollen',
  potionRiskTitle: 'Nicht identifizierten Trank trinken',
  scrollRiskTitle: 'Nicht identifizierte Schriftrolle lesen',
  riskWhat: 'Was passiert',
  riskShare: 'Anteil',
  potionRiskNote:
    'Die Anteile gelten für zufällig erzeugte Tränke; fest eingeplante wie {strength} zählen nicht mit. Bekannte Sorten können nicht der unbekannte Trank sein, deshalb verschieben sich die Anteile.',
  scrollRiskNote:
    'Die Anteile gelten für zufällig erzeugte Schriftrollen; fest eingeplante wie {upgrade} zählen nicht mit. Die Zeilen überschneiden sich. Bekannte Sorten können nicht die unbekannte Schriftrolle sein, deshalb verschieben sich die Anteile.',
  riskToxic: 'Giftgas zu deinen Füßen: {potion}',
  riskParalytic: 'Lähmungsgas zu deinen Füßen: {potion}',
  riskFlame: 'Du wirst in Brand gesetzt: {potion}',
  riskFrost: 'Du wirst eingefroren: {potion}',
  riskSafe: 'Nichts Schädliches',
  riskChallenge: 'Die Monster der Ebene kommen zu dir: {scroll}',
  riskBlind: 'Du wirst geblendet (Monster in Sicht werden verletzt): {scroll}',
  riskTeleport: 'Du wirst an einen anderen Ort der Ebene versetzt: {scroll}',
  riskPick:
    'Du musst einen Gegenstand wählen; brichst du ab und bestätigst, ist die Schriftrolle vergeudet: {scroll}',
  riskShop: 'Ein Händler in Sicht geht, und die Waren sind weg: {scroll}',
  inGas: 'in seinem Gas',
  inFire: 'im Feuer, das er entfacht',
  ordinaryFloors: 'Eine normale Ebene ist weder eine Boss-Ebene noch eine Ebene mit Laden.',
  potionShopkeeper:
    'Zerbricht einer dieser Tränke an einem {shopkeeper}, geht er, und die Waren sind weg: {list}',
} satisfies WikiTranslation<typeof en>;
