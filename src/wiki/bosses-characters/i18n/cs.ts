import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Tato stránka ukazuje, jak který boss bojuje, jeho čísla a co upouští.',
  generalRules: 'Obecná pravidla',
  resistNote:
    'Odolnost: poškození z toho zdroje je náhodná hodnota od nuly po plnou výši. Imunita: žádný účinek.',
  bossHitNote:
    'Šance na zásah na této stránce platí pro válečníka bez výbavy, jehož úroveň se rovná číslu podlaží.',
  wipeNote: 'Svitek vyhlazení nezabije pět bossů ani dvě pěsti.',
  resists: 'Odolnost',
  immune: 'Imunita',
  toxicGas: 'toxický plyn',
  sleep: 'magický spánek',
  special: 'Chování',
  quest: 'Úkol',
  reward: 'Odměna',
  oneOf: 'Jedno z',
  army: 'Nemrtví trpaslíci',
  fistsAlive: 'Živé pěsti',
  damageTaken: 'Utrpěné poškození',
  lifeDamage: 'Podlaží, kde se rozbil hrnec',
  onHit: 'když jeho útok zasáhne',
  rockCondition: 'při každém jeho pohybu, pokud stojíš vedle',
  tomeCondition:
    'Nepadne, pokud toto povolání už má odznak mistrovství a ještě nemáš zvolenou specializaci: v tom případě s knihou začínáš hru.',
  thornsCondition: 'vždy +{level}',
  ghostWeaponCondition: 'pokud si vybereš zbraň',
  ghostArmorCondition: 'pokud si vybereš zbroj',
  wandCondition: 'jedna ze dvou nabízených hůlek; vezmeš si jednu',
  pickaxeCondition: 'zapůjčen na úkol a pak vrácen',
  gooArena: 'Jakmile se pohne, schody nahoru zaplaví voda, dokud nezemře.',
  gooWater: 'Když stojí ve vodě, obnoví si každý tah {healing} zdraví.',
  gooOoze: 'Jeho zásahy mají {chance} šanci pokrýt tě efektem {effect}.',
  gooPump: 'Když by mohl zaútočit, se {chance} šancí se místo toho {turns} tahy nafukuje.',
  gooBlow:
    'Úder po nafouknutí působí {damage} poškození. Vedle tebe zasáhne s {adjacent} šancí; z o políčko větší dálky přeskočí mezeru se {leap} šancí na zásah.',
  gooCancel: 'Pokud se dostaneš z jeho dosahu, nafouknutí přijde vniveč.',
  tenguArena: 'Objeví se, když vejdeš do jeho komnaty; dveře zůstanou zamčené, dokud nezemře.',
  tenguRange: 'Hází z jakékoli vzdálenosti po volné přímce.',
  tenguJump:
    'Když svůj cíl vidí, ale nemůže na něj zaútočit, teleportuje se, místo aby šel. Od svého útoku číslo {n}, stojíš-li vedle něj, se místo útoku teleportuje pryč a začne počítat znovu.',
  tenguTraps:
    'Každá teleportace může změnit několik nečinných pastí ve viditelné jedovaté šipkové pasti. Prstenec podél zdí se nikdy nemění.',
  dmArena: 'Objeví se, když opustíš počáteční místnost, a cesta zpět je zavřená, dokud nezemře.',
  dmGas: 'Na místě, kde stojí, vypouští toxický plyn a sám je vůči němu imunní.',
  dmRocks:
    'Při každém kroku setřese kameny na jedno z políček kolem sebe. Dané políčko zasáhne s {chance} šancí; kdo tam stojí, je na {turns} tahů paralyzovaný.',
  dmStay: 'Dokud stojí vedle tebe, nechodí.',
  dmRepair:
    'Když vstoupí na nečinnou past, opraví si náhodné množství zdraví, menší, než kolik mu chybí.',
  kingArena: 'Objeví se, když opustíš počáteční komnatu; dveře zůstanou zamčené, dokud nezemře.',
  kingSummon:
    'Dokud má méně nemrtvých trpaslíků, než smí mít, neútočí, ale jde k podstavci a vyvolává další. Oba podstavce střídá.',
  kingBlock:
    'Nemůže vyvolávat, dokud na podstavci, který chce, stojí někdo jiný. Pokud ale zaútočí na protivníka, který na něm stojí, přejde k druhému podstavci a tam může vyvolávat, je-li volný.',
  kingArmy: 'Čím méně má zdraví, tím víc nemrtvých trpaslíků drží:',
  kingAfter: 'Jeho poskoci po jeho smrti zůstanou.',
  undeadStun: 'Jeho zásahy mají {chance} šanci tě paralyzovat na {turns} tah.',
  yogArena:
    'Objeví se se dvěma pěstmi, jakmile sejdeš ze schodů; schody nahoru zmizí, dokud nezemře.',
  yogStill:
    'Nehýbe se a neútočí. Když utrpí poškození, pěsti k němu přijdou. Jeho zabitím zemřou i pěsti.',
  yogShare: 'Pěsti ho chrání:',
  yogReload:
    'Chyba zachovaná z originálu: počet pěstí se při načtení hry nevynuluje. Když uprostřed boje odejdeš do hlavního menu a hru znovu načteš bez restartu, Yog utrpí {reloaded} poškození; po smrti obou pěstí stále {after}, dokud hru nerestartuješ.',
  yogAssassin:
    'Poškození navíc, které má {assassin} při útoku ze zálohy, na něj účinkuje (viz {page}).',
  yogLarva:
    'Každý jeho zásah zblízka nebo vrhací zbraní vytvoří vedle něj nepřítele {larva}, pokud je tam místo.',
  fistWater: 'Když stojí ve vodě, obnoví si každý tah {healing} zdraví, i nad své maximum.',
  fistFire: 'Políčka kolem sebe udržuje v plamenech.',
  fistRanged:
    'Útočí také z dálky po volné přímce, se {chance} šancí na zásah. Takový útok trvá dvakrát déle.',
  larvaBorn: 'Rodí se, když útok zblízka nebo vrhací zbraní zasáhne nepřítele {yog}.',
  noArmorReduce: 'Zbroj nesnižuje poškození zásahu na dálku.',
  floorsOnce: 'Nejvýše jednou za hru, na jednom z těchto podlaží (každé {chance}): ',
  ghostKinds:
    'Jedna ze tří proseb, každá {chance}. Počítají se jen zabití na podlaží, kde je duch.',
  ghostRose:
    '{item}: zabíjej krysy, gnolly nebo kraby, dokud ho některý neupustí. První zabití má {chance} šanci a potřebných zabití je nejvýše {max}.',
  ghostRat:
    '{item}: jakmile prosbu přijmeš, při příštím takovém zabití se objeví {rat}, která ho nese.',
  ghostCurse:
    'Nebo duch prosí o vysvobození: když souhlasíš, promění se v nepřítele {curse}. Poraz ho a pak si promluv s duchem.',
  ghostReward:
    'Vyber si zbraň, nebo kus zbroje. Obojí se určí, když se duch objeví, a dostaneš to identifikované.',
  ghostEnchant: 'Zbraň je očarovaná s šancí přibližně {weapon}, zbroj má runu s šancí {armor}.',
  ghostNoArmor: 'S výzvou „{challenge}“ se jako zbroj nabízí zhoršená látková zbroj.',
  ghostLevels: 'Úroveň vylepšení, stejné šance pro zbraň i zbroj:',
  ghostOdds:
    'Který kus to bude, závisí na tom, kolik předmětů {potion} hra do té doby vytvořila: čím víc, tím pravděpodobnější je výbava, která potřebuje víc síly. Podíly z {runs} vygenerovaných her:',
  wmKinds: 'Jedna ze tří proseb. Každá se nejprve losuje s {chance}:',
  wmBerry: '{item}: rostlina roste někde na tom podlaží.',
  wmDust: '{item}: v hromadě kostí na tom podlaží.',
  wmFish:
    '{item}: ukrytá ve vodě. Pokud má podlaží víc než {limit} políček vody, nahradí se tato prosba jednou z druhých dvou.',
  wmShares: 'V celých hrách vyšly prosby takto:',
  wmReward:
    'Přines to a vyber si jednu ze dvou hůlek: útočnou, nebo pomocnou. Která to je, uvidíš až po volbě. Hůlka je identifikovaná.',
  wandLevels: 'Úroveň vylepšení hůlky:',
  wmBattle: 'Útočná hůlka, jedna z',
  wmOther: 'Pomocná hůlka, jedna z',
  bsKinds:
    'Jedna ze dvou prací, každá {chance}. Půjčí ti předmět {pickaxe} a potom si ho vezme zpět.',
  bsGold:
    'Přines {n} ks předmětu {item}, vytěženého krumpáčem z žil na podlažích v jeskyních. Vezme si všechnu rudu, kterou neseš.',
  bsMine:
    'Vytěžení jedné žíly trvá {turns} tahy (včetně sebrání) a přidá {hunger} k hladu, pokud už nehladovíš (viz {page}).',
  bsBlood: 'Nebo krumpáč potřísni krví: vybav se jím a zasaď smrtící úder nepříteli {bat}.',
  bsReward:
    'Po práci jednou: překová dva předměty stejného druhu, trvá to {turns} tahy. Ten s vyšší úrovní vylepšení (při shodě první) získá jednu úroveň a druhý se zničí. Oba musí být identifikované, neprokleté, nezhoršené a vylepšitelné.',
  impKinds: 'Jedna ze dvou prací, každá {chance}. Žetony padají až po přijetí.',
  impGolems: 'Proti golemům: přines {n} ks předmětu {item}. Každý golem upustí jeden.',
  impMonks: 'Proti mnichům: přines {n} ks předmětu {item}. Každý mnich upustí jeden.',
  impTake: 'Vezme si jen tolik žetonů: {n}. Ostatní ti zůstanou v batohu a prodají se po {price}.',
  impReward: 'Prokletý, identifikovaný prsten. Jeden z těchto, každý {chance}:',
  ringLevels: 'Úroveň vylepšení prstenu:',
  impShop: 'Jeho zboží je vypsané na stránce {shop}.',
  shopLink: 'podlaží',
  shopFloors:
    'Co je na prodej a kolik to stojí, najdeš na stránce každého podlaží. Obchody jsou na podlažích: ',
  shopBuy:
    'Některé ceny závisí na tom, jestli už daný lektvar nebo svitek znáš. Když nosíš {ring}, ceny v obchodech jsou poloviční.',
  shopChallenge:
    'Se zapnutými některými výzvami se toto zboží na pultu změní v hromádku zlata. Její cena je {price}, takže si ji můžeš prostě vzít:',
  shopSell:
    'Prodávat můžeš kterémukoli kupci. Výkupní cena se s hloubkou nemění. Věci bez hodnoty prodat nejde.',
  shopFlee: 'Když na něj zaútočíš nebo na něj sešleš jakýkoli efekt, odejde a všechno zboží zmizí.',
  shopWipe: '{scroll} ho odstraní a zboží zůstane volně k sebrání.',
  ratWhere:
    'Spí ve skryté místnosti na {floor}. podlaží, vedle místnosti s východem. Je tam v {chance} z {runs} vygenerovaných her.',
  ratTalk: 'Když na něj promluvíš, probudí se. Nedá se zranit.',
  ratChests:
    'V místnosti jsou truhly: každá obsahuje zlato ({min} až {max}) s {gold}, zbraň s {weapon}, zbroj s {armor}. Jedna z truhel je {mimic}.',
  beeFrom: 'Vylétne z rozbitého předmětu {pot}.',
  beeAct:
    'Útočí na nepřátele, které sama vidí (vidí na {view} políček, ať vidíš cokoli), a ti, které zasáhne, se obrátí proti ní. Pokaždé, když jedná, ztratí {n} zdraví.',
  swap: 'Když do ní vejdeš, vyměníte si místa.',
  beeStats:
    'Její sílu určuje podlaží, na kterém se hrnec rozbil: každé další podlaží do hloubky přidá {step} zdraví a poškození roste se zdravím.',
  mirrorFrom: 'Vytvoří ho {scroll} (až {n}, pokud je místo) nebo runa {glyph}.',
  mirrorCopy:
    'Přesnost a poškození od tebe zkopíruje, když se objeví; každý útok působí totéž poškození.',
  mirrorFrail: 'Má {health} zdraví, každý útok na něj zasáhne a po jednom vlastním zásahu zmizí.',
  bsRoom:
    'Potřebuje dost velkou obyčejnou místnost; na podlaží, kde žádná není, se může objevit ještě na některém pozdějším podlaží z tohoto seznamu.',
  beeImmune: 'Imunita: {poison}.',
  mirrorImmune: 'Imunita vůči toxickému plynu a efektu {burning}.',
  charactersWipe: '{scroll} odstraní každou z těchto postav, která je na tvém podlaží.',
} satisfies WikiTranslation<typeof en>;
