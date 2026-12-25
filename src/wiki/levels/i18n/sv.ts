import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Siffrorna för rum och hela omgångar kommer från {runs} genererade omgångar. En chans på en våning betyder minst en. De räknar föremål i rum, på marken och i butiker, men inte byte från monster, fynd i högt gräs eller vapnet som en animerad staty håller.',
  region: {
    '5': 'Kloakerna',
    '10': 'Fängelset',
    '15': 'Grottorna',
    '20': 'Dvärgarnas metropol',
    '26': 'Demonhallarna',
  },
  bossFloor: 'Bossvåning: {boss}',
  shopFloor: 'Det finns en butik på den här våningen.',
  lastFloor: 'Sista våningen. Inga monster.',
  monsters: 'Monster',
  startCount: 'Antal monster',
  variant: 'Ett ersättande monster har {chance} chans att bli sin sällsynta variant.',
  always: 'Finns alltid på den här våningen:',
  maybe: 'Fördelas enligt genereringsreglerna. Slumpmässigt byte och butiker räknas inte.',
  food: 'På varje vanlig våning skapas en matranson eller en paj (i stället guld med utmaningen ”Fastar”), men inte på bossvåningar.',
  people: 'Karaktärer:',
  feeling: {
    CHASM: 'Klyftvåning',
    WATER: 'Översvämmad våning',
    GRASS: 'Igenvuxen våning',
  },
  feelings:
    'Utom på första våningen och bossvåningarna har en våning {chance} chans att få var och en av de särskilda utformningarna (aldrig klyftvåningen precis före en boss; på våning {depth} har bara klyftvåningen någon verkan):',
  view: 'Synvidd',
  viewCells: { one: '{n} ruta', other: '{n} rutor' },
  sale: 'Till salu',
  item: 'Föremål',
  saleRandom:
    'Dessutom slumpmässiga drycker × {potions} och slumpmässiga skriftrullar × {scrolls}. Oidentifierade: dryck {potion}, skriftrulle {scroll}. Efter identifiering beror priset på sorten: drycker {potionKnown}, skriftrullar {scrollKnown}.',
  traps: 'Fällor och terräng',
  trapsIntro:
    'De flesta fällor är dolda från början. En fälla fungerar en gång. Svävande varelser utlöser inte fällor, och monster utlöser inte dolda fällor. Ett föremål som kastas på en fälla utlöser den.',
  trap: {
    ToxicTrap:
      'Släpper ut giftig gas som sprider sig och varje tur skadar alla i den som inte är immuna. Skadan ökar med maxhälsan och våningen. En stängd dörr hejdar gasen.',
    FireTrap: 'Startar en eld. Den som står i elden brinner i upp till {turns} turer.',
    ParalyticTrap:
      'Släpper ut förlamande gas. Alla i den som inte är immuna blir förlamade. Varje tur i gasen förnyar förlamningen till {turns} turer.',
    PoisonTrap: 'Förgiftar den som trampar på den.',
    AlarmTrap: 'Väcker våningens monster och lockar dem till fällan. Animerade statyer står kvar.',
    LightningTrap:
      'Tar {share} av din nuvarande hälsa. Var och en av dina trollstavar som inte är fulladdad får en laddning.',
    GrippingTrap: 'Orsakar blödning och lemlästar i {turns} turer. Rustning minskar blödningen.',
    SummoningTrap:
      'Tillkallar monster runt fällan. Antal: {counts}. Gör ingenting på bossvåningar.',
  },
  gasNote:
    'Våning för våning: skada per tur från giftig gas (för en krigare vars nivå är samma som våningens nummer), antal turer med förgiftning och blödning utan rustning.',
  chasm:
    'En hjälte som faller landar på nästa våning, förlorar {share} av maxhälsan och blir lemlästad. Monster som faller försvinner bara.',
  highGrass:
    'Blir till gräs när någon går på det eller ett föremål landar på det. Chans för ett frö: {seed}, för en daggdroppe: {dew}. {ring} höjer båda. Har ringen negativ nivå kommer ingetdera fram, och inte heller med utmaningen ”Ödemark”. Väktaren får dessutom barkhud här.',
  roomsNote:
    'Det här är specialrummen. En våning kan ha flera, men varje sort högst en gång per våning.',
  room: {
    SHOP: 'Köpmannen säljer varor som ligger utlagda på golvet och köper dina föremål.',
    BLACKSMITH: 'Smedjan, omgiven av eldfällor, med vapen eller rustningar som ligger framme.',
    TREASURY:
      'Guld runt en staty. I {chest} av skattkamrarna ligger det i kistor, och då är en av dem alltid en mimare.',
    ARMORY: 'Vapen, rustningar eller bomber.',
    LIBRARY: 'Bokhyllor, statyer och skriftrullar.',
    LABORATORY: 'En alkemikruka och drycker.',
    VAULT:
      'En trollstav eller en ring. På en piedestal, i en låst kista eller som val mellan två kristallkistor: {each} för vardera.',
    TRAPS:
      'Mellan dig och belöningen finns fällor för giftig gas ({toxic}), förlamningsgasfällor ({paralytic}) eller en klyfta ({chasm}). På våningen före en boss ersätts klyftan av tillkallande fällor. Chansen att belöningen ligger i en kista är {chest}.',
    STORAGE: 'Blandade förnödenheter.',
    MAGIC_WELL: 'En brunn med ett av tre magiska vatten. Den fungerar en gång.',
    GARDEN:
      'Högt gräs. I {jar} av trädgårdarna finns {honeypot}, i de andra har det såtts {sungrass}.',
    CRYPT:
      'En grav med en rustning. Öppnar du den kommer det ut monster: {wraith}, ett eller flera.',
    STATUE:
      'En rad statyer och en animerad staty som vaktar sitt vapen. Döda den för att få vapnet.',
    POOL: 'Ett vattenfyllt rum med pirajor och en belöning på en piedestal längst bort. Chansen att den ligger i en kista är {chest}.',
    RAT_KING: 'Råttkungens skattgömma med kistor. En av dem är en mimare.',
    WEAK_FLOOR:
      'Ungefär hälften är klyfta. Om du hoppar eller faller här hamnar du oftast i ett groprum på nästa våning.',
    PIT: 'Här landar du när du har fallit genom ett svagt golv. Bland skelettdelarna finns nyckeln och lite byte. Om något av det är förbannat kommer det fram en vålnad.',
    ALTAR:
      'En offereld på en plattform omgiven av en klyfta (högt gräs på våningen före en boss). En varelse som kliver in i elden blir märkt. Att dö medan märkningen varar är ett offer. Tillräckligt många offer ger en belöning.',
  },
  door: {
    LOCKED: 'Låst dörr.',
    BARRICADE: 'Dörröppningen är blockerad av en barrikad eller en bokhylla.',
    HIDDEN: 'Lönndörr. Sök för att hitta den.',
    PLAIN: 'Vanlig dörr, kanske dold.',
    OPEN: 'Vanlig dörr, aldrig dold.',
    ALTAR: 'En dörr finns bara när ett vanligt rum ligger intill ({chance}). Den kan vara dold.',
    PIT: 'Låst utifrån. Nyckeln ({key}) ligger bland skelettdelarna där inne, så att den som har fallit ner kan ta sig ut.',
  },
  provided: 'På den här våningen finns dessutom {item}.',
  vaultKey: 'Till kistorna behöver du också {key}, som finns på samma våning.',
  floorsSeen: 'Våning {floors}: {chance} på var och en. Minst en gång i en omgång: {game}.',
  contents: 'Innehåll',
  kindColumn: 'Sort',
  inRoom: 'Chans i rummet',
  kind: {
    weapons: 'Vapen',
    armor: 'Rustningar',
    potions: 'Drycker',
    scrolls: 'Skriftrullar',
    wands: 'Trollstavar',
    rings: 'Ringar',
    food: 'Mat',
  },
  piles: 'Antal högar med föremål: {count}.',
  creatures: 'Där inne:',
  count: 'Antal: {count}.',
  containers: 'Behållare:',
  heap: {
    CHEST: 'Kista',
    MIMIC: 'Mimare',
    TOMB: 'Grav',
    SKELETON: 'Skelettdelar',
    LOCKED_CHEST: 'Låst kista',
    CRYSTAL_CHEST: 'Kristallkistor',
  },
  water: {
    health:
      'Om du dricker: du får full hälsa, förgiftning, lemlästning, försvagning och blödning upphör, förbannelser på föremål du bär tas bort och hungern försvinner. Kastar du i {vial} fylls den.',
    awareness:
      'Om du dricker: vapnet, rustningen och ringarna du bär identifieras, du får veta vilka föremål du har med dig som är förbannade, hemligheter på våningen avslöjas och du känner av föremål i {turns} turer. Ett föremål som kastas i identifieras.',
    transmutation:
      'Om du dricker: din hjälte blir förklädd i {turns} turer. Ett föremål som kastas i byts mot ett annat av samma slag: vapen, skriftrulle, dryck, ring, trollstav eller frö. Uppgraderingarna behålls (en trollstav behåller ingen negativ nivå).',
  },
  swapColumn: 'Kasta i',
  resultColumn: 'Du får',
  swapNote:
    '{sword} och kastvapen ändras inte. {upgrade} och {enchant} blir till varandra, och {strength} blir till {might}.',
  altarNeed: 'Erfarenhet att offra',
  altarWorth:
    'Varje offrat monster räknas som sin erfarenhet × {times}. Har du så hög nivå att monstret inte längre ger dig erfarenhet räknas det inte alls. Märkningen varar i {turns} turer och förnyas så länge varelsen står kvar i elden, och medan något står i elden kommer de andra monstren dit. Även hjälten räknas som offer.',
  altarReward: 'Belöning: {item}.',
  altarMark:
    'Du blir märkt genom att stå i elden. En märkt hjälte för märkningen vidare till den som hjälten träffar med en närstridsattack (även med bara händerna) eller ett kastvapen, men inte genom att avfyra en trollstav. Se {mark}.',
  altarAfter:
    'Efter belöningen slocknar elden och märker inget nytt. Märkningar som redan har börjat fungerar fortfarande: varje märkt monster som dör och fortfarande ger dig erfarenhet ger en belöning till: {item}. Om du läser in ett sparat spel eller lämnar våningen efter belöningen hamnar en senare skriftrulle inte längre här, och oftast går den inte att komma åt.',
  respawnTitle: 'Nya monster och natten',
  respawn:
    'Med {day} turers mellanrum kontrollerar fängelsehålan våningen: finns det färre monster än gränsen dyker ett till upp i ett vanligt rum, utom synhåll för dig, och vandrar omkring. Gränsen slumpas på nytt vid varje kontroll, inom samma intervall som våningens antal monster. Monster i specialrum och karaktärer räknas in.',
  respawnNone: 'Inga nya monster dyker upp på våning {floors}.',
  night:
    'Om det är natt avgörs varje gång du går in på en våning, även när du fortsätter ett sparat spel: det är natt om klockan på din enhet är före {hour} på morgonen, och det gäller så länge du är kvar på våningen. På natten görs kontrollen med {night} turers mellanrum, du varnas när du går in på en våning utan boss, fiender du dödar räknas också mot ett av emblemen och ytan du återvänder till visas nattetid.',
  respawnAmulet:
    'När du väl har {amulet} gäller nattens mellanrum dygnet runt, och nya monster går mot platsen där du är.',
  torch: 'En tänd fackla höjer din synvidd till minst {cells} rutor.',
  usualView:
    'Utan utmaningen ”{challenge}” är synvidden {cells} rutor på de flesta våningar. Där den är kortare står det vid våningen.',
  questSure: '{npc} dyker upp på en av våningarna {floors}, en gång per omgång.',
  questMostly:
    '{npc} dyker upp på högst en av våningarna {floors}. Chansen att det händer under en omgång är {chance}.',
  noSpawn:
    'Den här våningen får inte maten och de andra föremålen som en vanlig våning får. Det som skulle ha hamnat här går förlorat.',
  floorsMostly: 'Betydligt vanligare på våning {floors}: {chance}.',
  goods: 'Varor och priser står under varje våning med butik: {floors}.',
  dewVial: '{item}: exakt en per omgång, på en av våningarna {floors}.',
  bossExit: 'Utgången är låst. Bossen släpper nyckeln som öppnar den: {key}.',
  priceHead: 'Pris (oidentifierad / identifierad)',
  mustHave:
    'Förråd, groprum, rum med fällor och bassänger kan innehålla saker som måste placeras på våningen (nycklar, mat, styrkans dryck, skriftrulle av uppgradering och så vidare). Bibliotek får bara skriftrullarna, laboratorier bara dryckerna.',
  shopPeople: 'Där inne: {keeper}. På våning {depth}: {imp}.',
  gardenShadows: 'När ingen fiende är i synfältet får du effekten {shadows} om du står i ljuset.',
  rulesTitle: 'Regler för alla',
  floorsColumn: 'Våningar',
  regionColumn: 'Region',
  totalsNote:
    'Genomsnittligt antal förtrollningens skriftrullar som skapas i varje region, enligt ett urval av genererade omgångar.',
  startNote:
    'Antalet monster är hur många som finns när du kommer dit, specialrum oräknade. Dödade monster ersätts långsamt.',
  variantNames: 'Sällsynta varianter: {names}',
  trapFloors: 'Våningar: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'En låst dörr öppnas med en nyckel som finns på samma våning: {key}.',
    door: 'Chans för lönndörr: ingen på våning {first}, {early} stigande till {last} på våning {rising}, {later} från och med våning {fixed}. Butiken på våning {depth} har aldrig någon.',
    barricade: 'Barrikader och bokhyllor kan brännas ner: {item} placeras på samma våning.',
  },
  usualFloors: 'Om inget annat sägs för ett rum kan det finnas på våning {floors}.',
  floorsUsual: 'Chans per våning: {chance}. Minst en gång i en omgång: {game}.',
  quantity: 'Antal',
  from: {
    fireTrap: 'Eldfälla',
    paralyticTrap: 'Förlamningsgasfälla',
    fire: 'Eld',
    paralyticGas: 'Förlamande gas',
    confusionGas: 'Förvirringsgas',
    freezing: 'Nedfrysning',
    web: 'Spindelnät',
    regrowth: 'Återväxande växtlighet',
    foliage: 'Ljuset i en trädgård',
    sacrificialFire: 'Offereld',
    poisonTrap: 'Giftpilfälla',
    grippingTrap: 'Greppfälla',
    chasm: 'Fall ner i en klyfta',
    highGrass: 'Nedtrampning av högt gräs',
    wardenOnly: 'Endast väktare',
    transmutationWell: 'Förvandlingens brunn',
  },
} satisfies WikiTranslation<typeof en>;
