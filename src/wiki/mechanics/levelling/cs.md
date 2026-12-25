<!-- en: 845a82434625 -->
## Zkušenosti a úroveň hrdiny {#hero-levels}

Postup z úrovně L na další vyžaduje {xp.base} + {xp.step} × L bodů zkušeností: na začátku {xp.first}. Přebytečné zkušenosti se přenášejí dál. {experiencePotion} dá přesně tolik, kolik chybí do další úrovně. Při oživení, které zajistí {ankh}, propadnou zkušenosti nasbírané k další úrovni. Tabulka uvádí jen některé úrovně; ostatní vyplývají ze vzorce.

{table.xp}

Každá úroveň dává +{gain.health} k maximálnímu zdraví (a o tolik uzdraví), +{gain.attack} k přesnosti a +{gain.defense} k vyhýbání. Hrdina začíná s přesností {start.attack} a vyhýbáním {start.defense}. Úrovně sílu nepřidávají.

Počáteční zdraví závisí na povolání: viz [hrdinové](page:heroes#compare).

## Jak si všimnout skrytých věcí {#noticing}

Při chůzi si hrdina může všimnout skrytých dveří nebo pasti poblíž. Šance pro každé skryté políčko roste do úrovně {awareness.last} a pak už se nemění. Záměrné hledání vždy najde to, co je skryté hned vedle tebe.

Po načtení uložené hry se tato šance počítá, jako by hrdina měl úroveň {awareness.first}. Napraví ji, až když hrdina později postoupí na další úroveň, která je nejvýš {awareness.last}, takže od úrovně {awareness.last} výš zůstává na počáteční hodnotě.

{table.awareness}

## Zkušenosti za nepřátele {#monster-experience}

Nepřítel dává zkušenosti, jen dokud úroveň hrdiny není nad jeho limitem. Dostaneš je, ať nepřítele zabiješ ty, nebo něco jiného. Náhodná kořist padá dál, dokud je hrdina nejvýš o {loot.margin} úrovně nad tímto limitem, a dál už ne; porovnává se úroveň po získání zkušeností za tohoto nepřítele.

{table.mobs}

Nepřítel {mimic} je tím silnější, čím hlubší je podlaží, a dává víc zkušeností:

{table.mimic}

Žádné zkušenosti: {none}.

## Specializace {#subclasses}

Specializaci získáš, když přečteš předmět {tomeItem}; upouští ho boss {tengu} na {tome.depth}. podlaží. Jak knihu získat a co dělá každá z osmi specializací: viz [hrdinové](page:heroes#subclasses).

## Vylepšování předmětů {#upgrading}

{upgradeScroll} funguje na zbraně, zbroj, hůlky a prsteny. Vylepšit se nedají: {notUpgradable}, ani vrhací zbraně kromě bumerangu. Vylepšení také odstraní prokletí, obnoví výdrž a ukáže, že předmět není prokletý. Úroveň neidentifikovaného předmětu neodhalí. Na rozbitém předmětu svitek jen opraví předmět a odstraní prokletí, úroveň nepřidá.

{table.upgrade}

Další způsoby, jak přidat úroveň:

- Po splnění úkolu postava {blacksmith} jednou provede překování: dej dva předměty stejného druhu, oba identifikované, žádný prokletý ani s úrovní pod nulou. Ten s vyšší úrovní se vylepší a druhý se zničí.
- Vylepšený {shortSword} se dá překovat: spotřebuje se a jiná zbraň na blízko (ne {boomerang}) se vylepší. Děláš to po dobu {reforge.turns} tahů.
- Hůlku lze sloučit, když neseš víc než jednu stejného druhu. Není potřeba úkol ani identifikace. Hůlka, ze které slučuješ, zmizí; vybraná zůstane, o úroveň výš než vyšší z obou. Děláš to po dobu {merge.turns} tahů. Úroveň výsledku se ukáže, jen když byly známé obě úrovně.
- Vylepšený předmět {magicMissile} se dá odčarovat: zmizí a jiná hůlka, kterou vybereš, se vylepší. Děláš to po dobu {disenchant.turns} tahů.

## Ztráta očarování {#enchantment-loss}

Vylepšení očarované zbraně nebo zbroje s runou může očarování nebo runu odstranit. Pro úroveň L před vylepšením je šance (L − {loss.one}) / L. Na úrovni {loss.one} a nižší se to nikdy nestane. Úrovně nad tabulkou se řídí stejným pravidlem. Při překování, které spotřebuje {shortSword}, očarování vždy zůstane; při překování, které provádí {blacksmith}, se může ztratit jako při každém jiném vylepšení. {enchantScroll} funguje jen na zbraně na blízko, {boomerang} a zbroj: dá nové očarování nebo runu a úroveň nemění.

{table.loss}

## Výdrž {#durability}

Opotřebovávají se jen vylepšené předměty. Zbraň ztrácí jedno použití za zásah, zbroj za každý obdržený zásah, hůlka za každé použití a prsten za každý nošený tah. Jakmile znáš úroveň předmětu, dostaneš varování, když se má brzy rozbít a když se rozbije; předmět s neznámou úrovní nevaruje vůbec. Dokud se neopraví, má rozbitá zbraň, zbroj nebo hůlka účinek jako bez vylepšení, ale potřebná síla a nejvyšší nabití hůlky zůstávají jako po vylepšení; rozbitý prsten funguje jako prsten úrovně jedna. {upgradeScroll} opraví kterýkoli z nich. {enchantScroll} opraví zbraně na blízko, {boomerang} a zbroj. {weightstone} opraví zbraň na blízko nebo {boomerang}, a musíš zvolit jiné vyvážení, než je to současné. Každá další úroveň se rozbije dřív o stejný počet použití, až po minimum dosažené na úrovni +{durability.floor}. Použití do rozbití:

{table.durability}

## Prokletí: jak sundat prokleté vybavení {#curses}

Prokletou zbraň, zbroj nebo prsten po nasazení nelze sundat. Jak prokletí odstranit:

- Přečti {removeCurse}. Působí na všechno, co máš na sobě, a na předměty v batohu, ale ne na předměty v jiných brašnách.
- Vylepši předmět. Každé vylepšení odstraní jeho prokletí: {upgradeScroll}, překování, které spotřebuje {shortSword}, sloučení nebo odčarování, které spotřebuje předmět {magicMissile}.
- Použij {enchantScroll} na zbraň na blízko, {boomerang} nebo zbroj.
- Pomůže {wellOfHealth}, když se z ní napiješ, nebo oživení, které zajistí {ankh}: obojí uvolní všechno, co máš na sobě.
