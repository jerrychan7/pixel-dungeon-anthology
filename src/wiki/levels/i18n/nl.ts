import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'De cijfers per kamer en per spel komen uit {runs} gegenereerde spellen; een kans op een verdieping is de kans op minstens één. Geteld worden voorwerpen in kamers, op de vloer en in winkels, niet de buit van monsters, vondsten in hoog gras of het wapen van een levend standbeeld.',
  region: {
    '5': 'Riolen',
    '10': 'Gevangenis',
    '15': 'Grotten',
    '20': 'Dwergenmetropool',
    '26': 'Demonenzalen',
  },
  bossFloor: 'Eindbaasverdieping: {boss}',
  shopFloor: 'Op deze verdieping is een winkel.',
  lastFloor: 'De laatste verdieping. Geen monsters.',
  monsters: 'Monsters',
  startCount: 'Aantal monsters',
  variant:
    'Een monster dat later als vervanging verschijnt, heeft {chance} kans om de zeldzame variant te zijn.',
  always: 'Altijd op deze verdieping:',
  maybe: 'Verdeeld volgens de generatieregels. Willekeurige buit en winkels tellen niet mee.',
  food: 'Op elke gewone verdieping wordt een voedselrantsoen of een pastei gegenereerd (in de uitdaging “Op dieet” in plaats daarvan goud); op eindbaasverdiepingen niet.',
  people: 'Personages:',
  feeling: {
    CHASM: 'Verdieping met afgrond',
    WATER: 'Ondergelopen verdieping',
    GRASS: 'Overwoekerde verdieping',
  },
  feelings:
    'Behalve de eerste verdieping en de eindbaasverdiepingen heeft een verdieping {chance} kans op elk van deze bijzondere indelingen (nooit die met de afgrond vlak vóór een eindbaas; op verdieping {depth} doet alleen die met de afgrond iets):',
  view: 'Zichtafstand',
  viewCells: { one: '{n} vakje', other: '{n} vakjes' },
  sale: 'Te koop',
  item: 'Voorwerp',
  saleRandom:
    'Ook willekeurige toverdranken ×{potions} en willekeurige rollen ×{scrolls}. Niet geïdentificeerd: toverdrank {potion}, rol {scroll}. Na identificatie hangt de prijs af van de soort: toverdranken {potionKnown}, rollen {scrollKnown}.',
  traps: 'Vallen en terrein',
  trapsIntro:
    'De meeste vallen zijn eerst verborgen. Een val werkt één keer. Zwevende wezens activeren geen vallen en monsters activeren geen verborgen vallen. Een voorwerp dat op een val wordt gegooid, activeert die val.',
  trap: {
    ToxicTrap:
      'Laat giftig gas vrij dat zich verspreidt. Het schaadt elke beurt iedereen die erin staat en er niet immuun voor is. De schade neemt toe met de maximale gezondheid en de verdieping. Een gesloten deur houdt het gas tegen.',
    FireTrap: 'Sticht brand. Wie in het vuur staat, brandt tot {turns} beurten lang.',
    ParalyticTrap:
      'Laat verlammend gas vrij. Wie erin staat en niet immuun is, raakt verlamd; elke beurt in het gas zet de duur weer op {turns} beurten.',
    PoisonTrap: 'Vergiftigt wie erop stapt.',
    AlarmTrap:
      'Wekt de monsters op de verdieping en lokt ze naar de val. Levende standbeelden blijven staan.',
    LightningTrap:
      'Neemt {share} van je huidige gezondheid weg. Elk van je toverstaven die niet vol is, krijgt een lading.',
    GrippingTrap:
      'Veroorzaakt het effect bloedend en {turns} beurten lang het effect kreupel. Een harnas vermindert het bloeden.',
    SummoningTrap: 'Roept monsters op rond de val: {counts}. Doet niets op eindbaasverdiepingen.',
  },
  gasNote:
    'Per verdieping: schade door giftig gas per beurt (voor een krijger met een heldenniveau gelijk aan de verdieping), aantal beurten vergiftiging en sterkte van het bloeden zonder harnas.',
  chasm:
    'Een held die valt, komt op de volgende verdieping terecht, verliest {share} van zijn maximale gezondheid en krijgt het effect kreupel. Monsters die vallen, verdwijnen.',
  highGrass:
    'Wordt gras als iemand eroverheen loopt of er een voorwerp op valt. Kans op een zaad: {seed}; op een dauwdruppel: {dew}. De {ring} verhoogt beide kansen. Bij een negatief niveau van de ring komt er niets uit, en in de uitdaging “Onvruchtbaar land” ook niet. De wachter krijgt hier ook het effect schorshuid.',
  roomsNote:
    'Dit zijn de speciale kamers. Een verdieping kan er meerdere hebben; elke soort komt hoogstens één keer per verdieping voor.',
  room: {
    SHOP: 'De winkelier verkoopt koopwaar die op de vloer ligt uitgestald en koopt je voorwerpen.',
    BLACKSMITH:
      'De werkplaats van de smid, omringd door vuurvallen, met wapens of harnassen die er rondliggen.',
    TREASURY:
      'Goud rond een standbeeld. In {chest} van de schatkamers zit het in kisten, en dan is één daarvan altijd een mimic.',
    ARMORY: 'Wapens, harnassen of bommen.',
    LIBRARY: 'Boekenkasten, standbeelden en rollen.',
    LABORATORY: 'Een alchemieketel en toverdranken.',
    VAULT:
      'Een toverstaf of een ring. Op een voetstuk, in een afgesloten kist of als keuze uit twee kristallen kisten: elk {each}.',
    TRAPS:
      'Tussen jou en de schat: vallen met giftig gas ({toxic}), vallen met verlammend gas ({paralytic}) of een afgrond ({chasm}); op de verdieping vóór een eindbaas zijn er oproepvallen in plaats van de afgrond. Er is {chest} kans dat de schat in een kist zit.',
    STORAGE: 'Allerlei voorraden.',
    MAGIC_WELL: 'Een put met een van drie soorten toverwater. De put werkt één keer.',
    GARDEN:
      'Hoog gras. In {jar} van de tuinen staat een {honeypot}, de andere hebben planten uit dit zaad: {sungrass}.',
    CRYPT: 'Een graftombe met een harnas. Bij het openen komt er een {wraith} vrij, of meerdere.',
    STATUE:
      'Een rij standbeelden en een levend standbeeld dat zijn wapen bewaakt. Dood het om het wapen te krijgen.',
    POOL: 'Een ondergelopen kamer met piranha’s en aan de overkant een schat op een voetstuk. Er is {chest} kans dat die in een kist zit.',
    RAT_KING: 'De verzameling kisten van de Rattenkoning. Eén daarvan is een mimic.',
    WEAK_FLOOR:
      'Ongeveer de helft is afgrond. Als je hier springt of valt, kom je meestal in een kuil op de volgende verdieping terecht.',
    PIT: 'Hier land je na een val door een zwakke vloer. In de skeletresten liggen de sleutel en wat buit; als daar iets vervloekts bij zit, komt er een schim uit.',
    ALTAR:
      'Een offervuur op een platform omringd door afgrond (hoog gras op de verdieping vóór een eindbaas). Een wezen dat het vuur in stapt, wordt gemerkt; wie gemerkt sterft, is een offer. Genoeg offers leveren een beloning op.',
  },
  door: {
    LOCKED: 'Afgesloten deur.',
    BARRICADE: 'De doorgang is versperd door een barricade of een boekenkast.',
    HIDDEN: 'Verborgen deur; zoek om hem te vinden.',
    PLAIN: 'Gewone deur, mogelijk verborgen.',
    OPEN: 'Gewone deur, nooit verborgen.',
    ALTAR: 'Alleen een deur als er een gewone kamer naast ligt ({chance}); die kan verborgen zijn.',
    PIT: 'Van buiten afgesloten. De {key} ligt binnen in de skeletresten, zodat wie erin gevallen is eruit kan.',
  },
  provided: 'Op deze verdieping ligt ook een {item}.',
  vaultKey: 'Voor de kisten heb je ook de {key} nodig, die op deze verdieping te vinden is.',
  floorsSeen: 'Verdiepingen {floors}, elk {chance}; kans op minstens één keer per spel: {game}.',
  contents: 'Inhoud',
  kindColumn: 'Soort',
  inRoom: 'In de kamer',
  kind: {
    weapons: 'Wapens',
    armor: 'Harnassen',
    potions: 'Toverdranken',
    scrolls: 'Rollen',
    wands: 'Toverstaven',
    rings: 'Ringen',
    food: 'Voedsel',
  },
  piles: 'Stapels voorwerpen: {count}.',
  creatures: 'Binnen:',
  count: 'Aantal: {count}.',
  containers: 'Bergplaatsen:',
  heap: {
    CHEST: 'Kist',
    MIMIC: 'Mimic',
    TOMB: 'Graftombe',
    SKELETON: 'Skeletresten',
    LOCKED_CHEST: 'Afgesloten kist',
    CRYSTAL_CHEST: 'Kristallen kisten',
  },
  water: {
    health:
      'Drinken: je gezondheid wordt vol, de effecten vergiftigd, kreupel, verzwakt en bloedend eindigen, vloeken op gedragen voorwerpen worden verwijderd en je honger is weg. Het {vial} dat je erin gooit, wordt gevuld.',
    awareness:
      'Drinken: het wapen, het harnas en de ringen die je draagt worden geïdentificeerd, je ontdekt welke voorwerpen die je bij je hebt vervloekt zijn, de geheimen van de verdieping worden onthuld en je voelt {turns} beurten lang voorwerpen aan. Een voorwerp dat je erin gooit, wordt geïdentificeerd.',
    transmutation:
      'Drinken: je held is {turns} beurten lang vermomd. Een voorwerp dat je erin gooit, verandert in een ander van dezelfde soort: wapen, rol, toverdrank, ring, toverstaf of zaad. Verbeteringen blijven behouden (een toverstaf houdt geen negatief niveau).',
  },
  swapColumn: 'Erin',
  resultColumn: 'Terug',
  swapNote:
    '{sword} en werpwapens veranderen niet. {upgrade} en {enchant} veranderen in elkaar; {strength} verandert in {might}.',
  altarNeed: 'Te offeren ervaring',
  altarWorth:
    'Elk geofferd monster telt voor {times} keer zijn ervaring. Als je niveau zo hoog is dat het je geen ervaring meer geeft, telt het niet mee. Het merkteken duurt {turns} beurten en wordt vernieuwd zolang je in het vuur blijft. Zolang er iets in het vuur staat, komen de andere monsters erop af. De held telt ook mee als offer.',
  altarReward: 'Beloning: {item}.',
  altarMark:
    'Je krijgt het merkteken door in het vuur te staan. Een gemerkte held geeft het door aan wat hij raakt met een aanval van dichtbij (ook met blote handen) of met een werpwapen, maar niet door met een toverstaf te schieten. Zie {mark}.',
  altarAfter:
    'Na de beloning gaat het vuur uit en merkt het niets nieuws meer. Bestaande merktekens blijven werken: elk gemerkt monster dat sterft en je nog ervaring geeft, levert nog een {item} op. Als je na de beloning een opgeslagen spel laadt of de verdieping verlaat, komt een latere rol hier niet meer terecht, en meestal kun je er dan niet bij.',
  respawnTitle: 'Nieuwe monsters en de nacht',
  respawn:
    'Elke {day} beurten controleert de kerker de verdieping: zijn er minder monsters dan de limiet, dan verschijnt er nog een in een gewone kamer, buiten je zicht, en dat gaat rondzwerven. De limiet wordt bij elke controle opnieuw gekozen uit hetzelfde bereik als het aantal monsters van de verdieping. Monsters in speciale kamers en personages tellen mee voor de limiet.',
  respawnNone: 'Op verdiepingen {floors} verschijnen geen nieuwe monsters.',
  night:
    'Of het nacht is, wordt bepaald telkens als je een verdieping betreedt, ook als je een opgeslagen spel voortzet: het is nacht als de klok van je toestel vóór {hour} uur ’s ochtends staat, en dat blijft zo zolang je op die verdieping bent. ’s Nachts komt de controle elke {night} beurten, krijg je een waarschuwing als je een verdieping zonder eindbaas betreedt, tellen gedode monsters ook mee voor een van de insignes en zie je het oppervlak waarnaar je terugkeert bij nacht.',
  respawnAmulet:
    'Zodra je het {amulet} hebt, geldt het interval van de nacht op elk uur van de dag en gaan nieuwe monsters naar de plek waar je bent.',
  torch: 'Een brandende fakkel vergroot je zichtafstand tot minstens {cells} vakjes.',
  usualView:
    'Zonder de uitdaging “{challenge}” is de zichtafstand op de meeste verdiepingen {cells} vakjes; bij verdiepingen waar die korter is, staat dat vermeld.',
  questSure: '{npc} verschijnt op een van de verdiepingen {floors}, één keer per spel.',
  questMostly:
    '{npc} verschijnt op hoogstens een van de verdiepingen {floors}; dat gebeurt in {chance} van de spellen.',
  noSpawn:
    'Deze verdieping krijgt niet het voedsel en de andere voorwerpen die een gewone verdieping krijgt. Wat hier had moeten liggen, gaat verloren.',
  floorsMostly: 'Veel vaker op verdiepingen {floors}: {chance}.',
  goods: 'Koopwaar en prijzen staan bij elke verdieping met een winkel: {floors}.',
  dewVial: '{item}: precies één per spel, op een van de verdiepingen {floors}.',
  bossExit: 'De uitgang is afgesloten; de eindbaas laat de {key} vallen die hem opent.',
  priceHead: 'Prijs (vóór / na identificatie)',
  mustHave:
    'Voorraadkamers, kuilen, vallenkamers en poelen kunnen dingen bevatten die de verdieping moet plaatsen (sleutels, voedsel, toverdranken van kracht, rollen van verbetering enzovoort); bibliotheken alleen de rollen daarvan, laboratoria alleen de toverdranken.',
  shopPeople: 'Binnen: {keeper}; op verdieping {depth} {imp}.',
  gardenShadows:
    'Zolang er geen vijand in zicht is, geeft in het licht staan het effect {shadows}.',
  rulesTitle: 'Regels die voor allemaal gelden',
  floorsColumn: 'Verdiepingen',
  regionColumn: 'Regio',
  totalsNote:
    'Gemiddeld aantal rollen van betovering dat per regio wordt gegenereerd, uit de steekproef van spellen.',
  startNote:
    'Het aantal monsters is hoeveel er zijn als je aankomt, speciale kamers niet meegerekend. Gedode monsters worden langzaam vervangen.',
  variantNames: 'Zeldzame varianten: {names}',
  trapFloors: 'Verdiepingen: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Een afgesloten deur open je met de {key} die op dezelfde verdieping te vinden is.',
    door: 'Kans op een verborgen deur: geen op verdieping {first}, {early} oplopend tot {last} op verdiepingen {rising}, {later} vanaf verdieping {fixed}. De winkel op verdieping {depth} heeft er nooit een.',
    barricade:
      'Barricades en boekenkasten kun je wegbranden: op dezelfde verdieping wordt een {item} geplaatst.',
  },
  usualFloors:
    'Een kamer kan op verdiepingen {floors} voorkomen, tenzij er bij die kamer iets anders staat.',
  floorsUsual: 'Kans per verdieping {chance}; kans op minstens één keer per spel: {game}.',
  quantity: 'Aantal',
  from: {
    fireTrap: 'Vuurval',
    paralyticTrap: 'Val met verlammend gas',
    fire: 'Vuur',
    paralyticGas: 'Verlammend gas',
    confusionGas: 'Verwarringsgas',
    freezing: 'Bevriezing',
    web: 'Spinnenweb',
    regrowth: 'Hergroeiende planten',
    foliage: 'Het licht van een tuin',
    sacrificialFire: 'Offervuur',
    poisonTrap: 'Val met gifpijlen',
    grippingTrap: 'Klemval',
    chasm: 'In een afgrond vallen',
    highGrass: 'Hoog gras vertrappen',
    wardenOnly: 'Alleen wachters',
    transmutationWell: 'Put van Transmutatie',
  },
} satisfies WikiTranslation<typeof en>;
