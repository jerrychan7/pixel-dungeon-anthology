import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Čtyři povolání',
  classColumn: 'Povolání',
  health: 'Zdraví',
  strength: 'Síla',
  weapon: 'Zbraň',
  carried: 'Dále ve výbavě',
  quickslot: 'Rychlá volba',
  known: 'Známé od začátku',
  unlock: 'Odemčení',
  none: 'nic',
  always: 'od začátku',
  unlockShort: 'po poražení: {boss}',
  quantity: '{item} × {n}',
  common:
    'Každé povolání navíc začíná s tímto: {armor} (nasazeno), {food} a {keyring}. Veškerá počáteční výbava je identifikovaná.',
  unlockHuntress:
    'Povolání {huntress} zůstává zamčené, dokud jednou nepadne boss {boss} ({depth}. podlaží), a to v jakékoli hře s jakýmkoli povoláním.',
  traits: 'Vlastnosti povolání',
  quoted: '„{text}“',
  warrior1: 'Síla je {str}; ostatní začínají se sílou {base}.',
  warrior2: '{sword} se dá překovat, viz {upgrading}.',
  warrior3:
    'Při hodu se přesnost počítá, jako by potřebná síla zbraně byla o {points} vyšší. Na poškození a dobu hodu to nemá vliv.',
  warrior4: 'Jakékoli jídlo navíc obnoví nejvýš {heal} zdraví.',
  warrior5: 'Od začátku znáš předmět {potion}.',
  mage1: '{wand} se dá odčarovat, viz {upgrading}.',
  mage2:
    'Mágovi se rychleji nabíjejí jen vylepšené hůlky: jedno nabití trvá tolik tahů, kolik je {base} děleno druhou odmocninou z čísla o jedna většího, než je úroveň hůlky. Hůlka bez vylepšení se nabíjí úplně stejně rychle jako komukoli jinému, včetně počáteční hůlky, i když text hry to neříká. Rozbitá hůlka se počítá jako nevylepšená.',
  chargeLevel: 'Úroveň hůlky',
  chargeMage: 'Mág: tahů na nabití',
  chargeOther: 'Ostatní',
  mage3:
    'Jakékoli jídlo obnoví {charge} nabití každé hůlce, kterou máš u sebe, ať nasazené, nebo v batohu.',
  mage4:
    'Jen mág si může nasadit hůlku jako zbraň. Nevyžaduje žádnou sílu; pro poškození zblízka viz {wands}.',
  mage5: 'Od začátku znáš předmět {scroll}.',
  rogue1: 'Od začátku máš nasazený počáteční prsten: {ring} +{level}.',
  rogue2: 'Nasazením prstenu neznámého druhu zjistíš jeho druh, ne úroveň.',
  rogue3:
    'Každý bod síly nad potřebnou sílu nasazené zbroje přidá {bonus} k vyhýbání. Platí to s jakoukoli zbrojí; u lehčí zbroje prostě zbývá víc přebytečné síly. Text hry mluví jen o lehké zbroji.',
  rogue4:
    'Šance, že si při chůzi všimneš skrytého políčka, je vyšší: {low} na úrovni {first} a {high} od úrovně {last}, zatímco ostatní povolání mají {otherLow} a {otherHigh}. Po nahrání uložené hry se počítá jako na úrovni {first}, viz {noticing}.',
  rogue5: 'Hlad roste jednou za {rogue} tahů místo jednou za {other}. Viz {hunger}.',
  rogue6: 'Od začátku znáš předmět {scroll}.',
  huntress1: 'Počáteční zdraví je {health} místo {base}.',
  huntress2:
    '{boomerang} se po hodu vrací a na rozdíl od ostatních vrhacích zbraní se dá vylepšit.',
  huntress3:
    'Přebytečná síla přidává poškození vrhacím zbraním, a ne zbraním na blízko, tedy naopak než u ostatních povolání. Při hodu se navíc přesnost i rychlost počítají, jako by potřebná síla zbraně byla o {points} nižší.',
  huntress4:
    'Kapička rosy vyléčí o {extra} víc: {near} na podlažích {first} až {every} a {far} od {from}. podlaží, kde ostatní dostanou {otherNear} a {otherFar}.',
  huntress5: 'Nepřátele ve vzdálenosti přesně {distance} políček vidíš i přes zdi.',
  throwEquip:
    'Vrhací zbraň si na místo pro zbraň mohou nasadit i povolání {rogue} a {huntress}, ostatní povolání ne.',
  armorTitle: 'Schopnost epické zbroje povolání',
  armorFrom: 'Schopnost patří k předmětu {armor}.',
  subclassTitle: 'Specializace a Kniha mistrovství',
  tomeWhere:
    'Specializaci získáš přečtením předmětu {tome}; každé povolání má na výběr ze dvou. Tento předmět po sobě nechává boss {tengu} na {depth}. podlaží, s výjimkou uvedenou níže.',
  tomeBadge: 'Prvním sebráním knihy získáš odznak mistrovství daného povolání.',
  choices: 'Specializace: {first}, {second}.',
  gladiator:
    'Počítají se jen zásahy zbraní na blízko (ne holýma rukama, hůlkou ani vrhací zbraní). Od zásahu číslo {from} v sérii přidá každý zásah podíl svého poškození po odečtení zbroje: nejdřív {bonus}, s každým dalším zásahem o {step} víc. Série se přeruší, pokud další zásah přijde pozdě. Viz {combo}.',
  berserkerFury:
    'Pokud po ztrátě zdraví zbývá nejvýš {share} z maxima, získáš efekt {fury}: poškození × {factor}, a to u zbraní na blízko, holých rukou i vrhacích zbraní, dokud nebude zdraví znovu nad {share}. Efekt získáš i tehdy, když si tuto specializaci vybereš se zdravím nejvýš {share}, nebo když tě na tuto hodnotu dostane zdraví zaplacené za hrdinský skok.',
  berserkerSpeed:
    'Když je počet tvorů na okolních políčkách aspoň {from}, přátele v to počítaje (text hry říká nepřátel), útoky zblízka jsou rychlejší: trvají o {two} kratší dobu při počtu {from}, o {each} méně za každého dalšího a o {eight} méně, když je obsazeno všech osm políček. Na házení to nemá vliv. Viz {speed}.',
  warlock:
    'Spouští se pokaždé, když získáš zkušenosti, i díky předmětu {experience}; text hry mluví o zabití nepřítele, ale zabití, které zkušenosti nedá, nic neudělá. Obnoví {min} zdraví na podlažích {first} až {every}, potom o {step} víc každých {every} podlaží, od {from}. podlaží {max}, a sníží hlad o {hunger} tahů.',
  battlemage:
    'Vyžaduje hůlku na místě zbraně. Zásah, který způsobí poškození, jí nejdřív obnoví {charge} nabití a potom přičte k poškození její aktuální počet nabití: od {empty} u prázdné hůlky po maximální počet nabití hůlky ({cap} u počáteční hůlky, po vylepšeních nejvýš {most}). Plná hůlka žádné nabití nezíská, a pokud je vylepšená, ztratí bod výdrže.',
  battlemageMark:
    'Hod, který zasáhne, navíc cíl označí značkou, stejně jako u specializace {sniper}.',
  assassin:
    'Útoky zblízka (i holýma rukama) a vrhací zbraně dávají dodatečné poškození nepříteli, který si tě nevšiml, a silnější zásah může přidat víc: zásah za {damage} například dostane navíc {min} až {max}. Použití hůlek bonus nemá a tito nepřátelé dodatečné poškození neutrpí: {exempt}. Viz {surprise}.',
  freerunnerSpeed:
    'Dokud nehladovíš a tvá síla stačí na zbroj, pohybuješ se {speed}× rychleji než normálně.',
  freerunnerEvasion:
    'Za stejných podmínek je vyhýbání × {evasion}, dokud někam jdeš, a to i cestou k útoku nebo k sebrání věci. Zásah chůzi zastaví a bonus zmizí, dokud znovu nevyrazíš. Když stojíš nebo útočíš z místa, bonus nemáš.',
  sniper:
    'Vrhací zbraně ignorují zbroj cíle. Hod, který zasáhne, cíl označí značkou na {mark}násobek obvyklé doby útoku zbraně; pokud další hod míří na označený cíl, trvá {half} obvyklé doby. Další hod na jakéhokoli tvora starou značku spotřebuje. Útoky zblízka, včetně spektrálních čepelí, nic nezískají.',
  wardenBark:
    'Vstup do vysoké trávy nebo na rostlinu dá efekt {barkskin} o síle třetiny maximálního zdraví (zaokrouhleno dolů); přidává se ke zbroji a každý tah klesne o jedna.',
  wardenLoot:
    'Kdykoli někdo nebo něco spustí rostlinu, může po ní zůstat semínko ({seed}) a kapička rosy ({dew}). Vysoká tráva nedává nic navíc.',
  allTitle: 'Společné pro všechny hrdiny',
  growth:
    'Každá úroveň zvyšuje maximální zdraví, přesnost a vyhýbání, sílu ne. O kolik a kolik zkušeností která úroveň stojí, viz {levels}.',
  cap: 'Nejvyšší úroveň neexistuje. Jakmile máš úroveň vyšší než {limit}, žádný nepřítel už nedá zkušenosti; předmět {experience} tě i potom posune o úroveň.',
  searching:
    'Hledání prohledá políčka do vzdálenosti {distance} a vždy najde, co je tam skryté. Když nic nenajde, trvá tolik tahů: {turns}. Když něco najde, může trvat tolik tahů: {long}; šance na to je {low} na úrovni {first} a {high} od úrovně {last} (pro povolání {rogue} {rogueLow} a {rogueHigh}). Předmět {ring} mění vzdálenost. Odhalování při chůzi: {noticing}.',
  regeneration:
    'Pokud nehladovíš, obnovuje se ti {health} zdraví v intervalu {turns} tahů. Viz {regen}.',
  strengthLinks: 'Síla: zvyšuje ji {potion}; viz {short} a {damage}.',
  lowStrength: 'nedostatek síly',
  spareStrength: 'tvé poškození',
  comboLink: 'tabulka komba',
  armorShared: 'Všechny schopnosti epické zbroje povolání',
  armorKit:
    'Epická zbroj se vyrábí předmětem {kit}, který nechává boss {king} na {depth}. podlaží.',
  upgradingSection: '„Vylepšování předmětů“',
  noticingSection: '„Odhalování skrytých věcí“',
  levelsSection: '„Zkušenosti a úroveň hrdiny“',
  wandsLink: 'stránka o hůlkách',
} as const satisfies WikiTranslation<typeof en>;
