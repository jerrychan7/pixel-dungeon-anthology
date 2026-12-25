import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Der Hunger wird zu Beginn eines Spiels geprüft und dann alle {interval} Züge ({rogue}: alle {rogueInterval} Züge); jede Prüfung erhöht ihn um {step}. Ab {hungry} bist du hungrig, ab {starving} am Verhungern. Solange du am Verhungern bist, besteht bei jeder Prüfung eine Chance von {chance}, dass deine Gesundheit um {damage} sinkt.',
  eating: 'Jede Speise zu essen dauert {eat} Züge.',
  seeds: {
    title: 'Samen und ihre Pflanzen',
    use: 'Wirf einen Samen oder pflanze ihn zu deinen Füßen ein (das dauert {turns} Zug), damit seine Pflanze wächst. Die neue Pflanze wirkt nicht sofort, auch nicht unter einer Kreatur oder unter dir: Danach muss erst etwas auf das Feld treten oder dort landen. Sie wirkt einmal, sobald eine Kreatur, die am Boden läuft, oder ein Gegenstand sie berührt, und verwelkt dann. Schwebende und fliegende Kreaturen ziehen darüber hinweg.',
    alchemy:
      'Lege mindestens drei Samen in einen {pot}, um einen Trank zu erhalten. Die Chance auf einen zufälligen Trank ist eins geteilt durch die Anzahl der Samen (bei drei Samen {random}). Sonst wird die Sorte im Verhältnis dazu gewählt, wie viele Samen jeder Art du hineingelegt hast.',
    grass:
      'Trittst du {grass} ohne den {ring} nieder, fällt in {chance} der Fälle ein zufälliger Samen heraus. Ein aufgewerteter Ring erhöht diese Chance; mit einem verschlechterten Ring fallen weder Samen noch Tau heraus. Bei der Herausforderung „{noHerbalism}“ fällt nichts heraus.',
    warden:
      'Tritt eine {warden} auf eine Pflanze, erhält sie den Effekt {barkskin} mit einer Intensität von einem Drittel der maximalen Gesundheit (abgerundet), und eine verwelkende Pflanze kann einen Samen ({seed}) oder einen Tautropfen ({dew}) hinterlassen. Auch wenn sie {grass} niedertritt, erhält sie den Effekt {barkskin} mit derselben Intensität.',
    common:
      'Ein Samen bringt beim Verkauf {price} Gold. Ein zufälliger Samen ist mit einer Chance von {chance} von einer bestimmten Art (nie {rotberry}), und auf einer normalen Ebene findest du eine bestimmte Art in etwa {found} der Fälle.',
    shop: 'Trifft Feuer, Kälte oder Gas einer Pflanze einen {shopkeeper}, verschwindet er und die Waren mit ihm.',
  },
  restores: 'Gestillter Hunger',
  points: '{points} Punkte',
  warriorMage:
    'Isst du eine der hier aufgeführten Speisen, heilt das außerdem den {warrior} um {heal} Lebenspunkte und gibt beim {mage} jedem Zauberstab eine Ladung.',
  perFloor:
    'Auf jeder normalen Ebene liegt eine Speise, und mit einer Chance von {chance} ist diese eine Speise von dieser Art. Die Chance oben, sie zu finden, ist aus vielen erzeugten Spielen ausgezählt und kann deshalb leicht abweichen. Bei der Herausforderung „{noFood}“ wird die Speise zu Gold.',
  alchemy: 'Drei Samen dieser Art ergeben im {pot} mit einer Chance von {chance}: {potion}.',
  alchemyRotberry:
    'Ein Samen dieser Art ergibt mit zwei anderen Samen im {pot} mit einer Chance von {chance}: {potion}. Er ist ein Questgegenstand: Braust du damit, kann die Quest nicht mehr abgeschlossen werden.',
  startsWith: 'Jeder Held hat diesen Gegenstand von Anfang an.',
  unsellable: 'Unverkäuflich: {list}.',
  kept: 'Bringt dich ein {ankh} zurück, behältst du: {list}.',
  poisonByDepth: 'Schaden durch die Vergiftung, je nach Ebene:',
  poisonByHealth: 'Schaden durch die Vergiftung, je nach deiner maximalen Gesundheit:',
  head: {
    effect: 'Wirkung',
    maxHealth: 'Max. Gesundheit',
    pile: 'Gold pro Haufen',
    healed: 'Heilung',
    drops: 'Tropfen in der Flasche',
    healedShare: 'Heilung (Anteil an max. Gesundheit)',
    class: 'Klasse',
    ways: 'Zur Wahl',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Sonst nichts',
    upTo: '{buff}, bis zu {turns} lang',
    heal: 'Heilt {percent} der maximalen Gesundheit',
    cure: 'Beendet: {list}',
    barkskin: '{buff} (Intensität: {percent} der maximalen Gesundheit, nimmt jeden Zug ab)',
  },
  rules: 'Allgemeine Regeln',
  found: {
    normal: 'Normale Ebenen',
    depth: 'Ebene {list}',
    depths: 'Ebenen {list}',
    others: 'Übrige Ebenen',
    about: '{where}: etwa {chance}',
    sure: '{where}: immer',
  },
  bagSlot: 'Eine Tasche belegt selbst einen Platz in deinem Rucksack.',
  slots: 'Plätze',
  holds: 'Fasst: {list}.',
  byHealthPoison: 'länger bei mehr maximaler Gesundheit',
  byHealthBarkskin: 'Intensität hängt von der maximalen Gesundheit ab',
  byDepth: 'länger auf tieferen Ebenen',
  bombSurvivor: 'bei Überleben der Explosion',
  tomeFury: 'Wahl von Berserker bei schwerer Verletzung',
  untilMoved: 'solange die Kreatur stillsteht',
  wardenAnyPlant: 'eine Wächterin tritt auf eine beliebige Pflanze',
  ChargrilledMeat: {
    '1': 'Entsteht, wenn {meat} verbrennt: Im Feuer liegend wird das Fleisch immer gebraten. Solange du den Effekt {burning} hast, wird in jedem Zug zufällig ein Gegenstand in deinem Rucksack (nicht in einer Tasche darin) ausgewählt, und das Fleisch wird nur gebraten, wenn die Wahl darauf fällt.',
  },
  OverpricedRation: {
    '1': 'Bei der Herausforderung „{noFood}“ bietet der Laden stattdessen Gold an.',
  },
  FrozenCarpaccio: {
    '1': 'Entsteht, wenn {meat} gefriert: In eisiger Kälte liegend gefriert das Fleisch immer. Sobald du den Effekt {frost} erhältst, wird zufällig ein Gegenstand in deinem Rucksack (nicht in einer Tasche darin) ausgewählt, und das Fleisch gefriert nur, wenn die Wahl darauf fällt.',
  },
  MysteryMeat: {
    '1': 'Roh gegessen kann es dir schaden. Verbrennst du es, erhältst du {grilled}, frierst du es ein, {carpaccio}; beides ist unschädlich.',
  },
  Firebloom: {
    Seed: {
      '1': 'Setzt das Feld der Pflanze in Brand, wodurch eine Kreatur dort bis zu {burnTurns} Züge lang den Effekt {burning} hat. Das Feuer breitet sich auf brennbare Dinge aus.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Vereist das Feld der Pflanze und die Felder ringsum, die nicht die Sicht versperren (höchstens {cells}): Kreaturen dort erhalten für {frostTurns} Züge den Effekt {frost}, oder bis sie Schaden nehmen. Die Kälte löscht außerdem Feuer und macht aus {meat} am Boden {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Die Kreatur, die darauf tritt, erhält den Effekt {poisoned}. Ein Gegenstand lässt die Pflanze nur verwelken.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Tritt eine Kreatur darauf, setzt sie eine Wolke frei, die sich ausbreitet; wer darin ist, erhält für {vertigoTurns} Züge den Effekt {vertigo}. Ein Gegenstand löst die Wolke nicht aus.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Die Kreatur, die darauf tritt, erhält den Effekt {herbal}: {healPercent} der maximalen Gesundheit alle {every} Züge, bis sie sich bewegt oder volle Gesundheit hat.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Die Kreatur, die darauf tritt, erhält den Effekt {herbalArmor}, der anhält, solange sie sich nicht bewegt. Beim Helden fängt er Angriffsschaden ab, insgesamt bis zu {blockPercent} der maximalen Gesundheit; gegen Gift und Feuer hilft er nicht, und bei Monstern bewirkt er nichts.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teleportiert die Kreatur, die darauf tritt, an eine zufällige Stelle auf derselben Ebene. Das wirkt auch auf Monster.',
      '2': 'Auf {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} und der letzten Ebene wird nichts teleportiert.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Ein Questgegenstand für den Stabmacher ({wandmaker}): Bring den Samen zurück und erhalte dafür einen Zauberstab. Wenn du ihn aufhebst, kommen alle Monster der Ebene auf dich zu.',
      '2': 'Die ausgewachsene Pflanze setzt Giftgas frei und lässt wieder ihren Samen fallen, und eine Kreatur, die sie berührt hat, erhält für {rootsTurns} Züge den Effekt {roots}.',
    },
  },
  IronKey: {
    '1': 'Öffnet eine verschlossene Tür auf der Ebene, auf der er gefunden wurde. Er liegt auf derselben Ebene wie die Tür zu einem dieser Räume: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue}, {armory}. Der Schlüssel in der {pit} liegt in den Gebeinen und lässt dich wieder hinaus.',
    '2': 'Auch die Tür zur Boss-Arena auf {floor10} ist verschlossen; ihr Schlüssel liegt in einer Truhe im Raum vor der Arena.',
  },
  GoldenKey: {
    '1': 'Öffnet eine verschlossene Truhe oder eine Kristalltruhe auf derselben Ebene. Es gibt ihn nur, wenn ein {vault} eine verschlossene Truhe oder Kristalltruhen enthält; manchmal liegt der Preis dort einfach auf einem Podest. Bei zwei Kristalltruhen gibt es trotzdem nur einen Schlüssel, du bekommst also nur eine der beiden auf.',
  },
  SkeletonKey: {
    '1': 'Ein Boss hinterlässt ihn; er öffnet den verschlossenen Weg nach unten auf der Boss-Ebene.',
  },
  Keyring: {
    '1': 'Schlüssel wandern von selbst hinein.',
    '2': 'Bringt dich ein {ankh} zurück, gehen der Schlüsselbund und alle Schlüssel daran verloren.',
  },
  ScrollHolder: {
    '1': 'Schriftrollen darin können nicht verbrennen, wenn du Feuer fängst.',
    '2': 'Bei der Herausforderung „{noScrolls}“ bietet der Laden stattdessen Gold an.',
  },
  SeedPouch: {
    '1': 'Beim Kauf wandern die Samen, die du schon trägst, hinein, und neue landen von selbst darin.',
    '2': 'Bei der Herausforderung „{noHerbalism}“ bietet der Laden stattdessen Gold an.',
  },
  WandHolster: {
    '1': 'Zauberstäbe darin laden sich weiter auf.',
  },
  CorpseDust: {
    '1': 'Der Stabmacher ({wandmaker}) will ihn haben und gibt dir dafür einen von zwei Zauberstäben. Er liegt in Gebeinen auf der Ebene.',
    '2': 'Er ist verflucht: Öffnest du die Gebeine, in denen er liegt, wird ein {wraith} freigesetzt. Ist für ihn kein Platz, verlierst du {curseDamage} deiner momentanen Gesundheit.',
  },
  PhantomFish: {
    '1': 'Der Stabmacher ({wandmaker}) will ihn haben und gibt dir dafür einen von zwei Zauberstäben. Er ist auf der Ebene im Wasser versteckt.',
    '2': 'Du kannst ihn stattdessen essen und erhältst für {invisibilityTurns} Züge den Effekt {invisibility}, aber dann ist er weg.',
  },
  DriedRose: {
    '1': 'Der Geist ({ghost}) will sie haben und gibt dir dafür eine Waffe oder eine Rüstung. Sobald du die Quest angenommen hast, fällt sie bei einem der Monster ab, die du auf dieser Ebene tötest ({rat}, {gnoll} oder {crab}), spätestens nach {maxKills} getöteten Monstern.',
  },
  RatSkull: {
    '1': 'Der Geist ({ghost}) will ihn haben und gibt dir dafür eine Waffe oder eine Rüstung. Sobald du die Quest angenommen hast und auf dieser Ebene eines dieser Monster tötest ({rat}, {gnoll} oder {crab}), erscheint eine {fetidRat}, die ihn hinterlässt.',
  },
  Pickaxe: {
    '1': 'Der {blacksmith} leiht sie dir für seine Quest und nimmt sie wieder zurück. Mit ihr baust du Dunkelgold aus den Adern in Höhlenwänden ab; das Abbauen dauert {mineTurns} Züge (Aufsammeln des Goldes inbegriffen) und erhöht den Hunger um {mineHunger}.',
    '2': 'Als Waffe geführt verursacht sie {damage} Schaden und braucht {strength} Stärke. In der anderen Variante der Quest sollst du sie mit Blut beflecken, indem du mit ihr eine {bat} tötest.',
  },
  DarkGold: {
    '1': 'Wenn der {blacksmith} Dunkelgold verlangt, bring ihm {wanted} Stücke davon und die {pickaxe}. Er nimmt alle, auch überzählige. Dafür schmiedet er einmal um: Du wählst zwei Gegenstände derselben Art, der mit der höheren Stufe wird aufgewertet, der andere ist weg. Beide müssen identifiziert, nicht verflucht und nicht verschlechtert sein.',
  },
  DwarfToken: {
    '1': 'Hast du beim Wicht ({imp}) die Quest angenommen, hinterlässt die Monsterart, die er nennt, diese Münzen: {golem} oder {monk}. Bei der Quest mit {golem} bringst du ihm {golems} Münzen, bei der Quest mit {monk} {monks} Münzen.',
    '2': 'Die Belohnung ist ein verfluchter Ring +{rewardLow} oder +{rewardHigh}. Es wird nur eine Münze eingezogen; die übrigen bleiben bei dir.',
  },
  Amulet: {
    '1': 'Es liegt auf {lastFloor}. Nach dem Aufsammeln kannst du das Spiel über den Gegenstand beenden oder wieder nach oben steigen und den Dungeon über die Treppe auf der ersten Ebene verlassen.',
  },
  Ankh: {
    '1': 'Stehst du kurz vor dem Tod, wird zuerst eine volle {vial} ausgetrunken; andernfalls wirst du gefragt, ob du das {ankh} benutzen willst. Du kehrst mit voller Gesundheit und ohne jeden Hunger zurück und behältst, was du ausgerüstet oder angelegt hast, sowie Questgegenstände und andere besondere Gegenstände (außer {rotberry}). Alles andere geht verloren: alles Gold, dein Fortschritt zur nächsten Heldenstufe und deine Taschen samt Inhalt, also auch die Schlüssel im {keyring}. Flüche auf angelegten und ausgerüsteten Gegenständen werden gebrochen.',
    '2': 'Auf einer normalen Ebene kommst du an ihrem Eingang zurück, und ihre Monster werden zurückgesetzt. Schlüssel, die mit dem {keyring} verloren gingen, erscheinen nicht noch einmal; die Türen und Truhen dieser Ebene, für die du sie brauchtest, bleiben also zu. Auf einer Boss-Ebene wird die ganze Ebene neu erschaffen, und du beginnst an ihrem Eingang.',
  },
  ArmorKit: {
    '1': 'Der {king} hinterlässt es. Das Anwenden dauert {useTurns} Züge. Die neue Klassenrüstung behält Stärkeanforderung, Schadensabsorption und Glyphe der alten Rüstung und erlaubt dir deine Rüstungsfähigkeit.',
    '2': 'Die Schadensabsorption wird so übernommen, wie sie in diesem Moment ist: Benutzt du das Set bei einer kaputten Rüstung, behält die Klassenrüstung dauerhaft den verringerten Wert. Repariere die Rüstung zuerst.',
  },
  Bomb: {
    '1': 'Explodiert, wo sie landet, verletzt, was auf diesem Feld und den Feldern ringsum ist, auch dich, und zerstört brennbare Dinge. Wer verletzt wird und überlebt, erhält für {paralysisTurns} Züge den Effekt {paralysis}. Rüstung verringert den Schaden, und wird er ganz absorbiert, bleibt auch der Effekt {paralysis} aus. Gerät ein {shopkeeper} hinein, verschwindet er und die Waren mit ihm.',
    '2': 'Ein Fund umfasst {quantity} Stück.',
    '3': 'Du findest sie in einer {armory}, und sie taucht auch unter den zufälligen Gegenständen auf normalen Ebenen auf (am Boden oder in Truhen). Der Schaden unten gilt gegen eine Kreatur ohne Rüstung.',
  },
  Dewdrop: {
    '1': 'Wird aufgesammelt, wenn du darüberläufst, und sofort benutzt: Er heilt dich. Hast du volle Gesundheit und eine {vial} mit freiem Platz dabei, kommt er stattdessen in die Flasche.',
  },
  DewVial: {
    '1': 'Pro Spiel erscheint genau eine, am Boden auf einer der Ebenen von {firstFloor} bis {vialFloor}. Sie fasst {size} Tropfen; das Trinken dauert {useTurns} Zug und leert sie, und je mehr Tropfen, desto überproportional mehr heilt sie. Ist sie voll, wird sie für dich ausgetrunken, wenn du kurz vor dem Tod stehst.',
    '2': 'Die geheilte Menge wird aufgerundet.',
  },
  Gold: {
    '1': 'Kommt beim Aufsammeln in deinen Geldbeutel. Ausgeben kannst du es in Läden.',
  },
  Honeypot: {
    '1': 'Wirf oder zerschlage ihn, um eine {bee} freizulassen, die für dich gegen Monster kämpft. Sie verliert bei jeder ihrer Aktionen einen Lebenspunkt und hält sich deshalb nicht lange.',
    '2': 'Im {garden} liegt in {inGarden} der Fälle einer. Er taucht auch unter den zufälligen Gegenständen auf normalen Ebenen auf (am Boden oder in Truhen).',
  },
  LloydsBeacon: {
    '1': 'Setze ihn zuerst, um die Stelle zu markieren, an der du stehst; das dauert {useTurns} Zug. Später kannst du dorthin zurückkehren, auch von einer anderen Ebene aus. Die Rückkehr löscht die Markierung, und du kannst ihn erneut setzen.',
    '2': 'Er funktioniert nicht auf Boss-Ebenen oder wenn eine Kreatur direkt neben dir steht.',
  },
  TomeOfMastery: {
    '1': 'Liest du es, erhält dein Held eine Unterklasse; das dauert {turns} Züge. Geblendet kannst du nicht lesen. Mit einem zweiten Buch kannst du zur anderen wechseln.',
    '2': 'Helden, die das Meisterschaftsabzeichen ihrer Klasse schon verdient haben, beginnen mit einem. Auch der {tengu} hinterlässt eines, außer wenn du das Abzeichen hast und noch keine Unterklasse gewählt hast.',
    '3': 'Wählst du {berserker}, während deine Gesundheit höchstens {furyBelow} beträgt, wirst du sofort wütend.',
  },
  Torch: {
    '1': 'Das Anzünden dauert {useTurns} Zug und gibt für {lightTurns} Züge den Effekt {light}: Du siehst mindestens {viewDistance} Felder weit. Wichtig ist das in den Dämonenhallen, wo du umso weniger siehst, je tiefer du gehst. Dort liegt auf jeder Ebene eine, außer auf der Laden-Ebene und der Boss-Ebene.',
  },
  Weightstone: {
    '1': 'Wende ihn auf eine Nahkampfwaffe oder einen Bumerang an (das dauert {useTurns} Züge) und wähle: {accuracy} mehr Genauigkeit oder Angriffe, die {delay} weniger Zeit brauchen. Er stellt außerdem die Haltbarkeit der Waffe wieder her, und eine neue Wahl ersetzt die alte.',
  },
  grassDew:
    'Trittst du {grass} ohne den {ring} nieder, fällt in {chance} der Fälle ein Tautropfen heraus. Ein aufgewerteter Ring erhöht diese Chance; mit einem verschlechterten fällt nichts heraus. Auch bei der Herausforderung „{noHerbalism}“ fällt nichts heraus.',
} satisfies WikiTranslation<typeof en>;
