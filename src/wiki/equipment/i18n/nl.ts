import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Wapen',
  meleeTitle: 'Slagwapens',
  strengthTitle: 'Vereiste kracht',
  upgradeTitle: 'Verbeteringen',
  wearTitle: 'Duurzaamheid',
  foundTitle: 'Willekeurige vondsten',
  changeTitle: 'Een wapen aanpassen',
  thrownTitle: 'Werpwapens',
  classTitle: 'Klassenharnas',
  missing: 'Tekort aan kracht',
  accuracy: 'Nauwkeurigheid',
  attackTime: 'Beurten per aanval',
  timeFactor: 'Aanvalsduur',
  dodge: 'Ontwijking',
  moveSpeed: 'Bewegingssnelheid',
  spare: 'Overtollige kracht',
  extraDamage: 'Extra schade per treffer',
  upTo: 'tot {n}',
  strengthNeed: 'Vereiste kracht',
  hits: 'Treffers tot het kapot is',
  blocks: 'Opgevangen schade per treffer',
  blocksGlyph: 'Met een symbool',
  quantity: 'Te vinden in stapels van',
  each: 'Verkoopprijs per stuk',
  throwTime: 'Beurten per worp',
  onHit: 'Bij een treffer',
  getTitle: 'Waar te krijgen',
  sold: 'Winkel op verdieping {depth}: {price} goud',
  randomFind: 'Kan als willekeurig wapen in de kerker opduiken.',
  randomArmor: 'Kan als willekeurig harnas in de kerker opduiken.',
  rooms: 'Kamers',
  source: 'Gemaakt van',
  madeCell: 'vereist {str}, vangt {blocks} op',
  weaponShort:
    'Als een wapen meer kracht vereist dan je hebt, raak je er minder vaak mee en val je trager aan.',
  weaponSpare:
    'Overtollige kracht voegt willekeurige schade toe aan je treffers van dichtbij. De jageres krijgt die schade juist bij geworpen treffers, niet bij treffers van dichtbij.',
  thrownNeed:
    'Bij het gooien heeft de krijger voor volle nauwkeurigheid {warrior} meer kracht nodig dan vermeld. De jageres heeft voor nauwkeurigheid {huntress} minder nodig en voor snelheid {speed} minder.',
  adjacent: 'Als je naar een vijand naast je gooit, heb je {factor} van de gewone nauwkeurigheid.',
  thrownLoss:
    'Een werpwapen dat raakt, is verbruikt. Een werpwapen dat mist, valt op de vloer; je kunt het oppakken. De boemerang komt in beide gevallen terug.',
  upgradeWeapon:
    'Elke verbetering van een slagwapen verlaagt de vereiste kracht met één en verhoogt de schade. Een aangetast slagwapen vereist meer kracht en doet minder schade.',
  upgradeArmorText:
    'Elke verbetering van een harnas verlaagt de vereiste kracht met één en laat het meer schade opvangen.',
  wear: 'Alleen verbeterde uitrusting slijt. Voorwerpen op niveau nul of lager gaan nooit kapot. Elke treffer die je met een verbeterd wapen uitdeelt, en elke treffer die je in een verbeterd harnas krijgt, verbruikt één punt duurzaamheid. Als je het niveau van een voorwerp kent, word je gewaarschuwd als het bijna kapotgaat en als het kapotgaat. Een voorwerp met een onbekend niveau geeft helemaal geen waarschuwing.',
  brokenEffect:
    'Een kapot voorwerp werkt in een gevecht als een voorwerp op niveau nul. De vereiste kracht blijft hetzelfde en de verkoopprijs is de helft.',
  identifyWeapon: 'Het niveau van een niet-geïdentificeerd wapen wordt na {hits} treffers bekend.',
  identifyArmor:
    'Het niveau van een niet-geïdentificeerd harnas wordt bekend nadat je {hits} keer bent geraakt terwijl je het draagt.',
  cursed:
    'Een vervloekt voorwerp kun je niet afdoen. Zodra je weet dat het vervloekt is, is de verkoopprijs de helft.',
  enchantedPrice:
    'De verkoopprijs van een betoverd wapen of een harnas met een symbool is {factor} van de vermelde prijs.',
  shopRule:
    'De verkoopprijzen gelden voor een voorwerp dat niet vervloekt is. Hoe dieper een winkel ligt, hoe meer hij vraagt.',
  stone:
    'Met een {stone} balanceer je een wapen uit voor snelheid of voor nauwkeurigheid. Bij snelheid duren aanvallen {time} van de gewone tijd. Bij nauwkeurigheid wordt de nauwkeurigheid {accuracy}.',
  rogueSpare:
    'Bij een schurk helpt elk punt overtollige kracht evenveel bij het ontwijken als {levels} heldenniveau omhoog.',
  armorShort:
    'Als een harnas meer kracht vereist dan je hebt, ontwijk je slechter en beweeg je trager.',
  classMade:
    'Een klassenharnas maak je door de {kit}, buit van de {king}, op een willekeurig harnas te gebruiken. Het houdt de vereiste kracht, de opgevangen schade en het symbool van dat harnas zoals ze op dat moment zijn.',
  classFixed:
    'Daarna kun je het niet verbeteren. Het slijt nooit en heeft geen verkoopprijs. Alleen de bijbehorende klasse kan het dragen.',
  incendiaryFire: 'Veroorzaakt brand als het vakje kan branden.',
  bleedingFromDamage: 'De sterkte is gelijk aan de schade van de treffer.',
  thrownHeld:
    'Alleen de jageres en de schurk kunnen werpwapens in de hand nemen. Als je ze van dichtbij gebruikt, verbruikt elke treffer er één, behalve bij de boemerang.',
  foundWeapon:
    'Een willekeurig gemaakt slagwapen kan al verbeterd of aangetast zijn. Een aangetast wapen is vervloekt. Ongeveer {special} is betoverd. Van twee willekeurige kandidaten houdt het spel het wapen waarvan de vereiste kracht het dichtst ligt bij de kracht die je op dat punt zou moeten hebben.',
  foundArmor:
    'Een willekeurig gemaakt harnas kan al verbeterd of aangetast zijn. Een aangetast harnas is vervloekt. {special} heeft een symbool. Van twee willekeurige kandidaten houdt het spel het harnas waarvan de vereiste kracht het dichtst ligt bij de kracht die je op dat punt zou moeten hebben.',
  ratKing:
    'Uitzondering: in de kisten van de {king} zijn wapens en harnassen nog verder aangetast, zonder dat er een vloek bij komt. Hun niveau kan dalen tot {lowest} en ze hoeven niet vervloekt te zijn. Werpwapens liggen daar per stuk.',
  statueWeapon:
    'Het wapen dat een {statue} laat vallen, is altijd betoverd, nooit vervloekt en nooit aangetast.',
  equipSpeed:
    'Van harnas wisselen duurt langer als je trager beweegt, bijvoorbeeld door een te zwaar harnas.',
  equipTime:
    'Beurten om er een te gaan dragen: {one}. Om te wisselen met wat je al draagt: {swap}.',
  beforePick:
    'Kans op elk niveau voor één willekeurige kandidaat. Doordat het spel er een van twee houdt, zijn de echte kansen iets anders.',
  repair:
    'Elke verbetering herstelt de volle duurzaamheid. Bij een kapot voorwerp herstelt de {upgrade} het alleen en komt er geen niveau bij.',
  repairEnchant:
    'De {enchant} herstelt een voorwerp ook, maar vervangt de betovering of het symbool door een andere soort.',
  repairStone:
    'Een {stone} herstelt ook een wapen, maar je moet het dan anders uitbalanceren dan het al is.',
  repairTempering: '{tempering} herstelt bij elke treffer één punt duurzaamheid.',
  repairAuto:
    '{autoRepair} herstelt elke keer dat je geraakt wordt één punt duurzaamheid, voor {gold} goud: hoe zwaarder het harnas, hoe meer. Als je niet genoeg goud hebt, wordt er niets hersteld.',
  beyondHits:
    'Boven {top} neemt dit aantal per niveau met nog {step} af, tot het vanaf niveau {level} op {floor} blijft.',
  reforge:
    'Een {sword} van niveau één of hoger kun je hersmeden: het wordt verbruikt en een ander slagwapen krijgt er een niveau bij en houdt zijn betovering.',
  smith:
    'Als je zijn opdracht hebt voltooid, smelt de {smith} één keer twee voorwerpen van dezelfde soort samen. Beide moeten geïdentificeerd zijn, niet vervloekt en niet aangetast. Het voorwerp met het hoogste niveau gaat een niveau omhoog en het andere verdwijnt. Zoals bij elke verbetering kan de betovering of het symbool verloren gaan.',
  classWorn:
    'De vaardigheid werkt alleen zolang je het harnas draagt. De schade die het opvangt, is vastgelegd toen het werd gemaakt.',
  classNpc:
    'Vaardigheden raken ook wezens die geen vijand zijn. Als een {shopkeeper} zo geraakt wordt, vlucht hij en verdwijnt alle koopwaar.',
  healthCost:
    'De vaardigheid gebruiken kost een derde van je huidige gezondheid en vereist minstens {minimum} gezondheid.',
  warriorArmor:
    'Heldensprong: spring naar een gekozen vakje. Iedereen naast de plek waar je landt, krijgt {turns} beurten het effect {paralysis}. Een {berserker} die dan {share}% gezondheid of minder overheeft, krijgt het effect {fury}.',
  mageArmor:
    'Gesmolten aarde: iedereen in zicht krijgt het effect {burning} en {turns} beurten het effect {roots}.',
  rogueArmor:
    'Rookbom: spring naar een vrij vakje in zicht. Iedereen die je kon zien, krijgt {turns} beurten het effect {blindness} en vijanden raken je spoor kwijt.',
  huntressArmor:
    'Spookklingen: val iedereen in zicht aan met het wapen in je hand, in de tijd van één aanval.',
  onEmptyCell: 'Naar een leeg vakje gegooid',
  lasts: '{status}: {turns} beurten',
  bleeds: '{status}, met als beginsterkte de aangerichte schade',
  furyCondition: 'Alleen de berserker, als hij na de sprong weinig genoeg gezondheid overheeft.',
  starts: 'Startvoorwerp van',
  labelled: '{label}: {value}',
  rulesTitle: 'Algemene regels',
  seeNotes: '{line} (zie Algemene regels)',
  soldSometimes: 'Winkel op verdieping {depth}: {price} goud, met {chance} kans te koop',
  beyondTable:
    'De tabellen stoppen bij {top}. Bij elk niveau daarboven veranderen de waarden evenveel als tussen de laatste twee rijen.',
  losesEnchantment:
    'Als je een betoverd wapen verbetert, kan de betovering verdwijnen. Hoe hoger het niveau, hoe groter de kans. Kansen: {page}.',
  losesGlyph:
    'Als je een harnas met een symbool verbetert, kan het symbool verdwijnen. Hoe hoger het niveau, hoe groter de kans. Kansen: {page}.',
} satisfies WikiTranslation<typeof en>;
