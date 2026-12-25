import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Een monster valt andere monsters aan die het ziet; ziet het er geen, dan komt het nog steeds op je af.',
    Barkskin: 'Extra harnas dat langzaam verdwijnt.',
    Bleeding: 'Je verliest elke beurt gezondheid, steeds minder.',
    Blindness: 'Je ziet alleen de vakjes naast je en kunt geen rollen lezen.',
    Burning: 'Je krijgt schade door vuur.',
    Charm:
      'Wie je bekoord heeft, kun je niet van dichtbij aanvallen; werpwapens en toverstaven werken zoals altijd.',
    Combo: 'Treffers van een gladiator vlak na elkaar doen extra schade.',
    Cripple: 'Je beweegt trager.',
    Disguise: 'Je ziet eruit als een andere klasse. Alleen het uiterlijk verandert.',
    Frost: 'Stijf bevroren: je kunt niets doen.',
    Hunger: 'Je moet eten.',
    Invisibility: 'Monsters kunnen je niet zien.',
    Levitation: 'Je zweeft over vallen, afgronden en water.',
    Light: 'Je ziet verder op donkere plekken.',
    MindVision: 'Je voelt elk monster op de verdieping.',
    Ooze: 'Bijtend slijm vreet aan je tot je het eraf wast.',
    Paralysis: 'Je kunt niets doen.',
    Poison: 'Je verliest elke beurt gezondheid; hoe meer tijd er over is, hoe meer.',
    Rage: 'Een monster rent op het lawaai af en loopt over vakjes die het normaal mijdt, zoals vallen.',
    Roots: 'Je kunt niet bewegen, maar wel aanvallen.',
    Shadows: 'Monsters kunnen je niet zien, en jij ziet alleen de aangrenzende vakjes.',
    Terror: 'Een monster vlucht voor wie het bang heeft gemaakt.',
    Vertigo: 'Elke stap gaat in een willekeurige richting; is die geblokkeerd, dan blijf je staan.',
    Slow: 'Alles wat je doet, duurt langer.',
    Health: 'Kruiden genezen je langzaam zolang je stilstaat.',
    HerbalArmor: 'Wortels om je heen vangen schade op zolang je stilstaat.',
    Marked: 'Gemerkt voor het offervuur.',
    DeferedDamage: 'Schade die een symbool tegenhoudt en die je beetje bij beetje alsnog krijgt.',
  },
  does: {
    barkskin:
      'De sterkte daalt elke beurt met één. Bij sterkte {level} bijvoorbeeld vang je tot {armor} meer schade op en duurt het {turns} beurten.',
    barkskinFrom:
      'Een wachter die in hoog gras of op een plant stapt, krijgt als sterkte een derde van de maximale gezondheid (naar beneden afgerond); wie {carpaccio} eet, krijgt soms een kwart (naar beneden afgerond). Krijg je het opnieuw, dan gaat de sterkte alleen naar de nieuwe waarde als die hoger is; de waarden worden niet opgeteld.',
    bleeding:
      'Elke beurt zakt de sterkte naar een willekeurige waarde tussen de helft en net onder de huidige, en je verliest zoveel gezondheid.',
    burning:
      'Het kan een rol in je rugzak verbranden of mysterieus vlees gaar braden, en het steekt brandbare grond in brand. Hoe meer gezondheid je kwijt bent, hoe groter de kans dat het vroeg dooft; bij volle gezondheid gebeurt dat nooit.',
    charm:
      'Een bekoord monster kan wie het bekoord heeft meestal niet aanvallen, maar sommige doen het toch. Ze staan bij {glyph}.',
    combo:
      'De reeks stopt als de volgende treffer te laat komt. De tabel staat op deze pagina: {page}',
    cripple: 'Heeft geen invloed op aanvallen.',
    disguise:
      'Opnieuw uit de {well} drinken geeft {again} beurten extra en een andere vermomming, nooit die van je eigen klasse.',
    fury: 'Alleen een berserker krijgt het, bij {health} gezondheid of minder.',
    gases:
      'Giftig gas doet geen schade en je krijgt geen van deze effecten: {list}. Effecten die je al hebt, blijven.',
    hunger:
      'De honger wordt aan het begin gecontroleerd en daarna steeds na de tijd hieronder. Zolang je uitgehongerd bent, stopt de natuurlijke genezing en geeft elke controle {chance} kans op {damage} schade. De tijd tussen controles is langer zolang je het effect {shadows} hebt.',
    paralysis:
      'Zolang je verlamd of bevroren bent, is je ontwijking {evasion} van normaal; een verlamd monster kan helemaal niet ontwijken. Schade kan de verlamming beëindigen: hoe groter de schade vergeleken met je gezondheid, hoe groter de kans.',
    shadows:
      'Je krijgt het door in het licht van de {garden} te staan zonder vijand in zicht. Het verdwijnt {turns} beurten nadat je weggaat. Zolang je verborgen bent, loopt de honger {slower} keer zo langzaam op.',
    slowness:
      'Hoe meer beurten er over zijn, hoe trager je bent; naarmate het afloopt, wordt je tempo weer normaal.',
    sniper: 'Het volgende werpwapen op de vijand in het vizier kost {time} van de gewone tijd.',
    terror: 'Schade beëindigt het, tenzij er nog {turns} beurten of meer over zijn.',
    weakness: 'Alle toverstaven worden leeggemaakt als het begint.',
    marked:
      'Wie met het merkteken sterft terwijl er een offervuur op de verdieping is, telt als offer. Een monster telt alleen als het je nog ervaring zou geven. Een held met het merkteken geeft het door aan wie hij van dichtbij of met een werpwapen raakt, maar niet door met een toverstaf te schieten.',
    herbalArmor:
      'Het harnas van de plant kan in totaal {share} van je maximale gezondheid aan schade opvangen. Monsters hebben er niets aan.',
    deferred:
      'Het gaat door tot alle uitgestelde schade is toegebracht. Nieuwe uitgestelde schade komt erbij.',
    amok: 'Net als een monster met het effect {rage} loopt het over vakjes die het normaal mijdt, zoals vallen.',
    blindness: 'Een verblind monster ziet ook alleen de vakjes naast zich.',
    frost: 'Mysterieus vlees in je rugzak kan in bevroren carpaccio veranderen.',
    levitation:
      'Als het afloopt, land je en activeer je wat onder je ligt: een val wordt geactiveerd en boven een afgrond val je.',
  },
  value: {
    upTo: 'tot {turns}',
    ofNormal: '{speed} van normaal',
    atLeast: 'minstens {distance} vakjes',
    ofMaximum: '{share} van max. gezondheid',
  },
  ends: {
    reload: 'Verdwijnt als een opgeslagen spel wordt geladen.',
    burningWater: 'In water stappen, tenzij je zweeft.',
    burningFrost: 'Bevroren raken.',
    anyDamage: 'Schade krijgen, hoe weinig ook.',
    fury: 'Gezondheid die weer boven de grens komt.',
    invisibility:
      'Met een vijand in zicht: een aanval van dichtbij, een toverstaf gebruiken, een rol lezen of de heldensprong van het krijgersharnas. Gooien beëindigt het niet.',
    ooze: 'In water stappen.',
    roots: 'Gaan zweven. Wie al zweeft, kan niet geworteld raken.',
    shadows: 'Een vijand die in zicht komt.',
    sniper: 'Een werpwapen naar een willekeurige vijand gooien verbruikt het.',
    herbalHealing: 'Bewegen, of volle gezondheid bereiken.',
    herbalArmor: 'Bewegen, of alles verbruiken wat het kan opvangen.',
  },
  ring: 'Hij verkort sommige negatieve effecten (bronnen met ◆) en kan de schade door vuur, gif, giftig gas, bliksem en de magie van sommige monsters verlagen tot een willekeurig lager getal.',
  ringCursed: 'Een ring met een negatief niveau verkort niets.',
  stack: {
    adds: 'de tijd wordt opgeteld',
    replaces: 'vervangt de oude waarde',
    larger: 'de hoogste waarde blijft',
  },
  from: {
    always: 'De held heeft dit altijd',
    berserker: 'Berserker zakt tot {percent}% gezondheid of minder',
    gladiator: 'Treffers van dichtbij van de gladiator',
    sniper: 'Raken met een werpwapen als sluipschutter of strijdmagiër',
    markedHero: 'Geraakt worden door een held met het merkteken',
    warlock: 'Heksenmeester krijgt ervaring',
  },
  condition: {
    heroOnly: 'alleen de held',
    sniperTime: 'duurt {factor} keer de gewone aanvalstijd van het wapen',
  },
  strength: 'sterkte',
  damageOf: '{damage} schade bij {health} gezondheid',
  hero: {
    rogue: 'Schurk',
    others: 'Andere klassen',
  },
  head: {
    ringDuration: 'Duur effect',
    ringResist: 'Kans om schade te weerstaan',
    ends: 'Stopt eerder',
    immune: 'Immuun',
    level: 'Beginsterkte',
    total: 'Totale schade',
    average: 'Gemiddeld',
    healthLeft: 'Gezondheid over',
    goesOut: 'Kans op doven per beurt',
    hero: 'Held',
    hungry: 'Hongerig na',
    starving: 'Uitgehongerd na',
    damageTaken: 'Opgelopen schade',
    breaks: 'Kans dat het stopt',
    left: 'Beurten over',
    now: 'Schade deze beurt',
    actionTime: 'Tijd per actie',
    every: 'Controle elke',
    food: 'Voedsel',
    restores: 'Honger uitgesteld met',
  },
  rules: {
    title: 'Herhaalde effecten en de {ring}',
    repeat:
      'Tenzij een bron iets anders zegt, gaat het zo als je een effect krijgt dat je al hebt:',
  },
  food: {
    all: 'alles',
  },
  hunger: {
    more: 'Meer op deze pagina: {page}',
  },
  fact: {
    damagePerTurn: 'Schade per beurt',
    damageDealt: 'Toegebrachte schade',
    speed: 'Bewegingssnelheid',
    view: 'Zichtafstand',
    strength: 'Kracht',
    restores: 'Herstelde gezondheid per keer',
    restoresEvery: 'Herstelt elke',
  },
} satisfies WikiTranslation<typeof en>;
