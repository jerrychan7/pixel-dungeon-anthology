import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Waffe',
  meleeTitle: 'Nahkampfwaffen',
  strengthTitle: 'Stärkeanforderung',
  upgradeTitle: 'Aufwertung',
  wearTitle: 'Haltbarkeit',
  foundTitle: 'Zufallsfunde',
  changeTitle: 'Waffe verändern',
  thrownTitle: 'Fernkampfwaffen',
  classTitle: 'Klassenrüstung',
  missing: 'Fehlende Stärke',
  accuracy: 'Genauigkeit',
  attackTime: 'Züge pro Angriff',
  timeFactor: 'Angriffsdauer',
  dodge: 'Ausweichwert',
  moveSpeed: 'Bewegungsgeschwindigkeit',
  spare: 'Überschüssige Stärke',
  extraDamage: 'Zusatzschaden pro Treffer',
  upTo: 'bis zu {n}',
  strengthNeed: 'Stärkeanforderung',
  hits: 'Treffer bis kaputt',
  blocks: 'Absorbierter Schaden pro Treffer',
  blocksGlyph: 'Mit Glyphe',
  quantity: 'Stück pro Bündel',
  each: 'Verkaufspreis pro Stück',
  throwTime: 'Züge pro Wurf',
  onHit: 'Bei Treffer',
  getTitle: 'Herkunft',
  sold: 'Laden auf Ebene {depth}: {price} Gold',
  randomFind: 'Kann als zufällige Waffe im Dungeon auftauchen.',
  randomArmor: 'Kann als zufällige Rüstung im Dungeon auftauchen.',
  rooms: 'Räume',
  source: 'Ausgangsrüstung',
  madeCell: 'Stärke {str}, absorbiert {blocks}',
  weaponShort:
    'Mit einer Waffe, die mehr Stärke braucht, als du hast, triffst du seltener und greifst langsamer an.',
  weaponSpare:
    'Überschüssige Stärke gibt Nahkampftreffern zufälligen Zusatzschaden. Die Jägerin bekommt ihn stattdessen bei Würfen, nicht im Nahkampf.',
  thrownNeed:
    'Beim Werfen braucht der Krieger für volle Genauigkeit {warrior} Stärke mehr als angegeben. Die Jägerin braucht für die Genauigkeit {huntress} Stärke weniger und für das Tempo {speed} Stärke weniger.',
  adjacent:
    'Wirfst du auf einen angrenzenden Gegner, beträgt die Genauigkeit nur {factor} des üblichen Werts.',
  thrownLoss:
    'Eine Fernkampfwaffe, die trifft, ist verbraucht. Eine, die verfehlt, landet auf dem Boden und kann aufgesammelt werden. Der Bumerang kommt in beiden Fällen zurück.',
  upgradeWeapon:
    'Jede Aufwertung einer Nahkampfwaffe senkt ihre Stärkeanforderung um eins und erhöht ihren Schaden. Eine verschlechterte braucht mehr Stärke und verursacht weniger Schaden.',
  upgradeArmorText:
    'Jede Aufwertung einer Rüstung senkt ihre Stärkeanforderung um eins und lässt sie mehr Schaden absorbieren.',
  wear: 'Nur aufgewertete Ausrüstung nutzt sich ab. Gegenstände auf Stufe null oder darunter gehen nie kaputt. Jeder deiner Treffer mit einer aufgewerteten Waffe und jeder Treffer, den du in aufgewerteter Rüstung erleidest, nutzt sie einmal ab. Sobald du die Stufe eines Gegenstands kennst, wirst du gewarnt, wenn er kurz davor ist, kaputtzugehen, und wenn er kaputtgeht. Bei unbekannter Stufe gibt es keine Warnung.',
  brokenEffect:
    'Ein kaputter Gegenstand wirkt wie einer auf Stufe null. Seine Stärkeanforderung bleibt, wie sie war, und er bringt beim Verkauf nur die Hälfte.',
  identifyWeapon: 'Die Stufe einer nicht identifizierten Waffe wird nach {hits} Treffern bekannt.',
  identifyArmor:
    'Die Stufe einer nicht identifizierten Rüstung wird bekannt, nachdem du {hits}-mal in ihr getroffen wurdest.',
  cursed:
    'Einen verfluchten Gegenstand kannst du nicht ablegen. Sobald du vom Fluch weißt, bringt er beim Verkauf nur die Hälfte.',
  enchantedPrice:
    'Eine verzauberte Waffe oder eine Rüstung mit Glyphe verkauft sich für {factor} des angegebenen Preises.',
  shopRule:
    'Die Verkaufspreise gelten für nicht verfluchte Gegenstände. Läden verlangen mehr, je tiefer sie liegen.',
  stone:
    'Mit dem Gegenstand {stone} balancierst du eine Waffe in eine von zwei Richtungen aus. Auf Tempo: Angriffe dauern {time} der üblichen Zeit. Auf Genauigkeit: Die Genauigkeit beträgt {accuracy}.',
  rogueSpare:
    'Beim Schurken hilft jeder Punkt überschüssiger Stärke beim Ausweichen so viel wie {levels} Stufenaufstieg.',
  armorShort:
    'Eine Rüstung, die mehr Stärke braucht, als du hast, lässt dich schlechter ausweichen und langsamer gehen.',
  classMade:
    'Das {kit} hinterlässt der {king}. Wendest du es auf eine beliebige Rüstung an, entsteht Klassenrüstung. Sie behält Stärkeanforderung, Schadensabsorption und Glyphe der Rüstung, wie sie in diesem Moment sind.',
  classFixed:
    'Danach kann sie nicht aufgewertet werden, nutzt sich nie ab und hat keinen Verkaufspreis. Nur die passende Klasse kann sie tragen.',
  incendiaryFire: 'Entfacht ein Feuer, wenn das Feld brennen kann.',
  bleedingFromDamage: 'Die Intensität entspricht dem Schaden des Treffers.',
  thrownHeld:
    'Nur Jägerin und Schurke können Fernkampfwaffen ausrüsten. Im Nahkampf verbraucht jeder Treffer eine davon, außer beim Bumerang.',
  foundWeapon:
    'Eine zufällig erzeugte Nahkampfwaffe kann schon aufgewertet oder verschlechtert sein; eine verschlechterte ist verflucht. Etwa {special} sind verzaubert. Von zwei zufälligen Kandidaten behält das Spiel den, dessen Stärkeanforderung näher an der Stärke liegt, die du bis dahin haben solltest.',
  foundArmor:
    'Eine zufällig erzeugte Rüstung kann schon aufgewertet oder verschlechtert sein; eine verschlechterte ist verflucht. {special} tragen eine Glyphe. Von zwei zufälligen Kandidaten behält das Spiel den, dessen Stärkeanforderung näher an der Stärke liegt, die du bis dahin haben solltest.',
  ratKing:
    'Ausnahme: In den Truhen beim {king} werden Waffen und Rüstungen noch weiter verschlechtert, ohne einen Fluch hinzuzufügen. Sie können bis auf Stufe {lowest} sinken und müssen nicht verflucht sein. Fernkampfwaffen liegen dort einzeln.',
  statueWeapon:
    '{statue} hinterlässt eine Waffe, die immer verzaubert, nie verflucht und nie verschlechtert ist.',
  equipSpeed:
    'Die Rüstung zu wechseln dauert länger, wenn du langsamer gehst, zum Beispiel wegen einer zu schweren Rüstung.',
  equipTime: 'Züge zum Anlegen: {one}. Zum Tausch gegen den benutzten Gegenstand: {swap}.',
  beforePick:
    'Chance jeder Stufe für einen einzelnen zufälligen Kandidaten. Dass von zweien einer behalten wird, verschiebt die wirklichen Chancen etwas.',
  repair:
    'Jede Aufwertung stellt die volle Haltbarkeit wieder her. Bei einem kaputten Gegenstand repariert die {upgrade} nur und gibt keine Stufe dazu.',
  repairEnchant:
    'Auch die {enchant} repariert, ersetzt aber die Verzauberung oder Glyphe durch eine andere.',
  repairStone:
    'Auch der Gegenstand {stone} repariert eine Waffe, aber du musst eine Ausbalancierung wählen, die sie noch nicht hat.',
  repairTempering: 'Eine {tempering} gewinnt bei jedem Treffer eine Nutzung zurück.',
  repairAuto:
    'Eine {autoRepair} gewinnt jedes Mal, wenn du getroffen wirst, eine Nutzung zurück. Das kostet {gold} Gold, je schwerer die Rüstung, desto mehr. Ohne genug Gold wird nichts repariert.',
  beyondHits:
    'Über {top} hält jede weitere Stufe {step} Treffer weniger aus, bis es ab {level} fest {floor} sind.',
  reforge:
    '{sword} ab Stufe eins lässt sich umschmieden: Es wird dabei verbraucht, und eine andere Nahkampfwaffe steigt um eine Stufe und behält ihre Verzauberung.',
  smith:
    'Hast du seine Quest erfüllt, schmiedet der {smith} einmal zwei Gegenstände derselben Art um. Beide müssen identifiziert, nicht verflucht und nicht verschlechtert sein. Der höhere steigt um eine Stufe, der andere verschwindet. Wie bei jeder Aufwertung kann seine Verzauberung oder Glyphe verloren gehen.',
  classWorn:
    'Die Fähigkeit wirkt nur, solange du die Rüstung trägst. Wie viel Schaden sie absorbiert, steht seit der Herstellung fest.',
  classNpc:
    'Die Fähigkeiten treffen auch Kreaturen, die keine Gegner sind. Wird ein {shopkeeper} so getroffen, flieht er, und alle Waren zum Verkauf verschwinden.',
  healthCost:
    'Die Fähigkeit kostet ein Drittel deiner aktuellen Gesundheit und erfordert mindestens {minimum} Lebenspunkte.',
  warriorArmor:
    'Heldensprung: Springe auf ein gewähltes Feld. Alle neben dem Landepunkt erhalten für {turns} Züge den Effekt {paralysis}. Ein {berserker}, dem höchstens {share}% Gesundheit bleiben, erhält den Effekt {fury}.',
  mageArmor:
    'Geschmolzene Erde: Alle in Sicht erhalten den Effekt {burning} und für {turns} Züge den Effekt {roots}.',
  rogueArmor:
    'Rauchbombe: Springe auf ein freies Feld in Sicht. Alle, die du sehen konntest, erhalten für {turns} Züge den Effekt {blindness}, und Gegner verlieren deine Spur.',
  huntressArmor:
    'Geisterklingen: Greife mit der Waffe in deiner Hand alle in Sicht an, in der Zeit eines einzigen Angriffs.',
  onEmptyCell: 'Auf leeres Feld geworfen',
  lasts: '{status}: {turns} Züge',
  bleeds: '{status}, anfangs so stark wie der verursachte Schaden',
  furyCondition: 'Nur Berserker, wenn nach dem Sprung wenig genug Gesundheit bleibt.',
  starts: 'Startausrüstung',
  labelled: '{label}: {value}',
  rulesTitle: 'Allgemeine Regeln',
  seeNotes: '{line} (siehe Allgemeine Regeln)',
  soldSometimes: 'Laden auf Ebene {depth}: {price} Gold, mit einer Chance von {chance} im Angebot',
  beyondTable:
    'Die Tabellen enden bei {top}. Jede Stufe darüber ändert die Werte um so viel wie zwischen den letzten beiden Zeilen.',
  losesEnchantment:
    'Beim Aufwerten kann eine verzauberte Waffe die Verzauberung verlieren, je höher die Stufe, desto eher. Chancen: {page}.',
  losesGlyph:
    'Beim Aufwerten kann eine Rüstung ihre Glyphe verlieren, je höher die Stufe, desto eher. Chancen: {page}.',
} satisfies WikiTranslation<typeof en>;
