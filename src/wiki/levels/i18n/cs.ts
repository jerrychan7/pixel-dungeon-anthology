import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Údaje o místnostech a celých hrách pocházejí z vygenerovaných her (počet: {runs}); šance na podlaží znamená aspoň jeden kus. Počítají se předměty v místnostech, na zemi a v obchodech, ne kořist z nepřátel, nálezy ve vysoké trávě ani zbraň, kterou drží oživlá socha.',
  region: {
    '5': 'Stoky',
    '10': 'Věznice',
    '15': 'Jeskyně',
    '20': 'Trpasličí metropole',
    '26': 'Síně démonů',
  },
  bossFloor: 'Podlaží s bossem: {boss}',
  shopFloor: 'Na tomto podlaží je obchod.',
  lastFloor: 'Poslední podlaží. Žádní nepřátelé.',
  monsters: 'Nepřátelé',
  startCount: 'Počet nepřátel',
  variant: 'Nahrazující nepřítel se s šancí {chance} změní ve svou vzácnou variantu.',
  always: 'Na tomto podlaží vždy:',
  maybe: 'Přiděleno podle pravidel generování. Náhodná kořist a obchody se nepočítají.',
  food: 'Každé běžné podlaží dostane porci jídla nebo piroh (ve výzvě „Na dietě“ místo toho zlato); podlaží s bossem ne.',
  people: 'Postavy:',
  feeling: {
    CHASM: 'Podlaží s propastmi',
    WATER: 'Zatopené podlaží',
    GRASS: 'Zarostlé podlaží',
  },
  feelings:
    'Kromě prvního podlaží a podlaží s bossem má podlaží šanci {chance} na každé zvláštní uspořádání (s propastmi nikdy těsně před bossem; na {depth}. podlaží má účinek jen to s propastmi):',
  view: 'Dohled',
  viewCells: { one: '{n} políčko', few: '{n} políčka', other: '{n} políček' },
  sale: 'V prodeji',
  item: 'Předmět',
  saleRandom:
    'Navíc náhodné lektvary ×{potions} a náhodné svitky ×{scrolls}. Neidentifikované: lektvar {potion}, svitek {scroll}. Po identifikaci cena závisí na druhu: lektvary {potionKnown}, svitky {scrollKnown}.',
  traps: 'Pasti a terén',
  trapsIntro:
    'Většina pastí je zpočátku skrytá. Past se spustí jen jednou. Létající tvorové pasti nespouštějí a nepřátelé nespouštějí skryté pasti. Předmět hozený na past ji spustí.',
  trap: {
    ToxicTrap:
      'Vypustí toxický plyn, který se šíří a každý tah zraňuje všechny, kdo v něm jsou a nejsou imunní. Poškození roste s maximálním zdravím a podlažím. Zavřené dveře plyn zadrží.',
    FireTrap: 'Založí oheň. Kdo v něm je, hoří po dobu nejvýš {turns} tahů.',
    ParalyticTrap:
      'Vypustí paralyzující plyn. Kdo v něm je a není imunní, je paralyzovaný; každý tah v plynu obnoví dobu na {turns} tahů.',
    PoisonTrap: 'Otráví toho, kdo na ni šlápne.',
    AlarmTrap: 'Probudí nepřátele na podlaží a přiláká je k pasti. Oživlé sochy zůstanou stát.',
    LightningTrap:
      'Vezme {share} tvého aktuálního zdraví. Každá tvá hůlka, která není plná, získá jedno nabití.',
    GrippingTrap: 'Způsobí krvácení a zmrzačení po dobu {turns} tahů. Zbroj krvácení snižuje.',
    SummoningTrap: 'Vyvolá kolem pasti nepřátele: {counts}. Na podlažích s bossem nedělá nic.',
  },
  gasNote:
    'Podle podlaží: poškození toxickým plynem za tah (pro válečníka s úrovní rovnou číslu podlaží), počet tahů otravy a krvácení bez zbroje.',
  chasm:
    'Hrdina, který spadne, dopadne na další podlaží, ztratí {share} maximálního zdraví a je zmrzačený. Spadlí nepřátelé prostě zmizí.',
  highGrass:
    'Změní se v trávu, když po ní někdo přejde nebo na ni něco dopadne. Šance na semínko: {seed}; na kapičku rosy: {dew}. Předmět {ring} obě zvyšuje; záporný je úplně ruší, stejně jako výzva „Neúrodná půda“. Strážkyně tu navíc získá efekt Zdřevnatění.',
  roomsNote:
    'Toto jsou speciální místnosti. Na jednom podlaží jich může být několik; každý druh se na podlaží objeví nejvýš jednou.',
  room: {
    SHOP: 'Kupec prodává zboží rozložené na zemi a vykupuje tvé předměty.',
    BLACKSMITH: 'Kovárna obklopená ohnivými pastmi, kde leží zbraně nebo zbroj.',
    TREASURY:
      'Zlato kolem sochy. V {chest} pokladnic je v truhlách a jedna z nich je pak vždy mimik.',
    ARMORY: 'Zbraně, zbroj nebo bomby.',
    LIBRARY: 'Knihovny, sochy a svitky.',
    LABORATORY: 'Alchymický kotlík a lektvary.',
    VAULT:
      'Hůlka nebo prsten. Na podstavci, v zamčené truhle, nebo na výběr jedna ze dvou krystalových truhel: {each} každá možnost.',
    TRAPS:
      'Mezi tebou a výhrou je některá z těchto překážek: toxická past ({toxic}), past s paralyzujícím plynem ({paralytic}) nebo propast ({chasm}); na podlaží před bossem propast nahrazují vyvolávací pasti. Výhra je s šancí {chest} v truhle.',
    STORAGE: 'Různé zásoby.',
    MAGIC_WELL: 'Studna s jednou ze tří kouzelných vod. Zapůsobí jen jednou.',
    GARDEN:
      'Vysoká tráva. {jar} zahrad obsahuje předmět {honeypot}, ostatní jsou osázené rostlinou {sungrass}.',
    CRYPT: 'Hrobka se zbrojí. Otevřením vypustíš nepřítele {wraith}, jednoho nebo několik.',
    STATUE: 'Řada soch a oživlá socha, která střeží svou zbraň. Zbraň získáš, když sochu zabiješ.',
    POOL: 'Zatopená místnost s piraněmi a výhrou na podstavci na vzdálené straně, s šancí {chest} v truhle.',
    RAT_KING: 'Poklad Krysího krále v truhlách. Jedna z nich je mimik.',
    WEAK_FLOOR:
      'Zhruba z poloviny propast. Skokem nebo pádem odsud se většinou dostaneš do místnosti s jámou na dalším podlaží.',
    PIT: 'Sem dopadneš po pádu chatrnou podlahou. Kosterní pozůstatky tu skrývají klíč a nějakou kořist; pokud je mezi ní něco prokletého, vyjde z nich přízrak.',
    ALTAR:
      'Obětní oheň na plošině obklopené propastí (na podlaží před bossem vysokou trávou). Tvor, který vstoupí do ohně, dostane označení; smrt s označením je oběť. Za dost obětí je odměna.',
  },
  door: {
    LOCKED: 'Zamčené dveře.',
    BARRICADE: 'Vchod zahrazuje barikáda nebo knihovna.',
    HIDDEN: 'Skryté dveře; najdeš je hledáním.',
    PLAIN: 'Obyčejné dveře, mohou být skryté.',
    OPEN: 'Obyčejné dveře, nikdy nejsou skryté.',
    ALTAR: 'Dveře jsou tu jen tehdy, když sousedí s běžnou místností ({chance}); mohou být skryté.',
    PIT: 'Zamčeno zvenku. Předmět {key} skrývají kosterní pozůstatky uvnitř, aby se ten, kdo spadl dovnitř, mohl dostat ven.',
  },
  provided: 'Na tomto podlaží je také předmět {item}.',
  vaultKey: 'K truhlám potřebuješ ještě předmět {key}, který najdeš na tomto podlaží.',
  floorsSeen: 'Podlaží {floors}, na každém {chance}; aspoň jednou za hru {game}.',
  contents: 'Obsah',
  kindColumn: 'Druh',
  inRoom: 'V místnosti',
  kind: {
    weapons: 'Zbraně',
    armor: 'Zbroj',
    potions: 'Lektvary',
    scrolls: 'Svitky',
    wands: 'Hůlky',
    rings: 'Prsteny',
    food: 'Jídlo',
  },
  piles: 'Hromádky předmětů: {count}.',
  creatures: 'Uvnitř:',
  count: 'Počet: {count}.',
  containers: 'Schránky:',
  heap: {
    CHEST: 'Truhla',
    MIMIC: 'Mimik',
    TOMB: 'Hrobka',
    SKELETON: 'Kosterní pozůstatky',
    LOCKED_CHEST: 'Zamčená truhla',
    CRYSTAL_CHEST: 'Krystalové truhly',
  },
  water: {
    health:
      'Napití: doplní zdraví, ukončí otravu, zmrzačení, oslabení a krvácení, odstraní prokletí z nasazených věcí a zažene hlad. Vhozený předmět {vial} se naplní.',
    awareness:
      'Napití: identifikuje nasazenou zbraň, zbroj a prsteny, zjistíš, které nesené věci jsou prokleté, odhalí se tajemství na podlaží a po dobu {turns} tahů vnímáš předměty. Vhozený předmět se identifikuje.',
    transmutation:
      'Napití: tvůj hrdina je po dobu {turns} tahů v přestrojení. Vhozený předmět se změní na jiný téhož druhu: zbraň, svitek, lektvar, prsten, hůlka nebo semínko. Vylepšení zůstávají (hůlce nezůstane žádný postih).',
  },
  swapColumn: 'Vhodíš',
  resultColumn: 'Dostaneš',
  swapNote:
    '{sword} a vrhací zbraně se nemění. {upgrade} a {enchant} se mění jeden v druhý; {strength} se mění na {might}.',
  altarNeed: 'Zkušenosti k obětování',
  altarWorth:
    'Každý obětovaný nepřítel se počítá jako {times}násobek svých zkušeností. Jakmile je tvá úroveň moc vysoká na to, aby ti dal zkušenosti, nepočítá se nic. Označení trvá {turns} tahů a obnovuje se, dokud zůstáváš v ohni, a dokud v ohni něco stojí, scházejí se k němu ostatní nepřátelé. Počítá se i smrt tvého hrdiny s označením.',
  altarReward: 'Odměna: {item}.',
  altarMark:
    'Označení dostaneš stáním v ohni a označený hrdina ho předá tomu, koho zasáhne útokem zblízka (i holýma rukama) nebo vrhací zbraní, ale ne použitím hůlky. Viz {mark}.',
  altarAfter:
    'Po odměně oheň zhasne a nic nového už neoznačí. Běžící označení fungují dál: za každého označeného nepřítele, který zemře a ještě ti dá zkušenosti, přibude další předmět {item}. Pokud po odměně nahraješ uloženou hru nebo opustíš podlaží, pozdější svitek už sem nedopadne a obvykle se k němu nedá dostat.',
  respawnTitle: 'Noví nepřátelé a noc',
  respawn:
    'V intervalu {day} tahů kobka zkontroluje podlaží: pokud je na něm méně nepřátel, než je limit, objeví se další v běžné místnosti, mimo tvůj dohled, a toulá se. Limit se při každé kontrole vybírá znovu ze stejného rozsahu jako počet nepřátel na podlaží. Počítají se do něj i nepřátelé ve speciálních místnostech a ostatní tvorové – postavy.',
  respawnNone: 'Na podlažích {floors} se noví nepřátelé neobjevují.',
  night:
    'Jestli je noc, se rozhodne pokaždé, když vstoupíš na podlaží, i při pokračování v uložené hře: noc je, když hodiny tvého zařízení ukazují čas před {hour}. hodinou ráno, a trvá, dokud jsi na tomto podlaží. V noci přichází kontrola v intervalu {night} tahů, při vstupu na podlaží bez bosse dostaneš upozornění, zabití se navíc počítají do jednoho z odznaků a povrch, na který se vrátíš, je zobrazený v noci.',
  respawnAmulet:
    'Jakmile máš předmět {amulet}, platí noční interval v kteroukoli hodinu a noví nepřátelé míří tam, kde jsi.',
  torch: 'Zapálená pochodeň zvýší dohled aspoň na {cells} políček.',
  usualView:
    'Bez výzvy „{challenge}“ je dohled na většině podlaží {cells} políček; podlaží, kde je kratší, to uvádějí.',
  questSure: 'Postava {npc} se objeví na jednom z podlaží {floors}, jednou za hru.',
  questMostly:
    'Postava {npc} se objeví nejvýš na jednom z podlaží {floors}; vyskytne se v {chance} her.',
  noSpawn:
    'Toto podlaží neumísťuje jídlo ani další předměty, které dostává běžné podlaží. Ty, které sem měly připadnout, propadnou.',
  floorsMostly: 'Mnohem častěji na podlažích {floors}: {chance}.',
  goods: 'Zboží a ceny jsou uvedeny u každého podlaží s obchodem: {floors}.',
  dewVial: '{item}: právě jeden kus za hru, na jednom z podlaží {floors}.',
  bossExit: 'Východ je zamčený; boss po sobě nechá předmět {key}, který ho otevře.',
  priceHead: 'Cena (neidentifikované / identifikované)',
  mustHave:
    'Sklady, místnosti s jámou, místnosti s pastmi a jezírka mohou obsahovat věci, které podlaží musí umístit (klíče, jídlo, lektvary síly, svitky vylepšení a podobně); knihovny jen jeho svitky, laboratoře jen jeho lektvary.',
  shopPeople: 'Uvnitř: {keeper}; na {depth}. podlaží {imp}.',
  gardenShadows: 'Dokud není na dohled žádný nepřítel, dá stání ve světle efekt {shadows}.',
  rulesTitle: 'Pravidla platná pro všechny',
  floorsColumn: 'Podlaží',
  regionColumn: 'Oblast',
  totalsNote: 'Průměrný počet svitků očarování vygenerovaných v každé oblasti, podle vzorku her.',
  startNote:
    'Počet nepřátel říká, kolik jich tam je při tvém příchodu, bez speciálních místností. Zabití se pomalu nahrazují.',
  variantNames: 'Vzácné varianty: {names}',
  trapFloors: 'Podlaží: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Zamčené dveře otevře předmět {key}, který najdeš na stejném podlaží.',
    door: 'Šance na skryté dveře: na {first}. podlaží žádná, na podlažích {rising} stoupá z {early} na {last}, od {fixed}. podlaží {later}. Obchod na {depth}. podlaží je nemá nikdy.',
    barricade: 'Barikády a knihovny se dají spálit: na stejném podlaží je umístěn předmět {item}.',
  },
  usualFloors: 'Pokud u místnosti není uvedeno jinak, může se objevit na podlažích {floors}.',
  floorsUsual: 'Šance na podlaží {chance}; aspoň jednou za hru {game}.',
  quantity: 'Počet',
  from: {
    fireTrap: 'Ohnivá past',
    paralyticTrap: 'Past s paralyzujícím plynem',
    fire: 'Oheň',
    paralyticGas: 'Paralyzující plyn',
    confusionGas: 'Matoucí plyn',
    freezing: 'Mráz',
    web: 'Pavučina',
    regrowth: 'Dorůstající rostlinstvo',
    foliage: 'Světlo zahrady',
    sacrificialFire: 'Obětní oheň',
    poisonTrap: 'Jedovatá šipková past',
    grippingTrap: 'Chňapající past',
    chasm: 'Pád do propasti',
    highGrass: 'Pošlapání vysoké trávy',
    wardenOnly: 'Jen strážkyně',
    transmutationWell: 'Studna proměny',
  },
} as const satisfies WikiTranslation<typeof en>;
