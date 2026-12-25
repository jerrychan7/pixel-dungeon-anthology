import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Hlad se vyhodnocuje na začátku hry a pak v intervalu {interval} tahů ({rogue}: {rogueInterval}), pokaždé vzroste o {step}. Hlad máš od hodnoty {hungry}, hladovíš od {starving}. Dokud hladovíš, při každém vyhodnocení s šancí {chance} přijdeš o {damage} zdraví.',
  eating: 'Jakékoli jídlo se jí po dobu {eat} tahů.',
  seeds: {
    title: 'Semínka a jejich rostliny',
    use: 'Aby vyrostla rostlina, semínko hoď, nebo ho zasaď pod sebe, což trvá {turns} tah. Nová rostlina se hned nespustí, ani když na políčku stojí tvor nebo ty: teprve potom na ni musí někdo vstoupit nebo něco dopadnout. Zapůsobí jen jednou, když se jí dotkne tvor jdoucí po zemi nebo předmět, a pak uvadne. Levitující a létající tvorové ji přelétnou.',
    alchemy:
      'Vhoď do nádoby {pot} aspoň tři semínka a získáš lektvar. Šance na náhodný lektvar je jedna dělená počtem semínek (se třemi {random}); jinak se druh vybere podle toho, v jakém poměru jsou semínka jednotlivých druhů.',
    grass:
      'Pošlapáním porostu {grass} bez předmětu {ring} padne s šancí {chance} náhodné semínko. Vylepšený prsten tuto šanci zvyšuje; se zhoršeným (s úrovní pod nulou) nepadají semínka ani rosa. Ve výzvě „{noHerbalism}“ nepadá nic.',
    warden:
      '{warden} při šlápnutí na rostlinu získá efekt {barkskin} o síle třetiny maximálního zdraví (zaokrouhleno dolů) a po uvadlé rostlině může zůstat semínko ({seed}) nebo kapička rosy ({dew}). Pošlapáním porostu {grass} získá také efekt {barkskin} stejné síly.',
    common:
      'Prodejní cena semínka: {price} zl. Náhodné semínko je každého druhu s šancí {chance} (nikdy to není {rotberry}) a na běžném podlaží najdeš určitý druh s šancí asi {found}.',
    shop: 'Když postavu {shopkeeper} zasáhne oheň, chlad nebo plyn z rostliny, odejde a zboží zmizí.',
  },
  restores: 'Snížení hladu',
  points: '{points} bodů',
  warriorMage:
    'Po snědení kteréhokoli zde uvedeného jídla si {warrior} navíc vyléčí {heal} zdraví a {mage} získá jedno nabití pro každou svou hůlku.',
  perFloor:
    'Na každém běžném podlaží se umístí jedno jídlo a šance, že je právě tohoto druhu, je {chance}. Šance na nalezení uvedená výše je spočítaná z mnoha vygenerovaných her, takže se může mírně lišit. Ve výzvě „{noFood}“ se jídlo promění ve zlato.',
  alchemy: 'Když do nádoby {pot} vhodíš tři tato semínka, s šancí {chance} vznikne {potion}.',
  alchemyRotberry:
    'Když do nádoby {pot} vhodíš jedno toto semínko a dvě jiná, s šancí {chance} vznikne {potion}. Je to předmět k úkolu: pokud z něj uvaříš lektvar, úkol už nepůjde splnit.',
  startsWith: 'Každý hrdina má na začátku jeden kus.',
  unsellable: 'Nelze prodat: {list}.',
  kept: 'Zůstane, když tě k životu vrátí předmět {ankh}: {list}.',
  poisonByDepth: 'Poškození otravou podle podlaží:',
  poisonByHealth: 'Poškození otravou podle tvého maximálního zdraví:',
  head: {
    effect: 'Co se stane',
    maxHealth: 'Max. zdraví',
    pile: 'Zlato v hromádce',
    healed: 'Vyléčeno',
    drops: 'Kapky v lahvičce',
    healedShare: 'Vyléčeno (podíl maximálního zdraví)',
    class: 'Povolání',
    ways: 'Na výběr jedno z',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Nic dalšího',
    upTo: '{buff}, nejdéle {turns}',
    heal: 'Vyléčí {percent} maximálního zdraví',
    cure: 'Odstraní: {list}',
    barkskin: '{buff} (síla {percent} maximálního zdraví, každým tahem slábne)',
  },
  rules: 'Obecná pravidla',
  found: {
    normal: 'běžná podlaží',
    depth: 'podlaží {list}',
    depths: 'podlaží {list}',
    others: 'ostatní podlaží',
    about: '{where}, asi {chance}',
    sure: '{where}, vždy',
  },
  bagSlot: 'Samotná brašna zabírá jedno místo v batohu.',
  slots: 'Počet míst',
  holds: 'Pojme: {list}.',
  byHealthPoison: 's vyšším maximálním zdravím déle',
  byHealthBarkskin: 'síla závisí na maximálním zdraví',
  byDepth: 'na hlubších podlažích déle',
  bombSurvivor: 'pokud přežije výbuch',
  tomeFury: 'volba specializace berserkr při vážném zranění',
  untilMoved: 'během stání na místě',
  wardenAnyPlant: 'strážkyně šlápne na jakoukoli rostlinu',
  ChargrilledMeat: {
    '1': 'Vzniká, když se spálí {meat}: ležící v ohni se upeče vždy. Dokud máš efekt {burning}, v každém tahu se náhodně vybere jedna věc v batohu (ne uvnitř brašny) a maso se upeče, jen když volba padne na ně.',
  },
  OverpricedRation: {
    '1': 'Ve výzvě „{noFood}“ obchod místo ní nabízí zlato.',
  },
  FrozenCarpaccio: {
    '1': 'Vzniká, když zmrzne {meat}: ležící v mrazivém chladu zmrzne vždy. Když dostaneš efekt {frost}, náhodně se vybere jedna věc v batohu (ne uvnitř brašny) a maso zmrzne, jen když volba padne na ně.',
  },
  MysteryMeat: {
    '1': 'Syrové může při snědení uškodit. Spálením vznikne {grilled} a zmrazením {carpaccio}; ani jedno z toho neškodí.',
  },
  Firebloom: {
    Seed: {
      '1': 'Zapálí své políčko, takže tvor na něm dostane efekt {burning} nejdéle na dobu {burnTurns} tahů. Oheň se šíří na věci, které mohou hořet.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Zmrazí své políčko a volná políčka kolem (nejvýš {cells} políček): tvorové na nich dostanou efekt {frost} na dobu {frostTurns} tahů, nebo dokud neutrpí poškození. Také uhasí oheň a maso ležící na zemi ({meat}) promění na předmět {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Tvor, který na rostlinu šlápne, dostane efekt {poisoned}. Předmět ji jen nechá uvadnout.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Když na rostlinu šlápne tvor, uvolní se šířící se oblak; kdo je uvnitř, dostane efekt {vertigo} na dobu {vertigoTurns} tahů. Předmět uvolnění oblaku nespustí.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Tvor, který na rostlinu šlápne, dostane efekt {herbal}: každých {every} tahů se mu obnoví {healPercent} maximálního zdraví, dokud se nepohne nebo nemá plné zdraví.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Tvor, který na rostlinu šlápne, dostane efekt {herbalArmor}, který trvá, dokud se tvor nepohne. Hrdinovi pohlcuje poškození z útoků, nejvýš {blockPercent} maximálního zdraví; otravu ani oheň nezastaví a nepřátelům nepomáhá.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teleportuje tvora, který na rostlinu šlápne, na náhodné místo na stejném podlaží. Působí i na nepřátele.',
      '2': 'Teleportace nefunguje na těchto místech: {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} a poslední podlaží.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Předmět k úkolu, který zadává postava {wandmaker}: přines semínko zpět a dostaneš za něj hůlku. Když ho sebereš, všichni nepřátelé na podlaží se vydají k tobě.',
      '2': 'Vyrostlá rostlina vypustí toxický plyn, znovu upustí své semínko a tvor, který se jí dotkl, dostane efekt {roots} na dobu {rootsTurns} tahů.',
    },
  },
  IronKey: {
    '1': 'Otevírá zamčené dveře na podlaží, kde se našel. Leží na stejném podlaží jako dveře těchto místností: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} nebo {armory}. Klíč v místnosti {pit} je v kosterních pozůstatcích a dostaneš se s ním ven.',
    '2': 'Dveře do arény bosse na {floor10} jsou také zamčené; klíč od nich je v truhle v místnosti před arénou.',
  },
  GoldenKey: {
    '1': 'Otevírá zamčenou truhlu nebo krystalovou truhlu na stejném podlaží. Je tam, jen když místnost {vault} obsahuje zamčenou truhlu nebo krystalové truhly; některé klenotnice mají odměnu jen na podstavci. Ke dvěma krystalovým truhlám je pořád jen jeden klíč, takže získáš obsah jen jedné z nich.',
  },
  SkeletonKey: {
    '1': 'Padá z bosse; otevírá zamčenou cestu dolů na podlaží s bossem.',
  },
  Keyring: {
    '1': 'Klíče se do něj ukládají samy.',
    '2': 'Když tě k životu vrátí předmět {ankh}, o kroužek na klíče i všechny klíče na něm přijdeš.',
  },
  ScrollHolder: {
    '1': 'Když začneš hořet, svitky uvnitř neshoří.',
    '2': 'Ve výzvě „{noScrolls}“ obchod místo ní nabízí zlato.',
  },
  SeedPouch: {
    '1': 'Při koupi se do něj přesunou semínka, která už neseš, a nová se do něj ukládají sama.',
    '2': 'Ve výzvě „{noHerbalism}“ obchod místo něj nabízí zlato.',
  },
  WandHolster: {
    '1': 'Hůlky uvnitř se dál nabíjejí.',
  },
  CorpseDust: {
    '1': 'Chce ho postava {wandmaker} a dá za něj jednu ze dvou hůlek. Leží v kosterních pozůstatcích na podlaží.',
    '2': 'Je prokletý: otevřením kosterních pozůstatků, ve kterých leží, se uvolní nepřítel {wraith}. Pokud pro něj není místo, přijdeš o {curseDamage} svého aktuálního zdraví.',
  },
  PhantomFish: {
    '1': 'Chce ji postava {wandmaker} a dá za ni jednu ze dvou hůlek. Skrývá se ve vodě na podlaží.',
    '2': 'Místo toho ji můžeš sníst a získat efekt {invisibility} na dobu {invisibilityTurns} tahů, ale pak je pryč.',
  },
  DriedRose: {
    '1': 'Chce ji postava {ghost} a dá za ni zbraň nebo zbroj. Po přijetí úkolu padne z některého zabitého nepřítele na tom podlaží ({rat}, {gnoll} nebo {crab}), nejpozději po {maxKills} zabitích.',
  },
  RatSkull: {
    '1': 'Chce ji postava {ghost} a dá za ni zbraň nebo zbroj. Po přijetí úkolu přivolá zabití některého z těchto nepřátel na tom podlaží ({rat}, {gnoll} nebo {crab}) nepřítele {fetidRat}, ze kterého lebka padne.',
  },
  Pickaxe: {
    '1': 'Postava {blacksmith} ho půjčuje na svůj úkol a pak si ho vezme zpět. Těží se jím temné zlato z žil ve stěnách jeskyní; těžba probíhá po dobu {mineTurns} tahů (včetně sebrání zlata) a zvýší hlad o {mineHunger}.',
    '2': 'Jako zbraň působí {damage} poškození a potřebuje sílu {strength}. V druhé verzi úkolu je třeba potřísnit ho krví: zabij s ním nepřítele {bat}.',
  },
  DarkGold: {
    '1': 'Když postava {blacksmith} chce temnou zlatou rudu, přines rudu v počtu {wanted} a předmět {pickaxe}. Vezme si všechnu rudu, i tu navíc. Za odměnu jednou překove: vybereš dva předměty stejného druhu, ten s vyšší úrovní se jednou vylepší a druhý zmizí. Oba musí být identifikované, neprokleté a ne zhoršené (s úrovní pod nulou).',
  },
  DwarfToken: {
    '1': 'Po přijetí úkolu, který zadává postava {imp}, padají žetony z nepřátel, které úkol jmenuje: {golem}, nebo {monk}. Pokud je cílem {golem}, přines žetony v počtu {golems}; pokud je cílem {monk}, v počtu {monks}.',
    '2': 'Odměnou je prokletý prsten +{rewardLow} nebo +{rewardHigh}. Odevzdá se jen jeden žeton, ostatní ti zůstanou.',
  },
  Amulet: {
    '1': 'Leží na {lastFloor}. Po sebrání můžeš hru ukončit přímo z předmětu, nebo vylézt zpět a odejít po schodech na prvním podlaží.',
  },
  Ankh: {
    '1': 'Když ti hrozí smrt, nejdřív se vypije plná {vial}; jinak dostaneš otázku, jestli použít předmět {ankh}. Vrátíš se s plným zdravím a hladem opět na nule a zůstane ti nasazené vybavení, předměty k úkolům a další zvláštní předměty (kromě předmětu {rotberry}). O všechno ostatní přijdeš: o všechno zlato, o postup k další úrovni a o brašny se vším, co v nich je, takže i o klíče, které obsahuje {keyring}. Z nasazených předmětů se odstraní prokletí.',
    '2': 'Na běžném podlaží se vrátíš k jeho vstupu a nepřátelé na něm se obnoví. Klíče ztracené, když přijdeš o {keyring}, se znovu neobjeví, takže dveře a truhly na tomto podlaží, které je potřebovaly, zůstanou zavřené. Podlaží s bossem se celé vytvoří znovu a začneš u jeho vstupu.',
  },
  ArmorKit: {
    '1': 'Padá z bosse {king}. Použití trvá po dobu {useTurns} tahů. Nová epická zbroj (zbroj pro jedno povolání) si ponechá potřebnou sílu, hodnotu zbroje i runu staré zbroje a umožňuje použít schopnost tvého povolání.',
    '2': 'Hodnota zbroje se převezme taková, jaká je v tu chvíli: z rozbité zbroje vznikne epická zbroj, které snížená hodnota zůstane natrvalo. Zbroj proto nejdřív oprav.',
  },
  Bomb: {
    '1': 'Vybuchne tam, kam dopadne, zraní vše na tom políčku i na políčkách kolem, včetně tebe, a zničí věci, které mohou hořet. Kdo je zraněn a přežije, dostane efekt {paralysis} na dobu {paralysisTurns} tahů. Zbroj poškození snižuje, a pokud ho pohltí celé, efekt {paralysis} nevznikne. Zasažená postava {shopkeeper} odejde a zboží zmizí.',
    '2': 'Nachází se po {quantity} kusech.',
    '3': 'Najdeš ji v místnosti {armory} a objevuje se i mezi náhodnými předměty na běžných podlažích (na zemi nebo v truhlách). Poškození níže platí pro tvora bez zbroje.',
  },
  Dewdrop: {
    '1': 'Sebereš ji tak, že na ni vstoupíš, a hned se použije: vyléčí tě. Pokud máš plné zdraví a neseš předmět {vial}, ve kterém je ještě místo, uloží se do něj.',
  },
  DewVial: {
    '1': 'V každé hře se objeví právě jedna a leží na zemi na některém z podlaží od {firstFloor} po {vialFloor}. Pojme {size} kapek; vypití trvá {useTurns} tah a vyprázdní ji. Čím víc kapek, tím víc vyléčí, a to nadúměrně. Když je plná a hrozí ti smrt, vypije se sama.',
    '2': 'Vyléčené zdraví se zaokrouhluje nahoru.',
  },
  Gold: {
    '1': 'Po sebrání se přičte k tvému zlatu. Utrácí se v obchodech.',
  },
  Honeypot: {
    '1': 'Když ho hodíš nebo rozbiješ, uvolní se postava {bee}, která za tebe bojuje s nepřáteli. Při každé své akci ztratí jeden bod zdraví, takže dlouho nevydrží.',
    '2': 'V místnosti {garden} leží jeden s šancí {inGarden}. Objevuje se i mezi náhodnými předměty na běžných podlažích (na zemi nebo v truhlách).',
  },
  LloydsBeacon: {
    '1': 'Nejdřív ho nastav, a tím označíš místo, kde stojíš, což trvá {useTurns} tah; později se na to místo můžeš vrátit, i z jiného podlaží. Návratem se označení smaže a přenašeč lze nastavit znovu.',
    '2': 'Nefunguje na podlažích s bossem ani když vedle tebe stojí nějaký tvor.',
  },
  TomeOfMastery: {
    '1': 'Přečtením získá tvůj hrdina specializaci; čtení trvá po dobu {turns} tahů a s efektem Oslepení číst nejde. S druhou knihou můžeš přejít na druhou specializaci.',
    '2': 'Hrdina, který už má odznak mistrovství svého povolání, začíná s jednou knihou. Upustí ji i boss {tengu}, kromě případu, kdy odznak máš a specializaci ještě nemáš.',
    '3': 'Pokud zvolíš specializaci {berserker} se zdravím na {furyBelow} nebo méně, hned se rozzuříš.',
  },
  Torch: {
    '1': 'Zapálení trvá {useTurns} tah a dá ti efekt {light} na dobu {lightTurns} tahů: vidíš aspoň do vzdálenosti {viewDistance} políček. Hodí se v Síních démonů, kde je dohled tím menší, čím hlouběji jdeš. Na každém tamním podlaží leží jedna, kromě podlaží s obchodem a podlaží s bossem.',
  },
  Weightstone: {
    '1': 'Použij ho na zbraň na blízko nebo na bumerang, což probíhá po dobu {useTurns} tahů, a vyber si: o {accuracy} vyšší přesnost, nebo útoky kratší o {delay}. Také obnoví výdrž zbraně a nová volba nahradí starou.',
  },
  grassDew:
    'Bez předmětu {ring} padne pošlapáním porostu {grass} s šancí {chance} kapička rosy. Vylepšený prsten tuto šanci zvyšuje; se zhoršeným (s úrovní pod nulou) nepadá nic. Ani ve výzvě „{noHerbalism}“ nepadá nic.',
} satisfies WikiTranslation<typeof en>;
