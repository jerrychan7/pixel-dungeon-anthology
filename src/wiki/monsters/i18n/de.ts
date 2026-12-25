import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: 'Getötete Monster werden langsam ersetzt, nachts schneller. Siehe {page}.',
  introHit:
    'Die Trefferchancen gelten für den Kampf mit einem Krieger ohne Ausrüstung, dessen Heldenstufe der genannten Ebene entspricht. Ein Monster, das dich nicht bemerkt hat, kann nicht ausweichen.',
  introResist:
    'Eine Quelle, gegen die ein Monster Widerstand hat, verursacht zufälligen Schaden von null bis zum vollen Wert. Ein immunes Monster nimmt durch diese Quelle keinen Schaden und bekommt auch nicht ihren Effekt.',
  introLevel: {
    one: 'Die Stufe hinter der Erfahrung ist die höchste Heldenstufe, mit der du sie noch bekommst. Liegt der Held mehr als {n} Stufe darüber, fällt auch die übliche Beute nicht mehr.',
    other:
      'Die Stufe hinter der Erfahrung ist die höchste Heldenstufe, mit der du sie noch bekommst. Liegt der Held mehr als {n} Stufen darüber, fällt auch die übliche Beute nicht mehr.',
  },
  monster: 'Monster',
  variantTag: 'Seltene Variante',
  rangedTag: 'Fernangriff',
  byWeapon: 'Je nach Waffe',
  notSpawned:
    'Nicht unter den normalen Monstern einer Ebene. Jeder Eintrag sagt, wie du ihnen begegnest.',
  hitAgainst:
    'Die Trefferchancen gelten für den Kampf mit einem Krieger ohne Ausrüstung, dessen Heldenstufe der Ebene entspricht, ab der das Monster häufig ist. Jeder Eintrag nennt die Ebene.',
  meleeDamage: 'Nahkampfschaden',
  attackTime: 'Züge pro Angriff',
  speed: 'Bewegungsgeschwindigkeit',
  speedValue: '{n}× Heldentempo',
  flying: 'Fliegt',
  yes: 'Ja',
  resists: 'Widerstand gegen',
  immune: 'Immun gegen',
  experienceValue: '{n}, bis Heldenstufe {level}',
  none: 'Keine',
  byDepth: 'Nach Ebene',
  weapon: 'Waffe',
  accuracy: 'Genauigkeit',
  anyScroll: 'Zufällige Schriftrolle',
  anyPotion: 'Zufälliger Trank',
  anyWeapon: 'Zufällige Waffe',
  gold: '{n} Gold',
  variant:
    'Seltene Variante dieses Monsters: {base}. Sie kommt nur unter den Monstern vor, die erst nach dem Betreten einer Ebene dazukommen: Immer wenn dabei das normale Monster ({base}) erscheinen würde, erscheint mit einer Chance von {chance} stattdessen diese Variante.',
  hasVariant: 'Seltene Variante: {variant}.',
  bleed:
    'Jeder Treffer löst mit einer Chance von {chance} den Effekt {effect} aus, so stark wie der Schaden dieses Treffers.',
  steal:
    'Solange er nichts bei sich trägt, stiehlt ein Treffer etwas, das du nicht angelegt hast, und er läuft weg. Er nimmt den ganzen Stapel oder eine ganze Tasche mit allem darin. Wenn du ihn tötest, hinterlässt er die Beute.',
  fleeGold: 'Auf der Flucht lässt er bei jedem Waffentreffer {n} Gold fallen.',
  blind: 'Ein gelungener Diebstahl löst bei dir außerdem für {turns} Züge den Effekt {effect} aus.',
  batHeal:
    'Sie heilt sich um so viel, wie sie Schaden verursacht, höchstens bis zur vollen Gesundheit.',
  enraged:
    'Sobald er weniger als {health} Lebenspunkte hat, wird er rasend und verursacht {damage} Schaden. Der Wutanfall kostet ihn einen Zug.',
  poison:
    'Jeder Treffer löst mit einer Chance von {chance} für {turns} Züge den Effekt {effect} aus. Dann zieht er sich zurück und spinnt hinter sich Netze, bis der Effekt endet oder er in die Enge getrieben ist.',
  burn: 'Jeder Treffer löst mit einer Chance von {chance} für bis zu {burn} Züge den Effekt {effect} aus. Er kann früher enden, und zwar eher, je weniger Gesundheit du hast. Wasser löscht das Feuer.',
  frost: 'Wird er eingefroren, nimmt er {damage} Schaden.',
  disarm:
    'Jeder Treffer schlägt dir mit einer Chance von {chance} die Waffe aus der Hand, sodass sie zu deinen Füßen liegt. {knuckles} und verfluchte Waffen bleiben in deiner Hand.',
  paralyse:
    'Jeder Treffer löst mit einer Chance von {chance} für {turns} Züge den Effekt {effect} aus.',
  charm:
    'Jeder Treffer löst mit einer Chance von {chance} für {turns} Züge den Effekt {effect} aus. Bis er endet, kannst du dieses Monster nicht im Nahkampf angreifen; Fernkampfwaffen und Zauberstäbe funktionieren wie gewohnt.',
  blink: {
    one: 'Sieht er, wohin er will, und ist das mehr als {n} Feld entfernt, teleportiert er sich dorthin, statt zu gehen. Das kostet keine Zeit, er kann also sofort angreifen. Danach muss er {steps} Schritte gehen, bevor er sich wieder teleportieren kann.',
    other:
      'Sieht er, wohin er will, und ist das mehr als {n} Felder entfernt, teleportiert er sich dorthin, statt zu gehen. Das kostet keine Zeit, er kann also sofort angreifen. Danach muss er {steps} Schritte gehen, bevor er sich wieder teleportieren kann.',
  },
  keepAway:
    'Er kann kein angrenzendes Feld angreifen: Er schießt aus der Ferne und weicht vor dir zurück.',
  cripple:
    'Jeder Treffer löst mit einer Chance von {chance} für {turns} Züge den Effekt {effect} aus.',
  splash:
    'Wenn du ihn mit einer Waffe triffst, spritzt Säure auf dich zurück: von null bis zum vollen Schaden deines Treffers.',
  gas: 'Bei jedem Waffentreffer stößt sie Lähmungsgas aus.',
  explosion:
    'Beim Tod zerplatzt es und verursacht {damage} Schaden an allen angrenzenden Kreaturen, auch an dir. Die Rüstung absorbiert einen Teil davon.',
  split:
    'Ein Waffentreffer, der ihn weder tötet noch fast tötet, teilt ihn in zwei, wenn ein Feld daneben frei ist. Beide teilen sich die restliche Gesundheit. Die Effekte {burning} und {poison} gehen auf den neuen Schwarm über.',
  shamanZap:
    'Aus der Ferne schleudert er Blitze mit {damage} Schaden ({wet}, wenn du im Wasser stehst), die die Rüstung ignorieren. Ein Blitz dauert {time} Züge und trifft in {hit} der Fälle. Neben dir schleudert er keine Blitze und greift nur im Nahkampf an.',
  warlockZap:
    'Aus der Ferne feuert er einen Schattenblitz mit {damage} Schaden, der die Rüstung ignoriert. Ein Schuss dauert {time} Zug und trifft in {hit} der Fälle. Neben dir greift er nur im Nahkampf an.',
  weaken:
    'Ein treffendes Geschoss löst mit einer Chance von {chance} für {turns} Züge den Effekt {effect} aus.',
  gaze: 'Sein Todesblick ist sein einziger Angriff: {damage} Schaden, der die Rüstung ignoriert. Ein Einsatz dauert {time} Züge und trifft in {hit} der Fälle. Der Strahl kann alle auf der Linie treffen, auch andere Monster und Charaktere.',
  curse: {
    one: 'Sie gewinnt bei jeder ihrer Aktionen {n} Lebenspunkt zurück: beim Angreifen oder Stehen in jedem Zug, beim Gehen nur alle {turns} Züge. Ihre Treffer stoßen dich ein Feld zurück, wenn dieses Feld frei ist. Wenn sie stirbt, kehrt an ihrer Stelle der Geist zurück ({ghost}).',
    other:
      'Sie gewinnt bei jeder ihrer Aktionen {n} Lebenspunkte zurück: beim Angreifen oder Stehen in jedem Zug, beim Gehen nur alle {turns} Züge. Ihre Treffer stoßen dich ein Feld zurück, wenn dieses Feld frei ist. Wenn sie stirbt, kehrt an ihrer Stelle der Geist zurück ({ghost}).',
  },
  mimicGold:
    'Jeder Treffer schlägt mit einer Chance von {chance} Gold von dir zu Boden, und zwar {share} deines Goldes.',
  statueHit:
    'Sie bleibt reglos, bis sie Schaden nimmt, den Effekt {terror} oder {amok} bekommt oder durch den Gegenstand {lullaby} eingeschläfert wird. Ihr Schaden, ihr Angriffstempo und ihre Genauigkeit hängen von ihrer Waffe ab. Diese ist verzaubert.',
  whereStatue: 'Steht in diesem Raum: {room}.',
  wherePiranha: 'Lebt im Wasser in diesem Raum: {room}. Außerhalb des Wassers stirbt er.',
  whereWraith:
    'Wenn du ein Grabmal öffnest, erhebt sich auf jedem freien Feld über, unter und neben dir einer. Gebeine mit einem verfluchten Gegenstand setzen dort, wo sie liegen, einen frei.',
  whereMimic:
    'Manche Truhen sind Mimiks: normale Truhen ab Ebene {from}, einige in der {treasury} (sogar auf Ebene {first}) und eine im {ratKing} auf Ebene {king}. Er hinterlässt, was in der Truhe war.',
  whereFetid:
    'Nimmst du beim Geist ({ghost}) die Aufgabe an, den Gegenstand {skull} zu holen, erscheint sie, sobald du auf dieser Ebene das nächste Mal eines dieser Monster tötest: {rat}, {gnoll} oder {crab}.',
  whereCurse:
    'Tritt an die Stelle des Geists ({ghost}), wenn du zusagst, ihm bei seinem Fluch zu helfen.',
  ifLevel: 'bis Heldenstufe {level}',
  ifSkeletonWeapon: 'bis Heldenstufe {level}',
  ifStatueWeapon: 'die Waffe, die sie hielt',
  ifRose:
    'nur während der Quest, in der der Geist ({ghost}) diesen Gegenstand will: {rose}; die Chance gilt für den ersten getöteten Gegner und steigt, bis sie sicher ist',
  ifImp: 'nur während der Quest, in der du für den Wicht ({imp}) diese Art Monster jagst',
  onHit: 'bei einem Treffer',
  source: {
    Electricity: 'Blitzschlag (durch {wand}, {shock}, {potential} und {trap})',
    ToxicGas: 'Giftgas',
    Sleep: 'Magischer Schlaf',
  },
  aboutFigures: 'Zu diesen Werten',
  introDuration:
    'Die Angaben zur Dauer gelten ohne den Gegenstand {ring}, der manche Effekte verkürzt.',
  statueDrop: 'Sie hinterlässt die Waffe, die sie hielt (Chancen in der Tabelle oben).',
  ifSkull:
    'nur während der Quest, in der der Geist ({ghost}) den Gegenstand {skull} will; nur dann erscheint das Monster',
  statueTable:
    'Die Tabelle zeigt Waffen ohne Aufwertung. In {chance} der Fälle hält die Statue eine aufgewertete und verursacht dann mehr Schaden. Die Werte nehmen an, dass bisher {count}-mal dieser Gegenstand erschienen ist: {potion}.',
  betweenRows: 'Nur einige Ebenen sind aufgeführt; die übrigen liegen nah an den Nachbarzeilen. ',
  healthStep: 'Die Gesundheit steigt pro Ebene um {n}.',
  pieces: '{n} Stück',
  enchantEffect: 'Effekt der Verzauberung ({name})',
  hitRow: 'Trefferchancen',
  hitValue: 'Ebene {depth}: Das Monster trifft dich mit {hitsYou}, du triffst es mit {youHit}',
  floors: 'Ebenen',
  sameAsBase: 'Alles, was hier nicht steht, ist wie bei diesem Monster: {base}.',
  sameDrops: 'Hinterlässt dasselbe wie dieses Monster: {base}.',
  skeletonWeapon:
    'Von mehreren ausgewürfelten Waffen bleibt die am wenigsten aufgewertete, häufiger eine nahe deiner Stärke. Die Werte nehmen an, dass bisher {count}-mal dieser Gegenstand erschienen ist: {potion}.',
  splitChance: 'Chance auf den Gegenstand {potion} nach Zahl der Teilungen ({times}): {list}.',
} satisfies WikiTranslation<typeof en>;
