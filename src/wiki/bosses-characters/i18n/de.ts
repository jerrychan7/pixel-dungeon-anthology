import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Diese Seite zeigt, wie jeder Boss kämpft, welche Werte er hat und was er hinterlässt.',
  generalRules: 'Allgemeine Regeln',
  resistNote:
    'Widerstand: Schaden aus dieser Quelle ist zufällig zwischen null und dem vollen Wert. Immun: gar keine Wirkung.',
  bossHitNote:
    'Die Trefferchancen auf dieser Seite gelten für einen Krieger ohne Ausrüstung, dessen Heldenstufe der Nummer der Ebene entspricht.',
  wipeNote: 'Die Schriftrolle der Auslöschung tötet weder die fünf Bosse noch die zwei Fäuste.',
  resists: 'Widerstand gegen',
  immune: 'Immun gegen',
  toxicGas: 'Giftgas',
  sleep: 'Magischer Schlaf',
  special: 'Verhalten',
  quest: 'Quest',
  reward: 'Belohnung',
  oneOf: 'Eines davon',
  army: 'Untote Zwerge',
  fistsAlive: 'Lebende Fäuste',
  damageTaken: 'Erlittener Schaden',
  lifeDamage: 'Ebene des Topfbruchs',
  onHit: 'bei einem Treffer',
  rockCondition: 'bei jedem seiner Schritte, wenn du neben ihm stehst',
  tomeCondition:
    'Wird nicht hinterlassen, wenn diese Klasse schon das Meisterschaftsabzeichen hat und du noch keine Unterklasse gewählt hast: Dann beginnst du das Spiel mit dem Buch.',
  thornsCondition: 'immer +{level}',
  ghostWeaponCondition: 'wenn du die Waffe wählst',
  ghostArmorCondition: 'wenn du die Rüstung wählst',
  wandCondition: 'einer der zwei angebotenen Zauberstäbe; du nimmst einen',
  pickaxeCondition: 'für die Quest geliehen und dann zurückgenommen',
  gooArena:
    'Sobald er sich bewegt, wird die Treppe nach oben überflutet, und das bleibt so, bis er stirbt.',
  gooWater: 'Steht er im Wasser, gewinnt er in jedem Zug Gesundheit zurück: {healing}.',
  gooOoze: 'Jeder Treffer löst mit einer Chance von {chance} den Effekt {effect} aus.',
  gooPump:
    'Wenn er angreifen könnte, besteht eine Chance von {chance}, dass er sich stattdessen {turns} Züge lang aufbläht.',
  gooBlow:
    'Der Angriff nach dem Aufblähen verursacht {damage} Schaden. Neben dir trifft er mit einer Chance von {adjacent}; aus einem Feld mehr Abstand springt er heran, mit einer Chance von {leap}.',
  gooCancel: 'Wenn du seine Reichweite verlässt, verfällt das Aufblähen.',
  tenguArena:
    'Er erscheint, sobald du seine Kammer betrittst; die Tür bleibt verschlossen, bis er stirbt.',
  tenguRange: 'Er wirft aus jeder Entfernung, wenn die Linie frei ist.',
  tenguJump:
    'Sieht er sein Ziel, kann es aber nicht angreifen, teleportiert er sich, statt zu gehen. Stehst du ab seinem {n}. Angriff neben ihm, teleportiert er sich weg, statt anzugreifen, und zählt von vorn.',
  tenguTraps:
    'Jede Teleportation kann ein paar inaktive Fallen in sichtbare Giftpfeil-Fallen verwandeln. Der Ring entlang der Wände ändert sich nie.',
  dmArena:
    'Er erscheint, sobald du den Startraum verlässt, und der Rückweg ist versperrt, bis er stirbt.',
  dmGas: 'Er stößt dort, wo er steht, Giftgas aus und ist selbst immun dagegen.',
  dmRocks:
    'Bei jedem Schritt lässt er Steine auf eines der Felder um sich herabstürzen. Ein bestimmtes Feld wird mit einer Chance von {chance} getroffen; wer dort steht, ist {turns} Züge lang gelähmt.',
  dmStay: 'Solange er neben dir steht, geht er nicht.',
  dmRepair:
    'Tritt er auf eine inaktive Falle, repariert er sich um einen zufälligen Betrag, der kleiner ist als seine fehlende Gesundheit.',
  kingArena:
    'Er erscheint, sobald du die Startkammer verlässt; die Tür bleibt verschlossen, bis er stirbt.',
  kingSummon:
    'Solange er weniger untote Zwerge hat als erlaubt, geht er zu einem Podest und beschwört, statt anzugreifen. Er wechselt zwischen den beiden Podesten.',
  kingBlock:
    'Er kann nicht beschwören, solange jemand anderes auf dem Podest steht, zu dem er will. Greift er aber einen Gegner an, der darauf steht, wechselt er zum anderen Podest und kann dort beschwören, wenn es frei ist.',
  kingArmy: 'Je weniger Gesundheit er hat, desto mehr untote Zwerge hält er:',
  kingAfter: 'Seine Diener bleiben nach seinem Tod.',
  undeadStun: 'Jeder Treffer lähmt dich mit einer Chance von {chance} für {turns} Zug.',
  yogArena:
    'Er erscheint mit seinen zwei Fäusten, sobald du die Treppe verlässt; die Treppe nach oben verschwindet, bis er stirbt.',
  yogStill:
    'Er bewegt sich nicht und greift nicht an. Wenn er Schaden nimmt, kommen die Fäuste zu ihm. Wenn du ihn tötest, sterben auch die Fäuste.',
  yogShare: 'Die Fäuste schützen ihn:',
  yogReload:
    'Ein Fehler aus dem Original, der beibehalten wurde: Beim Laden eines Spielstands wird die Zahl der Fäuste nicht zurückgesetzt. Gehst du mitten im Kampf ins Hauptmenü und lädst erneut, ohne die App neu zu starten, nimmt Yog-Dzewa {reloaded} des Schadens; sind beide Fäuste tot, sind es immer noch {after}, bis du die App neu startest.',
  yogAssassin:
    'Der Zusatzschaden beim Überraschungsangriff ({assassin}) wirkt bei ihm (siehe {page}).',
  yogLarva:
    'Jeder Treffer im Nahkampf oder mit einer Fernkampfwaffe lässt neben ihm eine {larva} entstehen, wenn Platz ist.',
  fistWater:
    'Steht sie im Wasser, gewinnt sie in jedem Zug Gesundheit zurück, auch über ihr Maximum hinaus: {healing}.',
  fistFire: 'Sie hält die Felder um sich herum in Brand.',
  fistRanged:
    'Bei freier Linie greift sie auch aus der Ferne an, mit einer Trefferchance von {chance}. Das dauert doppelt so lange.',
  larvaBorn: 'Entsteht aus {yog}, wenn ihn ein Nahkampf- oder Fernkampfangriff trifft.',
  noArmorReduce: 'Die Rüstung verringert den Fernangriff nicht.',
  floorsOnce: 'Höchstens einmal pro Spiel, auf einer dieser Ebenen (je {chance}): ',
  ghostKinds:
    'Eine von drei Bitten, je {chance}. Nur Gegner, die du auf der Ebene des Geists tötest, zählen.',
  ghostRose:
    '{item}: Töte Ratten, Gnolle oder Krabben, bis eines dieser Monster den Gegenstand hinterlässt. Der erste getötete Gegner hinterlässt ihn mit einer Chance von {chance}; höchstens {max} getötete Gegner sind nötig.',
  ghostRat:
    '{item}: Nach deiner Zusage lockt das nächste solche Monster, das du tötest, eine {rat} an, die den Gegenstand trägt.',
  ghostCurse:
    'Oder der Geist bittet um Erlösung: Stimmst du zu, verwandelt er sich in dieses Monster: {curse}. Besiege es und sprich dann mit dem Geist.',
  ghostReward:
    'Wähle eine Waffe oder eine Rüstung. Beide stehen fest, sobald der Geist erscheint, und sind identifiziert.',
  ghostEnchant:
    'Die Waffe ist mit einer Chance von etwa {weapon} verzaubert; die Rüstung trägt mit einer Chance von {armor} eine Glyphe.',
  ghostNoArmor:
    'Bei der Herausforderung „{challenge}“ ist die angebotene Rüstung eine verschlechterte Stoffrüstung.',
  ghostLevels: 'Aufwertungsstufe, gleiche Chancen für Waffe und Rüstung:',
  ghostOdds:
    'Welches Stück es ist, hängt davon ab, wie oft das Spiel bis dahin diesen Gegenstand erzeugt hat: {potion}. Je öfter, desto wahrscheinlicher ist Ausrüstung, die mehr Stärke braucht. Anteile aus {runs} erzeugten Spielen:',
  wmKinds: 'Eine von drei Bitten. Jede wird zuerst mit einer Chance von {chance} gezogen:',
  wmBerry: '{item}: Die Pflanze wächst irgendwo auf dieser Ebene.',
  wmDust: '{item}: in einem Knochenhaufen auf dieser Ebene.',
  wmFish:
    '{item}: im Wasser versteckt. Hat die Ebene mehr als {limit} Wasserfelder, wird diese Bitte durch eine der beiden anderen ersetzt.',
  wmShares: 'Über ganze Spiele verteilten sich die Bitten so:',
  wmReward:
    'Bring den Gegenstand zurück und wähle einen von zwei Zauberstäben: einen Kampf-Zauberstab oder einen Hilfszauberstab. Welche Zauberstäbe es sind, siehst du erst bei der Wahl. Der Zauberstab ist identifiziert.',
  wandLevels: 'Aufwertungsstufe des Zauberstabs:',
  wmBattle: 'Kampf-Zauberstab, einer davon',
  wmOther: 'Hilfszauberstab, einer davon',
  bsKinds:
    'Einer von zwei Aufträgen, je {chance}. Er leiht dir eine {pickaxe} und nimmt sie danach zurück.',
  bsGold:
    'Bring {n} Stück ({item}), mit der Spitzhacke aus den Adern der Höhlenebenen abgebaut. Er nimmt alles, was du davon trägst.',
  bsMine:
    'Eine Ader abzubauen dauert {turns} Züge (Aufsammeln inbegriffen) und erhöht deinen Hunger um {hunger}, außer wenn du schon am Verhungern bist (siehe {page}).',
  bsBlood:
    'Oder beflecke die Spitzhacke mit Blut: Rüste sie aus und versetze diesem Monster den Todesstoß: {bat}.',
  bsReward:
    'Nach dem Auftrag, nur einmal: Er schmiedet zwei Gegenstände derselben Art um, das dauert {turns} Züge. Der mit der höheren Aufwertungsstufe (bei Gleichstand der erste) steigt um eine Stufe, der andere wird zerstört. Beide müssen identifiziert, nicht verflucht, nicht verschlechtert und aufwertbar sein.',
  impKinds: 'Einer von zwei Aufträgen, je {chance}. Münzen fallen erst, nachdem du zugesagt hast.',
  impGolems: 'Gegen Golems: Bring {n} Stück ({item}). Jeder Golem hinterlässt eines.',
  impMonks: 'Gegen Mönche: Bring {n} Stück ({item}). Jeder Mönch hinterlässt eines.',
  impTake: {
    one: 'Er nimmt nur {n} Münze. Die übrigen bleiben in deinem Rucksack und bringen beim Verkauf je {price} Gold.',
    other:
      'Er nimmt nur {n} Münzen. Die übrigen bleiben in deinem Rucksack und bringen beim Verkauf je {price} Gold.',
  },
  impReward: 'Ein verfluchter Ring, identifiziert. Einer davon, je {chance}:',
  ringLevels: 'Aufwertungsstufe des Rings:',
  impShop: 'Seine Waren stehen auf der {shop}.',
  shopLink: 'Seite der Ebene',
  shopFloors:
    'Was verkauft wird und was es kostet, steht auf der Seite jeder Ebene. Läden gibt es auf den Ebenen: ',
  shopBuy:
    'Manche Preise hängen davon ab, ob du den Trank oder die Schriftrolle schon kennst. Trägst du den Ring ({ring}), halbieren sich die Preise im Laden.',
  shopChallenge:
    'Bei manchen Herausforderungen liegt statt dieser Waren ein Goldhaufen im Regal. Sein Preis ist {price}, du kannst ihn also einfach nehmen:',
  shopSell:
    'Du kannst an jeden Händler verkaufen. Der gezahlte Preis hängt nicht von der Ebene ab. Dinge ohne Wert lassen sich nicht verkaufen.',
  shopFlee:
    'Wenn du ihn angreifst oder mit irgendeinem Effekt belegst, verschwindet er, und alle Waren mit ihm.',
  shopWipe: 'Der Gegenstand {scroll} entfernt ihn, und du kannst die Waren kostenlos nehmen.',
  ratWhere:
    'Schläft auf Ebene {floor} in einem versteckten Raum neben dem Raum mit dem Ausgang. Er ist in {chance} der Fälle dort (aus {runs} erzeugten Spielen).',
  ratTalk: 'Wenn du ihn ansprichst, wacht er auf. Er kann nicht verletzt werden.',
  ratChests:
    'Im Raum stehen Truhen: Jede enthält mit einer Chance von {gold} Gold ({min} bis {max}), von {weapon} eine Waffe, von {armor} eine Rüstung. Eine der Truhen ist ein {mimic}.',
  beeFrom: 'Kommt heraus, wenn dieser Gegenstand zerbricht: {pot}.',
  beeAct: {
    one: 'Sie greift Monster an, die sie selbst sieht (ihre Sichtweite ist {view}, egal was du siehst), und wen sie trifft, der wendet sich gegen sie. Bei jeder ihrer Aktionen verliert sie {n} Lebenspunkt.',
    other:
      'Sie greift Monster an, die sie selbst sieht (ihre Sichtweite ist {view}, egal was du siehst), und wen sie trifft, der wendet sich gegen sie. Bei jeder ihrer Aktionen verliert sie {n} Lebenspunkte.',
  },
  swap: 'Läufst du gegen diese Kreatur, tauschst du mit ihr den Platz.',
  beeStats:
    'Ihre Stärke hängt von der Ebene ab, auf der der Topf zerbrochen wurde: Jede Ebene tiefer bringt {step} Lebenspunkte mehr, und der Schaden wächst mit der Gesundheit.',
  mirrorFrom:
    'Entsteht durch den Gegenstand {scroll} (bis zu {n}, wenn Platz ist) oder durch die Glyphe ({glyph}).',
  mirrorCopy:
    'Genauigkeit und Schaden werden beim Erscheinen von dir übernommen; jeder Angriff verursacht denselben Schaden.',
  mirrorFrail:
    'Seine Gesundheit beträgt nur {health}, jeder Angriff darauf trifft, und nach einem eigenen Treffer verschwindet es.',
  bsRoom:
    'Er braucht einen ausreichend großen normalen Raum; hat eine Ebene keinen, kann er noch auf einer späteren Ebene dieser Liste auftauchen.',
  beeImmune: 'Immun gegen den Effekt {poison}.',
  mirrorImmune: 'Immun gegen Giftgas und den Effekt {burning}.',
  charactersWipe: 'Der Gegenstand {scroll} entfernt jeden dieser Charaktere auf deiner Ebene.',
} satisfies WikiTranslation<typeof en>;
