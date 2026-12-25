import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Tato stránka ukazuje, jak se získává každý odznak.',
  spoilerChallenges: 'Tato stránka ukazuje, co mění každá výzva a jak se počítá skóre.',
  intro:
    'Každý získaný odznak zůstává pro všechny další hry. Počítadla většiny odznaků začínají v každé nové hře znovu od nuly.',
  listTitle: 'Jak seznam odznaků některé skrývá',
  listRule:
    'Seznam ve hře ukazuje jen nejlepší z každé sady: nejvyšší stupeň odstupňovaného odznaku; nejpozdější z odznaků za bosse; odznak za všechny čtyři příčiny smrti místo jednotlivých; odznak za všechny předměty místo čtyř odznaků za identifikaci; kterýkoli jiný odznak ze skupiny Vítězství místo prvního odznaku za Amulet; odznak za všechny specializace místo odznaku za všechna povolání. Skryté odznaky se stále počítají jako získané.',
  unlocks: 'Co odznaky odemykají',
  unlockNeeds: '{what}: vyžaduje {badge}',
  colon: ': ',
  unlockHuntress: 'povolání {name}',
  unlockTome:
    'Jakmile některé povolání sebere z podlahy předmět {tome} (počítá se i s plným batohem), jeho další hry začínají s jedním. Pokud pak dojdeš k bossovi {boss} bez vybrané specializace, druhý z něj nepadne.',
  run: 'jedna hra',
  across: 'napříč hrami',
  groupGrowth: 'Úroveň, síla, předměty',
  groupKills: 'Boj',
  groupBosses: 'Bossové',
  groupCollect: 'Sbírání a identifikace',
  groupDeaths: 'Smrti',
  groupVictory: 'Vítězství',
  groupGames: 'Počet her',
  level: 'Hrdina dosáhne úrovně uvedené níže.',
  strength:
    'Základní síla dosáhne hodnoty uvedené níže po vypití předmětu {a} nebo {b}. Oslabení ji pro tyto odznaky nesnižuje.',
  itemLevel:
    'Měj předmět, jehož úroveň znáš a který dosahuje úrovně uvedené níže. Kontroluje se, když ho sebereš, identifikuješ nebo vylepšíš.',
  monsters:
    'V jedné hře zemře tolik nepřátelských tvorů. Smrti v pastech nebo z jiných příčin se počítají, dokud žiješ.',
  piranhas: 'Počet zabitých v jedné hře: {n} × {piranha}.',
  night:
    'Nočních zabití v řadě: {n}. Podlaží se počítá jako noční, pokud na něj vstoupíš před {hour}. hodinou místního času; nové otevření uložené hry to posoudí znovu podle tehdejšího času. Zabití na podlaží, které se nepočítá jako noční, počítadlo vynuluje.',
  noKill:
    'Od prvního vstupu na některé podlaží do prvního vstupu na další hlubší nikde v kobce nezemře žádný nepřátelský tvor; odznak dostaneš, když sejdeš po schodech dolů. Příchod pádem nebo přechod z {shop}. podlaží na další ho hned nedá, ale dokud nedojdeš na nové hlubší podlaží, dá ho ještě výstup nahoru a další sestup po schodech. Podlaží s bossem se nepočítají. Zavření a nové otevření hry zruší jak už vzniklou příležitost, tak rozběhnutý úsek.',
  combo:
    'Dosáhni s povoláním {gladiator} komba o {n} zásazích zbraní na blízko. Holé ruce a vrhací zbraně se nepočítají.',
  grim: 'Zasáhni zbraní s očarováním {death} a zabij cíl jeho okamžitou smrtí.',
  rare: 'Zabij každého z těchto vzácných nepřátel aspoň jednou, v libovolných hrách. Ten, který spadne do propasti, se počítá do celkového počtu nepřátel, ale sem ne. Jsou to:',
  boss: 'Zabij bosse {boss} na {floor}.',
  bossClasses: 'Zabij bosse {boss} jednou s každým ze čtyř povolání.',
  bossSubclasses:
    'Zabij bosse {boss} jednou s každou z osmi specializací. Hrdina bez specializace se nepočítá.',
  gold: 'Seber v jedné hře celkem tolik zlata. Peníze z prodeje se počítají také a utrácením se součet nesnižuje.',
  food: 'V jedné hře jez tolikrát. Počítá se každý druh jídla.',
  cooked: 'V jedné hře tolikrát proměň semínka v alchymickém kotlíku v lektvar.',
  identified:
    'Znej v jedné hře {n} z {total} druhů; poslední se pak pozná automaticky. Druhy, které znáš od začátku, se počítají.',
  identifiedRings:
    'Znej v jedné hře libovolných {n} z {total} druhů, i když popis říká všechny. Druhy, které znáš od začátku, se počítají.',
  allItems:
    'Měj získané všechny čtyři odznaky za identifikaci uvedené výše, v libovolných hrách. Udělí se ve hře, ve které získáš jeden z nich a ostatní tři už máš.',
  bags: 'Získej v jedné hře všechny tyto brašny:',
  soldOn: 'obchod na podlažích {floors}',
  haggler:
    'Seber předmět {ring}. Nepatří mezi náhodně padající prsteny. Mohou ho obsahovat i pozůstatky dřívějšího hrdiny.',
  thorns:
    'Seber předmět {ring}. Nepatří mezi náhodně padající prsteny. Mohou ho obsahovat i pozůstatky dřívějšího hrdiny.',
  droppedBy: 'Kořist z nepřátel',
  deathNote:
    'Smrt se počítá, jen když hra opravdu skončí: oživení díky předmětu {ankh} se nepočítá, s výjimkou smrtí způsobených runou.',
  fire: 'Zemři na poškození typu {what}.',
  poison: 'Zemři na poškození typu {what}.',
  gas: 'Zemři v toxickém plynu. Jiné plyny se nepočítají.',
  hunger: 'Zemři hlady.',
  glyph: 'Zemři na poškození způsobené runou na vlastní zbroji: {list}.',
  fall: 'Zemři na poškození z pádu do propasti.',
  yasd: 'Zemři už někdy ohněm, otravou, toxickým plynem i hlady, v libovolných hrách.',
  victory: 'Seber předmět {amulet}. Nemusíš se dostat ven živě.',
  victoryClasses: 'Seber předmět {amulet} s každým ze čtyř povolání.',
  happyEnd: 'Vynes předmět {amulet} nahoru a odejdi z prvního podlaží.',
  champion:
    'Vyhraj s aspoň jednou zapnutou výzvou, buď odchodem z kobky, nebo ukončením hry u Amuletu.',
  games:
    'Dokonči celkem tolik her: počítá se každá smrt nebo výhra, která se zapíše do žebříčku. Opuštěné hry se nepočítají.',
  hidden: 'Skryté záznamy',
  hiddenText:
    'Některé podmínky se zaznamenávají bez vlastního odznaku: která povolání zabila prvního bosse, které specializace zabily třetího, která povolání sebrala Knihu mistrovství (na jiných stránkách zmíněný „odznak mistrovství“) nebo Amulet, kteří vzácní nepřátelé byli zabiti a které brašny máš v této hře.',
  threshold: 'Potřeba',
  comboTable: 'tabulka komba',
  unobtainable: 'Odznaky, které nejde získat',
  unobtainableText:
    'Tento odznak je v datech hry, ale nic ho neuděluje (funkce darů, ke které patřil, v této hře není):',
  challengesIntro:
    'Výzvy se odemknou, jakmile získáš odznak {badge}. Vybírají se před začátkem nové hry, v libovolné kombinaci. Během té hry je nejde změnit.',
  effectsOnRecords:
    'Vzorec skóre i pořadí v žebříčku výzvy neberou v úvahu, ale zlato, které nahradí zakázané předměty, se do skóre i do odznaků za zlato počítá. Odznaky se získávají jako obvykle, kromě těch uvedených u jednotlivých výzev; výhra navíc dá odznak {badge}.',
  goldTitle: 'Co znamená „nahrazeno zlatem“',
  goldRule:
    'Kdykoli by se zakázaný předmět měl ocitnout na podlaze – kořist na podlaží, zboží v obchodě, kořist z nepřátel, výsledek alchymie nebo něco, co položíš či co dopadne po hodu – promění se ve zlato v hodnotě jeho prodejní ceny (neidentifikovaný předmět se počítá za cenu neidentifikovaného). V obchodě se to zlato dá vzít zdarma. Předměty, které jdou přímo do batohu, se nemění.',
  replaced: 'Nahrazeno zlatem',
  blocks: 'Znemožní tyto odznaky',
  noFood: 'Počáteční jídlo zůstává.',
  noArmor:
    'Počáteční předmět {cloth} ti zůstane. Odměna ve zbroji, kterou dává postava {ghost}, je vždy {cloth} na úrovni {level}; s plným batohem dopadne na podlahu a promění se ve zlato. Epická zbroj (zbroj pro jedno povolání) se dá stále vyrobit, ale její prodejní cena je nula: jakmile se ocitne na podlaze (položená, hozená nebo sundaná s plným batohem), je ztracená.',
  noHealing:
    '{well} stále dokáže proměnit jiný lektvar v lektvar léčení. Ostatních způsobů léčení se to netýká. Odznak {badge} se dá stále získat: jakmile znáš ostatní druhy, lektvar léčení se pozná automaticky.',
  noHerbalism:
    'Pošlapaná vysoká tráva nedává semínka ani kapky rosy. Semínka z jiných zdrojů zůstávají. Povolání {warden} stále získává z trávy zdřevnatění.',
  swarm:
    'Když si spící nepřítel všimne svého cíle (obvykle tebe, případně zrcadlového odrazu), všichni ostatní nepřátelé na podlaží se svolají tam, kde ten cíl v tu chvíli je. {statue}, {yog}, kupci a další nepřátelsky nenaladění tvorové na svolání nereagují.',
  darkness:
    'Na podlažích níže je dohled kratší; ostatní podlaží se nemění a nemění se ani to, jak daleko vidí nepřátelé. Se světlem, které dává {torch}, i tak vidíš na vzdálenost {n} políček.',
  floorsHead: 'Podlaží',
  normalHead: 'Běžně',
  darkHead: 'S temnotou',
  noScrolls:
    '{upgrade} se dá stále najít a {wipe} to neovlivní. {well} promění {upgrade} v {enchant}. Svitky, které znáš od začátku, zůstávají známé.',
  rankings: 'Žebříček a skóre',
  scoreRule:
    'Skóre = (zlato sebrané ve hře + úroveň hrdiny × nejhlubší dosažené podlaží × {k}), při výhře vynásobené číslem {win}. Peníze z prodeje se počítají jako sebrané a utrácením se skóre nesnižuje.',
  rankingKept:
    'Žebříček uchovává tento počet her: {n}. Řadí je podle skóre. Poslední hra zůstane vždy, i s nízkým skóre.',
  identifiedWands:
    'Znej v jedné hře {n} z {total} druhů; poslední se pak pozná automaticky. Druhy, které znáš od začátku, se počítají. {wand} je známá vždy a mezi těchto {total} druhů nepatří.',
} satisfies WikiTranslation<typeof en>;
