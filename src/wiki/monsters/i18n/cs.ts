import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: 'Zabité nepřátele pomalu nahrazují noví, v noci rychleji. Viz {page}.',
  introHit:
    'Šance na zásah platí proti válečníkovi bez výbavy, jehož úroveň se rovná uvedenému podlaží. Nepřítel, který si tě nevšiml, se nemůže vyhnout.',
  introResist:
    'Zdroj, proti kterému má nepřítel odolnost, působí náhodné poškození od nuly po plnou hodnotu. Imunní nepřítel z toho zdroje neutrpí žádné poškození a ani nezíská jeho efekt.',
  introLevel:
    'Úroveň za zkušenostmi je nejvyšší úroveň hrdiny, při které je ještě dostane. Jakmile ji hrdina překročí o víc než {n} úrovní, přestane padat i obvyklá kořist.',
  monster: 'Nepřítel',
  variantTag: 'Vzácná varianta',
  rangedTag: 'Na dálku',
  byWeapon: 'Podle zbraně',
  notSpawned:
    'Nepatří k běžně se objevujícím nepřátelům na podlaží. U každého je napsáno, jak ho potkat.',
  hitAgainst:
    'Šance na zásah platí proti válečníkovi bez výbavy s úrovní podle podlaží, od kterého je nepřítel běžný. U každého je podlaží uvedeno.',
  meleeDamage: 'Poškození zblízka',
  attackTime: 'Tahů na útok',
  speed: 'Rychlost pohybu',
  speedValue: '{n}× rychlost hrdiny',
  flying: 'Létá',
  yes: 'Ano',
  resists: 'Odolnost',
  immune: 'Imunita',
  experienceValue: '{n}, do úrovně hrdiny {level}',
  none: 'Nic',
  byDepth: 'Podle podlaží',
  weapon: 'Zbraň',
  accuracy: 'Přesnost',
  anyScroll: 'Náhodný svitek',
  anyPotion: 'Náhodný lektvar',
  anyWeapon: 'Náhodná zbraň',
  gold: '{n} zlata',
  variant:
    'Vzácná varianta nepřítele {base}. Objevuje se jen mezi nepřáteli, kteří přicházejí až po vstupu na podlaží: místo každého nově příchozího nepřítele {base} se s {chance} šancí objeví tento.',
  hasVariant: 'Vzácná varianta: {variant}.',
  bleed:
    'Každý zásah má {chance} šanci způsobit efekt {effect} s intenzitou rovnou poškození toho zásahu.',
  steal:
    'Dokud nic nenese, zásahem ukradne něco, co nemáš na sobě, a uteče. Vezme celou hromádku nebo celou brašnu se vším, co v ní je. Po smrti lup upustí.',
  fleeGold: 'Když utíká, upustí při každém zásahu zbraní zlato: {n}.',
  blind: 'Úspěšná krádež na tebe navíc sešle efekt {effect} na {turns} tahů.',
  batHeal: 'Vyléčí si tolik zdraví, kolik způsobí poškození, nejvýše do plného zdraví.',
  enraged:
    'Jakmile zdraví klesne pod {health}, nepřítel se rozzuří a působí {damage} poškození. Rozzuření trvá jeden tah.',
  poison:
    'Každý zásah má {chance} šanci způsobit efekt {effect} na dobu {turns} tahů. Potom ustupuje a tká za sebou pavučiny, dokud efekt neskončí nebo nebude zahnaný do kouta.',
  burn: 'Každý zásah má {chance} šanci způsobit efekt {effect} až na {burn} tahů. Může zhasnout dřív, tím spíš, čím méně zdraví máš, a voda ho uhasí.',
  frost: 'Zmrazení mu způsobí {damage} poškození.',
  disarm:
    'Každý zásah má {chance} šanci vyrazit ti zbraň na zem k nohám. {knuckles} a prokleté zbraně ti zůstanou v rukou.',
  paralyse: 'Každý zásah má {chance} šanci způsobit efekt {effect} na dobu {turns} tahů.',
  charm:
    'Každý zásah má {chance} šanci způsobit efekt {effect} na dobu {turns} tahů. Dokud neskončí, nemůžeš tohoto nepřítele napadnout zblízka; vrhací zbraně a hůlky fungují jako obvykle.',
  blink:
    'Když vidí na místo, kam míří, a to je dál než {n} políček, teleportuje se tam, místo aby šel. Nezabere to žádný čas, takže může hned zaútočit. Než se může teleportovat znovu, musí ujít tento počet kroků: {steps}.',
  keepAway: 'Nemůže útočit na sousední políčko: střílí z dálky a couvá od tebe.',
  cripple: 'Každý zásah má {chance} šanci způsobit efekt {effect} na dobu {turns} tahů.',
  splash:
    'Když ho zasáhneš zbraní, vystříkne na tebe kyselinu a ta ti způsobí poškození od nuly po plnou výši tvého zásahu.',
  gas: 'Po každém zásahu zbraní vypustí paralyzující plyn.',
  explosion:
    'Po smrti vybuchne a způsobí {damage} poškození všem sousedním tvorům, i tobě. Zbroj část pohltí.',
  split:
    'Zásah zbraní, který ho nezabije ani ho nenechá skoro mrtvého, ho rozdělí na dva se zbylým zdravím napůl, pokud je vedle něj volné políčko. Efekty {burning} a {poison} se přenesou.',
  shamanZap:
    'Z dálky sesílá blesk za {damage} poškození ({wet}, pokud stojíš ve vodě), zbroj proti němu nepomáhá, jedno seslání trvá {time} tahu a zasáhne v {hit} případů. Když stojí vedle tebe, blesk nesesílá a útočí jen zblízka.',
  warlockZap:
    'Z dálky vystřelí stínovou střelu za {damage} poškození, zbroj proti ní nepomáhá, jedno seslání trvá {time} tah a zasáhne v {hit} případů. Když stojí vedle tebe, útočí jen zblízka.',
  weaken: 'Střela, která zasáhne, má {chance} šanci způsobit efekt {effect} na dobu {turns} tahů.',
  gaze: 'Jeho jediným útokem je smrtící pohled: {damage} poškození, zbroj nepomáhá, jedno použití trvá {time} tahu a zasáhne v {hit} případů. Paprsek může zasáhnout všechny v řadě, i jiné nepřátele a postavy.',
  curse:
    'Obnoví si {n} zdraví pokaždé, když jedná: každý tah, když útočí nebo stojí, ale při chůzi jen jednou za {turns} tahů. Jeho zásahy tě odstrčí o políčko, pokud je to políčko volné. Po jeho smrti se na jeho místě vrátí {ghost}.',
  mimicGold: 'Každý zásah má {chance} šanci vysypat ti na zem {share} zlata.',
  statueHit:
    'Nehýbe se, dokud neutrpí poškození, nezasáhne ji efekt {terror} nebo {amok} nebo ji neuspí {lullaby}. Poškození, rychlost a přesnost má podle zbraně, kterou drží, a ta je očarovaná.',
  whereStatue: 'Stojí v místnosti ({room}).',
  wherePiranha: 'Žije ve vodě v místnosti ({room}) a mimo vodu umírá.',
  whereWraith:
    'Když otevřeš hrobku, objeví se jeden na každém volném políčku nad tebou, pod tebou a po stranách. Kosterní pozůstatky s prokletým předmětem vypustí jednoho tam, kde leží.',
  whereMimic:
    'Některé truhly jsou mimikové: obyčejné truhly od {from}. podlaží hlouběji, některé v místnosti {treasury} (i na {first}. podlaží) a jedna na {king}. podlaží v místnosti {ratKing}. Upustí to, co bylo v truhle.',
  whereFetid:
    'Když přijmeš úkol, ve kterém {ghost} chce předmět {skull}, objeví se, až příště na tom podlaží zabiješ některého z těchto nepřátel: {rat}, {gnoll} nebo {crab}.',
  whereCurse: 'Zaujme místo, kde byl {ghost}, když souhlasíš, že mu pomůžeš s kletbou.',
  ifLevel: 'do úrovně hrdiny {level}',
  ifSkeletonWeapon: 'do úrovně hrdiny {level}',
  ifStatueWeapon: 'zbraň, kterou držela',
  ifRose:
    'jen během úkolu, ve kterém {ghost} chce předmět {rose}; šance při prvním zabití, dál roste až k jistotě',
  ifImp: 'jen během úkolu, ve kterém {imp} chce lov tohoto druhu nepřítele',
  onHit: 'při zásahu',
  source: {
    Electricity: 'blesk (zdroje: {wand}, {shock}, {potential} a {trap})',
    ToxicGas: 'toxický plyn',
    Sleep: 'magický spánek',
  },
  aboutFigures: 'O těchto číslech',
  introDuration: 'Doby trvání jsou uvedeny bez předmětu {ring}, který některé z nich zkracuje.',
  statueDrop: 'Upustí zbraň, kterou držela (šance jsou v tabulce výše).',
  ifSkull:
    'jen během úkolu, ve kterém {ghost} chce předmět {skull}; jindy se tento nepřítel neobjevuje',
  statueTable:
    'Tabulka ukazuje zbraně bez vylepšení; socha drží vylepšenou zbraň v {chance} případů a pak působí větší poškození. Čísla předpokládají, že se zatím objevilo tolik kusů předmětu {potion}: {count}.',
  betweenRows: 'Uvedena jsou jen některá podlaží; ostatní mají hodnoty blízké sousedním řádkům. ',
  healthStep: 'Zdraví roste s každým podlažím o {n}.',
  pieces: '{n} ks',
  enchantEffect: 'očarování {name}',
  hitRow: 'Šance na zásah',
  hitValue: '{depth}. podlaží: zasáhne tě {hitsYou}; ty ho zasáhneš {youHit}',
  floors: 'Podlaží',
  sameAsBase: 'Co tu není uvedeno, je stejné jako u nepřítele {base}.',
  sameDrops: 'Upouští totéž co {base}.',
  skeletonWeapon:
    'Z několika losování zůstane nejméně vylepšený kus, častěji takový, jehož potřebná síla je blízko tvé. Čísla předpokládají, že se zatím objevilo tolik kusů předmětu {potion}: {count}.',
  splitChance: 'Šance na {potion} z roje rozděleného tolikrát ({times}): {list}.',
} satisfies WikiTranslation<typeof en>;
