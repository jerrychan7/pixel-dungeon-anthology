import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Betoveringen zitten op wapens en kunnen werken als je raakt. Symbolen zitten op harnassen en kunnen werken als je geraakt wordt. Een voorwerp heeft er hoogstens één tegelijk.',
  sources:
    'Herkomst: als je de {scroll} leest, komt er een op een slagwapen, de {boomerang} of een harnas. Een bestaande wordt door een andere soort vervangen. De rol verwijdert de vloek ook en herstelt het voorwerp helemaal. Een slagwapen of harnas dat je vindt, kan er al een hebben (wapen: {weapon}, harnas: {armor}). Het wapen van een {statue} is altijd betoverd.',
  price:
    'Een betoverd slagwapen is {percent} meer waard, net als een harnas met een symbool. Dat geldt niet voor een klassenharnas.',
  broken:
    'Voor de kansen en effecten telt een niveau onder nul als nul. Een kapot voorwerp telt ook als nul.',
  blockTitle: 'Harnas met een symbool vangt meer op',
  block:
    'Een harnas met een symbool kan meer schade opvangen, welk symbool het ook is. Een klassenharnas houdt de bescherming van het moment dat het werd gemaakt: een later toegevoegd symbool verhoogt die niet.',
  classGold: 'Een klassenharnas kost {gold} goud per treffer.',
  extraBlock: 'Extra opgevangen schade (maximum)',
  weaponList: 'Betoveringen voor wapens',
  glyphList: 'Symbolen voor harnassen',
  glow: 'Gloed',
  share: 'Aandeel bij willekeurige keuze',
  harmsYou: 'Kost of risico voor de drager',
  yes: 'Ja',
  fast: ' (knippert sneller)',
  statuses: 'Effecten:',
  immune: 'Geen effect op:',
  partly: 'Werkt maar deels op:',
  extraDamage: 'Extra schade',
  setOnFire: 'Kans om in brand te steken',
  poisonTotal: 'Totale schade door gif',
  healUpTo: 'Geneest tot (deel van aangerichte schade)',
  hitDamage: 'Schade van de treffer',
  picked: 'Werkt als',
  averageExtra: 'Gemiddelde extra schade',
  rooted: '{roots} (beurten)',
  shield: 'Schade die het opvangt',
  attackerCharmed: 'Aanvaller: {charm}, duur',
  youCharmed: 'Jij: {charm}, duur',
  attackerFrozen: 'Aanvaller: {freeze}, duur',
  youBurn: 'Jij: {burn}, duur',
  upTo: 'tot {turns}',
  armorColumn: 'Harnassen',
  goldPerHit: 'Goud per treffer die je krijgt',
  onAttacker: 'Op de aanvaller',
  onWearer: 'Op de drager',
  whenHeroHit: 'Als een {statue} dit tegen jou gebruikt',
  fire: 'Doet extra schade door vuur en kan het doelwit het effect {burn} geven.',
  poison:
    'Geeft het doelwit het effect {poison}. Het doelwit krijgt elke beurt schade. Als het effect opnieuw wordt toegebracht, begint de tijd opnieuw te lopen; de duur wordt niet opgeteld.',
  death:
    'Probeert het doelwit meteen te doden. Vijanden die weerstand hebben, krijgen in plaats daarvan willekeurige schade, van niets tot hun huidige gezondheid. Immune vijanden krijgen geen schade. Als een {statue} dit tegen jou gebruikt, kan het ook jou meteen doden.',
  paralysis: 'Geeft het doelwit het effect {paralysis}. Schade kan het eerder beëindigen.',
  slowness:
    'Geeft het doelwit het effect {slow}. Hoe langer het effect nog duurt, hoe trager het doelwit.',
  leech:
    'Elke treffer herstelt een willekeurige hoeveelheid van je gezondheid, van niets tot het aandeel hieronder. Je gezondheid komt niet boven je maximum.',
  shock:
    'De bliksem doet het doelwit extra schade, minder dan de helft van de treffer (minstens één). Daarna springt hij naar wezens ernaast, vriend of vijand. Elke schok is minstens de helft van de vorige, maar kleiner, zodat de keten ophoudt. Hij springt nooit terug naar de aanvaller. In water is de schade dubbel.',
  instability:
    'Elke treffer werkt als een van de andere betoveringen, willekeurig gekozen. De kans hieronder is de kans dat de gekozen betovering effect heeft.',
  horror:
    'Geeft het doelwit het effect {fear}, zodat het vlucht; elke keer komen er {terror} beurten bij. Schade beëindigt het effect altijd als er minder dan {terror} beurten over zijn; bij {terror} of meer blijft het. Als een {statue} dit tegen jou gebruikt, krijg je in plaats daarvan het effect {dizzy}, elke keer {vertigo} beurten.',
  luck: 'Bepaalt je schade opnieuw, één keer meer dan het verbeteringsniveau. Elke nieuwe uitkomst wordt verlaagd met zijn volgnummer (de eerste met één, de tweede met twee, enzovoort) en de beste uitkomst telt. Het harnas van het doelwit verlaagt de nieuwe uitkomsten niet. Daardoor levert dit tegen een doelwit met harnas meer op, en met een beter wapen ook.',
  tempering:
    'Elke treffer herstelt duurzaamheid ({restored} punt), zodat een wapen dat nog werkt niet door slijtage kapotgaat. Een kapot wapen wordt niet hersteld.',
  affection:
    'Een aanvaller naast je kan het effect {charm} krijgen, en dan krijg jij het ook van hem. Zolang het duurt, kun je die vijand niet van dichtbij aanvallen; werpwapens en toverstaven werken gewoon. Als het opnieuw wordt toegebracht, komt de tijd erbij. Vanaf {level} stijgt de kans niet meer.',
  antiEntropy:
    'Kan een aanvaller naast je het effect {freeze} geven en jou het effect {burn}. Schade ontdooit de bevroren aanvaller.',
  autoRepair:
    'Elke treffer die je krijgt, kost goud en herstelt één punt duurzaamheid. Dezelfde treffer laat het harnas daarna gewoon slijten, dus in de praktijk slijt het niet meer verder. Een kapot harnas wordt niet hersteld. Je betaalt ook als het harnas onbeschadigd is, en bij een harnas dat nooit is verbeterd of dat is aangetast, hoewel dat helemaal niet slijt. Zonder genoeg goud gebeurt er niets.',
  bounce:
    'Kan een aanvaller naast je één vakje wegduwen, als het vakje achter hem vrij is. Vallen en afgronden tellen als vrij, dus de aanvaller kan een val activeren of naar beneden vallen (vliegende wezens vallen niet).',
  displacement:
    'Kan je naar een willekeurig vrij vakje in zicht teleporteren. Hoe meer vrije vloer je kunt zien, hoe groter de kans dat het lukt. Doet niets op eindbaasverdiepingen.',
  entanglement:
    'Kan jou het effect {roots} geven, samen met een {shield}, dat schade van gewone aanvallen opvangt tot je beweegt. Het houdt geen gas, vuur of magie tegen, en ook niet de treffer die dit activeerde. Bij hogere niveaus zit je korter vast. Als je zweeft, raak je niet geworteld.',
  metabolism:
    'Kan voedsel in gezondheid omzetten: geneest minder dan {share} van je maximale gezondheid en kost evenveel honger als {turns} beurten. Doet niets als je uitgehongerd bent of je gezondheid vol is.',
  multiplicity:
    'Als er plaats is, kan er naast je een {image} van jou ontstaan, ten koste van hoogstens {share} van je maximale gezondheid. Dit kan je doden.',
  potential:
    'Als een vijand naast je je raakt, kan de bliksem jullie allebei treffen. Hij krijgt hoogstens de schade van de treffer, en jij hoogstens wat hij kreeg.',
  stench:
    'Kan giftig gas vrijlaten onder een aanvaller naast je. Het gas verspreidt zich en kan ook jou schade doen.',
  viscosity:
    'Kan de schade van een treffer uitstellen en die later aan je toebrengen, {n} punt per beurt. De uitgestelde schade telt op.',
  orange: 'oranje',
  indigo: 'donkerpaars',
  black: 'zwart',
  gold: 'geel',
  darkRed: 'donkerrood',
  blue: 'blauw',
  darkGrey: 'donkergrijs',
  brightGreen: 'felgroen',
  dustyPink: 'oudroze',
  white: 'wit',
  pink: 'roze',
  deepBlue: 'diepblauw',
  beige: 'beige',
  skyBlue: 'hemelsblauw',
  red: 'rood',
  green: 'groen',
  purple: 'paars',
  lightBlue: 'lichtblauw',
  darkGreen: 'donkergroen',
  rulesTitle: 'Algemene regels',
  higher: 'Bij {level}:',
  glyphTrigger:
    'Symbolen reageren alleen op een gewone aanval van een vijand die raak is. Vallen, gas, vuur en magie zoals schichten en stralen activeren ze niet.',
  weaponSelf:
    'De betovering op je eigen wapen doet jou niet rechtstreeks schade. Een doelwit dat op iets brandbaars in brand wordt gestoken, kan wel een vuur veroorzaken dat jou verbrandt.',
  instabilityScene:
    'Berekend voor een {sword} met precies genoeg kracht tegen een doelwit zonder harnas, terwijl je gezondheid niet vol is. Hoe vaak sommige gekozen betoveringen werken, hangt af van de schade die een {sword} kan aanrichten. Bij volle gezondheid werkt de betovering die je geneest nooit.',
  luckStrength: 'De tabellen gaan uit van precies genoeg kracht voor het wapen.',
  luckBare: '{sword} tegen een doelwit zonder harnas:',
  luckArmored:
    '{sword} tegen een doelwit dat evenveel schade opvangt als dit monster: {foe} (tot {n}):',
  frozenElemental: 'Als een {elemental} bevriest, krijgt hij ook {damage} schade.',
  openCells: '{cells} vrije vakjes',
  transmutation:
    'De Put van Transmutatie verandert een betoverd slagwapen (behalve een {sword}) in een ander wapen met een nieuwe willekeurige betovering.',
  classLevel:
    'Een klassenharnas houdt niet het niveau van het harnas waarvan het is gemaakt en kan niet worden verbeterd. Daarom werkt zijn symbool altijd zoals in de kolom {level}.',
  glyphShare: 'Bij een willekeurige keuze heeft elk symbool hetzelfde aandeel: {share}.',
  immuneAttacker: 'Geen effect op deze aanvallers (jij kunt er nog wel last van hebben):',
  durationTurns: 'Duur (beurten)',
  loss: 'Door te verbeteren kan een betovering of symbool verdwijnen; de kansen staan op de pagina {page}.',
  ignoresCharm: 'Deze vijanden blijven je aanvallen, ook als ze bekoord zijn:',
  always: 'De kans is op elk niveau {chance}.',
  sameExtra: 'Gemiddelde extra schade: {n} op elk niveau.',
  pumped: '{goo} negeert de bekoring ook terwijl het zich oppompt voor een aanval.',
} satisfies WikiTranslation<typeof en>;
