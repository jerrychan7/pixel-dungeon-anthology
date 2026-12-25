import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Možný vzhled',
  scrollLooks: 'Možné runy',
  drinking: 'Vypití',
  throwing: 'Hození',
  reading: 'Přečtení',
  where: 'Kde se dá získat',
  potionShare: 'Podíl mezi náhodnými lektvary',
  scrollShare: 'Podíl mezi náhodnými svitky',
  notRandom: 'nikdy se neobjeví náhodně',
  notSold: 'neprodává se',
  startKnown: 'Od začátku identifikováno u povolání: {classes}',
  region: 'Podlaží',
  count: 'Počet',
  average: 'Průměr',
  quota: 'Vyhrazeno pro každou oblast, počítáno za celou hru:',
  lost: '{depth}. podlaží nikdy neumístí, co je pro něj vyhrazeno, takže tento díl propadne.',
  inShop: 'Každý obchod prodává aspoň tolik kusů: {n}.',
  inRoom: 'Na každém podlaží s touto místností je navíc jeden tento lektvar: {room}',
  brew: '{pot}: šance {chance} na tento lektvar, když vhodíš tato semínka (počet: {n}): {seed}',
  brewOne:
    '{pot}: šance {chance} na tento lektvar, když vhodíš jedno toto semínko a k němu jiná semínka (počet: {others}): {seed}',
  fromWell: 'Získáš ho v místě {well}, když tam hodíš toto: {from}',
  fromAltar: 'Odměna za obětování dostatku tvorů v této místnosti: {room}',
  noHealing: 'Ve výzvě „{challenge}“ se nahradí zlatem.',
  potionRandom:
    'Která barva je který lektvar, se v každé hře zamíchá. Dokud lektvar neznáš, jmenuje se podle barvy.',
  potionUnknownPrice: 'Každý neidentifikovaný lektvar má stejnou cenu:',
  potionThrowRule:
    'Hozený lektvar se rozbije tam, kam dopadne. Ve studně ani v propasti se nerozbije. Hodit si ho pod nohy je totéž jako ho vypít.',
  potionAsk:
    'Jakmile lektvar znáš, hra se zeptá, než vypiješ některý z těchto: {harmful}; a než hodíš některý z těchto: {helpful}.',
  potionWell:
    'Lektvar hozený do místa {well} se vrátí jako jiný. Výjimky: {strength} i {might} se vrátí jako {might}.',
  healDrink: 'Obnoví všechno zdraví a odstraní: {effects}',
  expDrink: 'Úroveň hrdiny se zvýší o {n}.',
  strengthDrink: 'Síla +{n}, natrvalo.',
  mightDrink: 'Síla +{str} a maximální zdraví +{hp}, natrvalo.',
  buffDrink: 'Dostaneš efekt {effect} na dobu {turns} tahů.',
  invisibilityEnds:
    'Pokud je na dohled nepřítel, efekt ukončí útok zblízka, použití hůlky, přečtení svitku nebo skok válečníkovy zbroje. Vrhací zbraně ne.',
  noEffectThrown:
    'Když je hodíš jinam než pod vlastní nohy, jen se rozbijí, na nikoho nepůsobí a zůstanou neidentifikované: {list}',
  breaksInSight: 'Když vidíš, jak se některý z nich rozbije, identifikuje se: {list}',
  asDrunk: 'Vypitím se některý z nich rozbije pod tvýma nohama: {list}',
  gasSpread:
    'Vypustí mrak, který se šíří. V otevřeném prostoru pokryje až {tiles} políček a zhruba po {turns} tazích zmizí; zdi obojí mění.',
  toxicHurts:
    'Tvorové v mraku, včetně tebe, každý tah utrpí poškození, pokud nejsou imunní. Roste s maximálním zdravím a podlažím:',
  maxHealth: 'Max. zdraví {n}',
  paralyses:
    'Tvorové v mraku, včetně tebe, dostanou efekt {effect}, pokud nejsou imunní; po opuštění mraku trvá ještě {turns} tahů. Utrpěné poškození ho může ukončit dřív.',
  gasesCancel:
    'Kde se oba plyny potkají, plyn z předmětu {toxic} odstraní řidší plyn z předmětu {paralytic} a sám neřídne.',
  flameBreaks:
    'Zapálí políčko; pokud tam není co hořet, oheň trvá {turns} tahů. Oheň se šíří na hořlavé věci vedle, třeba trávu a dveře.',
  burningDoes:
    'Tvor v ohni dostane efekt {effect}, pokud není imunní: {damage} poškození za tah po dobu nejvýš {turns} tahů. Voda oheň uhasí, pokud neletíš. Dokud hoříš, volně uložené svitky v batohu mohou shořet.',
  frostBreaks: 'Zmrazí políčka do vzdálenosti {reach} kroků, ne přes zdi, a uhasí tam oheň.',
  frozenDoes:
    'Tvorové na nich, včetně tebe, dostanou efekt {effect} na dobu {turns} tahů, pokud nejsou imunní, a nemohou jednat. Jakékoli poškození ho ukončí. Zastaví také hoření.',
  purityClears:
    'Odstraní plyn z předmětů {toxic} a {paralytic} do vzdálenosti {reach} kroků. Identifikuje se, jen pokud tam byl plyn k odstranění nebo jsi v tomto dosahu.',
  scrollRandom: 'Která runa je který svitek, se v každé hře zamíchá. {wipe} vypadá vždy stejně.',
  scrollUnknownPrice: 'Každý neidentifikovaný svitek má stejnou cenu:',
  scrollRule:
    'Čtení trvá jeden tah a svitek identifikuje ({mirror} jen tehdy, když se objeví aspoň jedna postava {image}). S efektem Oslepení nemůžeš číst.',
  scrollBurns:
    'Svitky volně ležící na zemi v ohni shoří, kromě tohoto: {wipe}. Svitky uvnitř předmětu {holder} jsou v bezpečí, když hoříš.',
  scrollChallenge:
    'Ve výzvě „{challenge}“ se svitky nahradí zlatem, kromě těchto: {upgrade} a {wipe}.',
  identifyRead: 'Vyber jeden předmět a identifikuj ho.',
  mappingRead: 'Odhalí celé podlaží včetně skrytých dveří a pastí.',
  rechargeRead: 'Plně nabije všechny hůlky, které máš u sebe.',
  uncurseRead:
    'Odstraní prokletí z toho, co máš na sobě, a z toho, co leží přímo v batohu (ne v jeho brašnách), a ukončí efekt {effect}.',
  teleportRead: 'Přenese tě na náhodné místo na tomto podlaží.',
  teleportFails: 'Na těchto podlažích se nepřesuneš a svitek se přesto spotřebuje: {floors}',
  challengeRead:
    'Nepřátelé na podlaží se dozvědí, kde jsi, a zamíří tam a každý nepřítel {mimic} se prozradí. Nepřátelé na dohled navíc dostanou efekt {effect} na tolik tahů, kolik kroků jsou od tebe.',
  terrorRead:
    'Nepřátelé na dohled před tebou utíkají s efektem {effect} po dobu {turns} tahů. Poškození po prvním tahu efekt ukončí.',
  lullabyRead: 'Nepřátelé na dohled usnou, dokud je něco neprobudí.',
  psionicRead:
    'Nepřátelé na dohled utrpí poškození a dostanou efekt {effect} na dobu {target} tahů. Ty ho dostaneš také, na dobu {hero} tahů.',
  psionicDamage: 'Poškození závisí na maximálním zdraví nepřítele:',
  mirrorRead:
    'Na volných políčkách vedle tebe vytvoří až tolik postav {image}: {images}. Vyklouznou z tebe jedna po druhé a bojují s nepřáteli, které samy vidí.',
  mirrorImage:
    'Každá má {health} zdraví a zmizí po jednom vlastním zásahu. Přebírá tvou přesnost a jeden hod na poškození z chvíle, kdy se objevila. Plyn z předmětu {toxic} a efekt {burning} jí neublíží.',
  upgradeRead:
    'Vyber předmět: získá {n} úroveň a svitek z něj prokletí odstraní. Rozbitý předmět se místo zvýšení úrovně opraví.',
  enchantRead:
    'Vyber zbraň nebo zbroj: dostane náhodné očarování nebo runu, svitek z ní prokletí odstraní a opraví ji.',
  wipeRead:
    'Zabije tvory na podlaží, kromě bossů. Zemřou i zadavatelé úkolů a kupci. Zkušenosti a kořist se řídí obvyklými pravidly.',
  wipeShop:
    'Zboží na prodej je zdarma a každá truhla, kterou je nepřítel {mimic}, se změní v obyčejnou hromádku.',
  wipeBurns:
    'Když leží volně v batohu a ty hoříš: pokud si oheň vybere tento svitek, shoří s šancí {chance}.',
  wipeBag:
    'Jako ostatní svitky se ukládá do předmětu {holder}, kde na něj tvé vlastní hoření nedosáhne.',
  shopkeeper:
    'Když některý z nich přečteš a na dohled je postava {shopkeeper}, odejde a zboží zmizí: {list}',
  unaffected: 'Bez účinku na: {list}',
  resisted: 'Může způsobit menší poškození těmto: {list}',
  whenDrunk: 'po vypití',
  inFrost: 'v oblasti mrazu',
  rageCondition: 'nepřátelé na dohled; počet tahů se rovná vzdálenosti v krocích',
  onEnemies: 'nepřátelé na dohled',
  onYou: 'čtenář',
  shopOnFloors: 'Cena v obchodě na podlažích {floors}',
  immunityBlocks: 'Dokud máš imunitu, plyn z předmětu {gas} ti neublíží a nedostaneš: {list}',
  images: 'Na tvou postavu {image} na dohled působí také: {list}',
  deaf: 'Tito nepřijdou: {list}',
  wipeSkeleton: 'Nepřítel {skeleton} při smrti i tak vybuchne a může tě zranit.',
  noneChance: 'Vůbec žádný',
  shopRandomPotions: 'Každý obchod prodává také náhodné lektvary, v počtu: {n}.',
  shopRandomScrolls: 'Každý obchod prodává také náhodné svitky: {n}',
  laboratory:
    'Lektvary ležící v místnosti {room}: {n}. Některé mohou patřit k vyhrazeným pro dané podlaží.',
  library:
    'Svitky ležící v místnosti {room}: {n}. Některé mohou patřit k vyhrazeným pro dané podlaží.',
  brewQuest:
    'Jeden z úkolů, které zadává postava {wandmaker}, žádá předmět {seed}: když z něj uvaříš lektvar, ten úkol nesplníš.',
  brewMore:
    'Když do nádoby {pot} vhodíš najednou hromádku s větším počtem semínek než {n}, spotřebují se všechna na jediný lektvar. Šance na náhodný lektvar je jedna dělená počtem semínek, takže s více semínky je odpovídající lektvar pravděpodobnější.',
  foundNone: 'Na {depth}. podlaží žádný není.',
  frozenElemental: 'Nepřítel {elemental} navíc v okamžiku zmrazení utrpí {damage} poškození.',
  pickRule:
    'U těchto se vybírá předmět: {list}. Pokud u neidentifikovaného svitku výběr vzdáš a potvrdíš to, svitek se spotřebuje a tah uplyne. Známý svitek se vrátí do batohu a žádný tah neuplyne.',
  mindVisionRule:
    'Dokud máš efekt {effect}, pro tyto se každý nepřítel na podlaží i postava {shopkeeper} počítají jako na dohled: {list}',
  rageMeans:
    'Efekt {effect} jim nebrání vidět: jeho jediný účinek je, že se při pohybu přestanou vyhýbat pastem a jiným nebezpečným políčkům.',
  labFloors: 'Na podlažích {floors} často bývá místnost {room}.',
  foundSplit:
    'asi {lab} na běžných podlažích, kde často bývá laboratoř, asi {other} na ostatních běžných podlažích',
  foundEven: 'běžná podlaží, asi {chance}',
  quotaFloorTitle: 'Šance, že podlaží dostane jeden z vyhrazených kusů:',
  upgradeMayStrip:
    'Vylepšení předmětu s očarováním nebo runou o ně může předmět připravit. Šance: {page}',
  potionRulesTitle: 'Pravidla pro všechny lektvary',
  scrollRulesTitle: 'Pravidla pro všechny svitky',
  potionRiskTitle: 'Vypití neidentifikovaného lektvaru',
  scrollRiskTitle: 'Přečtení neidentifikovaného svitku',
  riskWhat: 'Co se stane',
  riskShare: 'Podíl',
  potionRiskNote:
    'Podíly jsou mezi náhodně generovanými lektvary; vyhrazené, například {strength}, se nepočítají. Druhy, které už znáš, nemohou být ten neznámý, takže se podíly posouvají.',
  scrollRiskNote:
    'Podíly jsou mezi náhodně generovanými svitky; vyhrazené, například {upgrade}, se nepočítají. Řádky se překrývají. Druhy, které už znáš, nemohou být ten neznámý, takže se podíly posouvají.',
  riskToxic: 'Toxický plyn pod nohama: {potion}',
  riskParalytic: 'Paralyzující plyn pod nohama: {potion}',
  riskFlame: 'Začneš hořet: {potion}',
  riskFrost: 'Zmrzneš: {potion}',
  riskSafe: 'Nic škodlivého',
  riskChallenge: 'Nepřátelé na podlaží jdou po tobě: {scroll}',
  riskBlind: 'Dostaneš efekt Oslepení (nepřátelé na dohled utrpí poškození): {scroll}',
  riskTeleport: 'Přeneseš se jinam na podlaží: {scroll}',
  riskPick: 'Musíš vybrat předmět; když to vzdáš a potvrdíš, svitek přijde nazmar: {scroll}',
  riskShop: 'Kupec na dohled odejde a zboží zmizí: {scroll}',
  inGas: 'v jeho plynu',
  inFire: 'v ohni, který založí',
  ordinaryFloors: 'Běžné podlaží je takové, které není podlaží s bossem ani podlaží s obchodem.',
  potionShopkeeper:
    'Když některý z nich rozbiješ o postavu {shopkeeper}, odejde a zboží zmizí: {list}',
} as const satisfies WikiTranslation<typeof en>;
