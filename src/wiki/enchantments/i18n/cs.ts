import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Očarování jsou na zbraních a mohou zapůsobit, když zasáhneš. Runy jsou na zbroji a mohou zapůsobit, když tě něco zasáhne. Jeden předmět nese vždy jen jedno.',
  sources:
    'Zdroje: přečtením předmětu {scroll} dostane očarování nebo runu zbraň na blízko, {boomerang} nebo zbroj, přičemž stávající se nahradí jiným; zároveň se odstraní prokletí a předmět se úplně opraví. Nalezená zbraň na blízko nebo zbroj už ho může mít (zbraň: {weapon}, zbroj: {armor}). Zbraň, kterou drží nepřítel {statue}, je vždy očarovaná.',
  price:
    'Očarovaná zbraň na blízko nebo zbroj s runou jiná než epická zbroj (zbroj pro jedno povolání) má o {percent} vyšší cenu.',
  broken: 'Úroveň pod nulou se pro šance a účinky počítá jako nula, stejně jako rozbitý předmět.',
  blockTitle: 'Zbroj s runou pohltí víc',
  block:
    'Bez ohledu na runu může zbroj s runou pohltit víc poškození. Epická zbroj si ponechá ochranu, kterou měla při výrobě: později přidaná runa ji nezvýší.',
  classGold: 'Epická zbroj stojí za každý zásah {gold} zlata.',
  extraBlock: 'Navíc pohlcené poškození (maximum)',
  weaponList: 'Očarování zbraní',
  glyphList: 'Runy na zbroji',
  glow: 'Záře',
  share: 'Podíl při náhodném výběru',
  harmsYou: 'Nese pro nositele nevýhodu nebo riziko',
  yes: 'Ano',
  fast: ' (bliká rychleji)',
  statuses: 'Efekty:',
  immune: 'Bez účinku na:',
  partly: 'Jen částečně účinkuje na:',
  extraDamage: 'Dodatečné poškození',
  setOnFire: 'Šance na zapálení',
  poisonTotal: 'Celkové poškození otravou',
  healUpTo: 'Vyléčí nejvýš (ze způsobeného poškození)',
  hitDamage: 'Poškození zásahu',
  picked: 'Působí jako',
  averageExtra: 'Průměrné dodatečné poškození',
  rooted: '{roots} (tahy)',
  shield: 'Pohlcené poškození',
  attackerCharmed: 'Útočník: {charm}, doba trvání',
  youCharmed: 'Ty: {charm}, doba trvání',
  attackerFrozen: 'Útočník: {freeze}, doba trvání',
  youBurn: 'Ty: {burn}, doba trvání',
  upTo: 'nejvýš {turns}',
  armorColumn: 'Zbroje',
  goldPerHit: 'Zlato utracené za každý obdržený zásah',
  onAttacker: 'Na útočníka',
  onWearer: 'Na nositele',
  whenHeroHit: 'Když ho proti tobě použije nepřítel {statue}',
  fire: 'Způsobí dodatečné poškození ohněm a může cíli způsobit efekt {burn}.',
  poison:
    'Způsobí cíli efekt {poison}. Cíl utrpí poškození každý tah. Nové použití spustí odpočet znovu; nesčítá se.',
  death:
    'Pokusí se cíl okamžitě zabít. Nepřátelé s odolností místo toho utrpí náhodné poškození od nuly po své aktuální zdraví; imunní neutrpí žádné. Když ho proti tobě použije nepřítel {statue}, může i tebe zabít okamžitě.',
  paralysis: 'Způsobí cíli efekt {paralysis}. Utrpěné poškození ho může ukončit dřív.',
  slowness: 'Způsobí cíli efekt {slow}. Čím déle má trvat, tím je cíl pomalejší.',
  leech:
    'Každý zásah ti obnoví náhodné množství zdraví od nuly po podíl uvedený níže. Nemůže překročit tvé maximum.',
  shock:
    'Do cíle udeří blesk a způsobí dodatečné poškození, menší než polovina zásahu (aspoň jedno). Potom přeskočí na tvory vedle, ať přítele, nebo nepřítele. Každý další výboj má aspoň polovinu předchozího, ale je menší než on, takže řetěz dojde. Na útočníka se nikdy nevrátí. Ve vodě je poškození dvojnásobné.',
  instability:
    'Každý zásah působí jako jedno z ostatních očarování, vybrané náhodně. Šance níže udává, že vybrané očarování zapůsobí.',
  horror:
    'Způsobí efekt {fear}, takže cíl utíká; každé použití přidá {terror} tahů. Poškození cíle, když zbývá méně než {terror} tahů, efekt vždy ukončí; když zbývá {terror} tahů nebo víc, zůstane. Když ho proti tobě použije nepřítel {statue}, způsobí místo toho efekt {dizzy}, pokaždé na dobu {vertigo} tahů.',
  luck: 'Hodí na tvé poškození znovu, o jednou víc, než je úroveň vylepšení. Každý opakovaný hod se sníží o své pořadové číslo (první o jedna, druhý o dva a tak dále) a počítá se nejlepší výsledek. Zbroj cíle opakované hody nesnižuje, takže cíle se zbrojí dostanou víc navíc a lepší zbraň přidá víc.',
  tempering:
    'Každý zásah obnoví výdrž (počet bodů: {restored}), takže zbraň, která ještě funguje, se neopotřebuje až k rozbití. Rozbitou neopraví.',
  affection:
    'Sousední útočník může dostat efekt {charm} a ty ho od něj dostaneš také. Dokud trvá, nemůžeš na tohoto nepřítele útočit zblízka; vrhací zbraně a hůlky fungují jako obvykle. Nové použití přidá k zbývajícímu času. Šance přestává růst na úrovni {level}.',
  antiEntropy:
    'Může sousednímu útočníkovi způsobit efekt {freeze} a tobě efekt {burn}. Poškození zmrazeného útočníka ho rozmrazí.',
  autoRepair:
    'Každý zásah, který dostaneš, spotřebuje zlato a obnoví jeden bod výdrže; tentýž zásah pak zbroj opotřebuje jako obvykle, takže se zbroj v podstatě přestane opotřebovávat. Rozbitá se neopraví. Platíš, i když je zbroj nepoškozená, i u zbroje, která nikdy nebyla vylepšena nebo je zhoršená (s úrovní pod nulou) a neopotřebovává se vůbec. Bez dostatku zlata se nestane nic.',
  bounce:
    'Může sousedního útočníka odstrčit o jedno políčko, pokud je políčko za ním volné. Pasti a propasti se počítají jako volné, takže útočník může spustit past nebo spadnout (létající nespadnou).',
  displacement:
    'Může tě přenést na náhodné volné políčko na dohled. Čím víc volné podlahy vidíš, tím spíš to zapůsobí. Na podlažích s bossem nedělá nic.',
  entanglement:
    'Může ti způsobit efekt {roots} a dát efekt {shield}, který pohlcuje poškození z obyčejných útoků, dokud se nepohneš. Nezastaví plyn, oheň, kouzla ani zásah, který ho spustil. Vyšší úrovně tě uvězní na kratší dobu. Při letu uvězněn nebudeš.',
  metabolism:
    'Může proměnit jídlo ve zdraví: vyléčí méně než {share} maximálního zdraví a stojí tolik hladu jako {turns} tahů. Nedělá nic, když hladovíš nebo máš plné zdraví.',
  multiplicity:
    'Pokud je místo, může vedle tebe vytvořit postavu {image} za cenu nejvýš {share} tvého maximálního zdraví. Může tě to zabít.',
  potential:
    'Když tě zasáhne sousední nepřítel, může blesk udeřit do vás obou. On utrpí nejvýš tolik, kolik je poškození zásahu, a ty nejvýš tolik, kolik utrpěl on.',
  stench: 'Může pod sousedním útočníkem vypustit toxický plyn. Plyn se šíří a může zranit i tebe.',
  viscosity:
    'Může zadržet poškození zásahu a způsobit ti ho později, {n} poškození za tah. Sčítá se.',
  orange: 'oranžová',
  indigo: 'tmavě fialová',
  black: 'černá',
  gold: 'žlutá',
  darkRed: 'tmavě červená',
  blue: 'modrá',
  darkGrey: 'tmavě šedá',
  brightGreen: 'jasně zelená',
  dustyPink: 'starorůžová',
  white: 'bílá',
  pink: 'růžová',
  deepBlue: 'sytě modrá',
  beige: 'béžová',
  skyBlue: 'nebesky modrá',
  red: 'červená',
  green: 'zelená',
  purple: 'fialová',
  lightBlue: 'světle modrá',
  darkGreen: 'tmavě zelená',
  rulesTitle: 'Obecná pravidla',
  higher: 'Na úrovni {level}:',
  glyphTrigger:
    'Runy reagují jen na obyčejný útok nepřítele, který zasáhne. Pasti, plyn, oheň a kouzla, například výboje a paprsky, je nespustí.',
  weaponSelf:
    'Očarování tvé vlastní zbraně ti přímo neublíží. Cíl zapálený na něčem hořlavém ale může založit oheň, který tě popálí.',
  instabilityScene:
    'Počítáno pro zbraň {sword} se sílou, která právě stačí, pro cíl bez zbroje a pro tebe s neúplným zdravím. Poškození zbraně {sword} rozhoduje, jak často některá z vybraných očarování zapůsobí; při plném zdraví upíří očarování nezapůsobí nikdy.',
  luckStrength: 'Tabulky předpokládají, že síla na zbraň právě stačí.',
  luckBare: 'Zbraň {sword} proti cíli bez zbroje:',
  luckArmored: 'Zbraň {sword} proti cíli se zbrojí, jakou má nepřítel {foe} (pohltí nejvýš {n}):',
  frozenElemental: 'Zmrazení navíc způsobí nepříteli {elemental} {damage} poškození.',
  openCells: 'volných políček: {cells}',
  transmutation:
    'Ve Studni proměny se očarovaná zbraň na blízko (kromě předmětu {sword}) promění: vytahuješ z ní jinou s novým náhodným očarováním.',
  classLevel:
    'Epická zbroj si neponechá úroveň zbroje, ze které byla vyrobena, a nedá se vylepšit, takže její runa vždy působí jako ve sloupci {level}.',
  glyphShare: 'Při náhodném výběru má každá runa stejný podíl: {share}.',
  immuneAttacker: 'Bez účinku na tyto útočníky (na tebe působit může):',
  durationTurns: 'Doba trvání (tahy)',
  loss: 'Vylepšením se může očarování nebo runa ztratit; šance najdeš na stránce {page}.',
  ignoresCharm: 'Tito nepřátelé na tebe útočí dál, i když jsou okouzlení:',
  always: 'Šance je {chance} na každé úrovni.',
  sameExtra: 'Průměrné dodatečné poškození: {n} na každé úrovni.',
  pumped: 'Boss {goo}, který se nafukuje k útoku, okouzlení také ignoruje.',
} as const satisfies WikiTranslation<typeof en>;
