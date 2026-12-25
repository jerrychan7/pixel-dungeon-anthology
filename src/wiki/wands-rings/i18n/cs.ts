import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Všechny prsteny',
  looks: 'Vzhled před identifikací (každou hru zamíchaný)',
  charges: 'Nabití',
  recharge: 'Tahů na nabití',
  mageRecharge: 'Tahů na nabití (mág)',
  uses: 'Použití do rozbití',
  wornTurns: 'Tahů nošení do rozbití',
  never: 'Nikdy',
  melee: 'Poškození zblízka',
  notSold: 'Obchody hůlky ani prsteny neprodávají.',
  share: 'Podíl z náhodných hůlek',
  onTarget: 'Poškození',
  jump: 'Poškození po přeskoku',
  water: 'Poškození ve vodě',
  range: 'Dosah (políčka)',
  oneTarget: 'Jeden cíl',
  twoTargets: 'Dva cíle',
  threeTargets: 'Tři cíle',
  burning: 'Hoření (tahy)',
  radius: 'Poloměr (políčka)',
  centerDamage: 'Poškození uprostřed',
  edgeDamage: 'Poškození na okraji',
  paralysisChance: 'Paralýza uprostřed',
  poisonTotal: 'Celkové poškození',
  effectTurns: 'Tahy',
  actionTime: 'Tahů na jednotahovou akci zpočátku',
  sheep: 'Ovce',
  sheepTurns: 'Ovce vydrží (tahy)',
  blinkDistance: 'Vzdálenost (políčka)',
  reachDistance: 'Dosah (políčka)',
  accuracy: 'Přesnost',
  evasion: 'Vyhýbání',
  actionCost: 'Doba každé akce',
  regenTurns: 'Tahů na bod zdraví',
  hungerRate: 'Rychlost hladu',
  wake: 'Spící nepřítel se probudí (za tah)',
  spot: 'Bloudící nepřítel si tě všimne (za tah)',
  noRingOf: '{label}, bez prstenu: {value}',
  noRing: 'Bez prstenu: {value}',
  powerBonus: 'Změna úrovně hůlky',
  resist: 'Šance odolat',
  debuffTime: 'Trvání negativních efektů',
  seed: 'Semínko',
  dew: 'Kapička rosy',
  recharging:
    'Hůlky v batohu se také nabíjejí. Mág nabíjí tím rychleji, čím vyšší má hůlka úroveň.',
  generatedWand: 'Náhodně vytvořená hůlka je +{a} ({zero}), +{b} ({one}) nebo +{c} ({two}).',
  meleeRule: 'Vybavit se hůlkou jako zbraní na blízko může jen mág.',
  mergeExample: 'Například +{a} a +{b} dají +{result}.',
  slowness:
    'Čím více tahů zbývá, tím je cíl pomalejší. Jak účinek odeznívá, zase zrychluje, takže „poloviční rychlost“ v popisu ve hře není přesná. Další použití hůlky přidá ke zbývajícímu času.',
  amok: 'Další použití hůlky přidá ke zbývajícímu času.',
  flock:
    'Ovce nejde zabít, brání ve výhledu a spouštějí pasti pod sebou. V těsných prostorách jich může být méně.',
  ringBreak:
    'Prsteny +{from} a vyšší se nošením opotřebovávají. Rozbitý prsten účinkuje jako +{broken}.',
  stackAdd: 'Úrovně dvou takových prstenů se sčítají. Dva +{one} dají {value}.',
  stackSatiety: 'Úrovně dvou takových prstenů se sčítají. Dva +{one} dají {value}.',
  stackMending: 'Úrovně dvou takových prstenů se sčítají. Dva +{one} dají {value}.',
  haste: 'Nezrychluje nabíjení hůlek ani růst hladu za tah.',
  shadows:
    'Tabulka platí pro nepřítele vzdáleného {distance} políček, který tě vidí a nelétá. Bližší nepřátelé si tě všimnou snáz.',
  elementsSources: 'Zdroje, kterým se dá odolat:',
  fromAvalanche: 'uprostřed; dál od středu méně',
  missileCharges: 'Nabití ({wand})',
  missileAt: 'poškození (+{base} {wand})',
  battlemage: 'Bonus ({name})',
  disenchant:
    'Odčarovat (jen u vylepšené): {wand} se zničí a jiná hůlka získá jednu úroveň. Trvá to {turns}.',
  lightning:
    'Blesk přeskočí na náhodného tvora vedle toho, kterého zasáhl, a přeskakuje dál, dokud je na koho a zbývá poškození, pokaždé s menším. Může zasáhnout i tebe. Tvorové stojící ve vodě utrpí dvojnásobné poškození, pokud nelétají. Odolat mu může pomoci {ring}.',
  disintegration:
    'Paprsek projde všemi, kdo mu v dosahu stojí v cestě, a každý další tvor ho zesílí proti všem. Ničí dveře a cedule a pošlape vysokou trávu. {ring} jeho dosah nemění.',
  firebolt:
    'Zapálí také políčko, kam dopadne, a hořlavá políčka po cestě. {burning} trvá až {turns}; může zhasnout dřív a voda ho uhasí.',
  power:
    'Mění poškození, trvání a dosah hůlek (ne nabití ani nabíjení, ne poškození zblízka a ne dosah předmětu {wand}). Účinek hůlky nikdy neklesne pod +{base}.',
  detection:
    'Při nasazení jednou prohledá okolí. U dvou prstenů se počítá jen vyšší kladná úroveň a záporné úrovně se sčítají.',
  haggler:
    'Ceny v obchodech se násobí {factor}; to, co dostaneš při prodeji, se nemění. Nejde vylepšit a nikdy se nerozbije.',
  elements:
    'Odolnost není imunita: když se uplatní, zásah za {amount} způsobí místo toho {damage}. Sloupec s trváním se týká jen zdrojů, které s tímto prstenem počítají, mezi nimi {list}. Pevná trvání, například paralýza od předmětu {avalanche}, se nemění.',
  allWands: 'Všechny hůlky',
  selfCondition: 'když účinek dopadne na tebe',
  searchRadius: 'Poloměr hledání v políčkách (hledání a chůze)',
  noticeChance: 'Šance na skryté políčko při chůzi oproti stavu bez prstenu',
  herbalism:
    'Šance při každém sešlápnutí vysoké trávy. Prsten se zápornou úrovní zastaví obojí padání, ať je prokletý, nebo ne; prokletý prsten s kladnou úrovní je stále zvyšuje. Některé výzvy padání úplně zastaví.',
  grassWall: 'Políčka vysoké trávy: zásah do dlouhé zdi',
  grassTarget: 'Políčka vysoké trávy: zásah tvora na volném prostranství',
  selfZap:
    'Když zamíříš na zeď nebo cokoli jiného, kam se nedá vejít, přímo vedle sebe (ne na zavřené dveře), výboj se zastaví na tobě. U každé hůlky je napsáno, co to udělá.',
  selfHit: 'Míření na sousední zeď: zasáhne tě to.',
  selfLightning: 'Míření na sousední zeď: blesk tě zasáhne a může od tebe přeskočit dál.',
  selfAvalanche: 'Míření na sousední zeď: kameny spadnou kolem tebe a zasáhnou tě.',
  selfRegrowth:
    'Míření na sousední zeď: stojíš-li na podlaze nebo trávě, vyroste pod tebou vysoká tráva a uvězní tě.',
  selfTeleport: 'Míření na sousední zeď: přenese tě to na náhodné místo.',
  selfAmok: 'Míření na sousední zeď: získáš efekt {vertigo} (ne Amok) na {turns}.',
  selfFlock: 'Míření na sousední zeď: ovce se objeví kolem tebe.',
  selfBlink: 'Míření na sousední zeď: zůstaneš, kde jsi.',
  selfNothing: 'Míření na sousední zeď: nic se nestane, ale nabití se spotřebuje.',
  teleport: 'Vylepšení nemění, co teleportace dělá.',
  wandBreak:
    'Opotřebovávají se jen vylepšené hůlky. Rozbitá hůlka si ponechá nejvyšší počet nabití, ale účinky, poškození zblízka a rychlost nabíjení u mága klesnou na +{base}; dosah předmětu {wand} zůstává.',
  zapTime:
    'Použití hůlky trvá {turns}, i když už nemá nabití (pak se nic nestane). Výboj přelétne prázdné políčko a letí, dokud nenarazí na zeď nebo na něco, co brání ve výhledu, například na zavřené dveře nebo vysokou trávu. Tvorové v cestě ho zastaví, výjimkou je {through}.',
  merge:
    'Sloučit: u dvou hůlek stejného druhu se ta, u které zvolíš Sloučit, spotřebuje a ta, kterou vybereš potom, dostane vyšší z obou úrovní plus jednu. Zbylá nabití spotřebované hůlky propadnou. Trvá to {turns}.',
  battlemageRule:
    '{name} při zásahu hůlkou nejprve získá jedno nabití (pokud zásah působí poškození a hůlka není plná) a potom přidá poškození rovné současnému počtu nabití, takže když zásah pohltí zbroj a žádné nabití není, nepřidá se nic. U plné hůlky se poškození navíc uplatní také a hůlka se trochu opotřebí. Nejvyšší poškození navíc se rovná největšímu počtu nabití, takže je vyšší u předmětu {wand}.',
  regrowth:
    'Holá podlaha po cestě se změní v trávu. Z místa, kde výboj skončí, se šíří vysoká tráva, pokud je to políčko podlaha nebo tráva, a kdo v ní stojí, získá efekt {roots}. Kolik jí vyroste, závisí na zdech okolo.',
  avalanche:
    'Kameny spadnou tam, kde výboj skončí, a zraní tvory v této oblasti, i tebe. Kdo přežije, může být paralyzovaný na {turns}; další poškození to může ukončit dřív. Poškození i šance na paralýzu klesají se vzdáleností od středu. Všechny pasti v oblasti se spustí a vysoká tráva se pošlape.',
  blink:
    'Dostaneš se tak daleko jako výboj, nejvýše na vzdálenost uvedenou níže. Stojí-li v cestě tvor, zastavíš se vedle něj. Přistání může spustit past nebo tě shodit do propasti.',
  reach:
    'Na políčkách po cestě se spustí pasti, pošlape vysoká tráva a otevřené dveře se zavřou. První potkaný tvor si s tebou vymění místo. První hromádka předmětů výboj zastaví: volné předměty přiletí k tobě; truhly, hrobky a pozůstatky se otevřou na dálku; zboží na prodej, zamčené a krystalové truhly zůstanou netknuté.',
  satiety:
    'Na +{stop} přestane hlad růst; když se úrovně sečtou nad tuto hodnotu, zase klesá. Jakmile už hladovíš, prsten nedělá nic.',
  gasElectric: 'toxický plyn, bleskové pasti',
  ringShare:
    '{haggler} a {thorns} se nikdy neobjeví náhodně. Ostatní prsteny (celkem {count}) tvoří každý {share} náhodných prstenů.',
  ringLevels:
    'Náhodně nalezený prsten je {goodLevels} ({good}), nebo je prokletý na {badLevels} ({bad}). {haggler} a {thorns} mají vždy +{fixed}. Odměna za úkol, který zadává {imp}, je vyšší, ale prokletá. Prokletý prsten nejde sundat, dokud prokletí neodstraníš, například předmětem {scroll}. Nasazení prstenu trvá {turns}.',
  wandmakerWand: 'Hůlky, které dává {wandmaker}, mají o jednu úroveň víc než náhodné.',
  cursedPrice:
    'Ceny pro záporné úrovně platí pro prokletý prsten; po odstranění prokletí se prodají za {list}.',
  accuracyNote: 'Číslo násobí tvou hodnotu přesnosti, ne šanci na zásah: viz {page}.',
  evasionNote: 'Číslo násobí tvou hodnotu vyhýbání, ne šanci na úhyb: viz {page}.',
  thorns:
    'Odrážejí se jen běžné útoky: náhodná část poškození, které zbude po tvé zbroji, u zásahu za {amount} je to {damage}. Neodráží se blesk na dálku (útočník: {shaman}), stínová střela (útočník: {warlock}), pohled (útočník: {eye}) ani útok na dálku (útočník: {fist}). Nejde vylepšit a nikdy se nerozbije.',
  shopkeeper:
    '{shopkeeper} odejde, jakmile ho zasáhne poškození nebo efekt, takže pozor na hůlky, které zasahují více tvorů.',
  effectNote: '{ring} mění sílu účinků hůlek, kromě teleportace.',
  poison: 'Otrava působí poškození každý tah, s blížícím se koncem menší.',
  higher: 'Na +{level}:',
  tableTop: 'Tabulky končí na +{shown}; vyšší úrovně se dál řídí stejným pravidlem.',
  onlyFirst:
    'Dva stejné prsteny se nesčítají u těchto: {power}, {elements} a {herbalism}. Účinkuje jen jeden, obvykle ten nasazený jako první. Když se vylepší nebo rozbije, převezme to druhý.',
  teleportFails: 'Na těchto podlažích ({floors}) a na posledním podlaží se nic neteleportuje.',
  startsWith: '{hero} s jedním začíná.',
  startsOnly: '{hero} s jedním začíná; náhodně se nikdy neobjeví.',
  foundRange: 'asi {min}–{max} %, z toho asi {vault} % v místnosti {room}',
  foundSame: 'asi {max} %, z toho asi {vault} % v místnosti {room}',
  meatOnly: 'jen z: {meat}',
} satisfies WikiTranslation<typeof en>;
