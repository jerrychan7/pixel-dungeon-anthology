<!-- en: fc420acaa43c -->
## Co je zpočátku neznámé {#unknown}

Na této stránce identifikovat lektvar nebo svitek znamená zjistit, o který druh jde. Hůlka, prsten, zbraň nebo zbroj se počítá jako identifikovaná, jen když je známá i její úroveň a prokletí.

Každá nová hra zamíchá vzhled: barvy lektvarů, runy na svitcích, dřeva hůlek a kameny prstenů. Dokud druh neidentifikuješ, vidíš jen jeho vzhled. Jakmile zjistíš druh jednoho předmětu, znáš tento druh všude.

- Lektvary a svitky: o který druh jde.
- Hůlky a prsteny: o který druh jde a také úroveň, prokletí a (u hůlek) nabití toho jednoho předmětu.
- Zbraně a zbroj: úroveň a prokletí toho jednoho předmětu. Očarování nebo runa jsou v názvu vidět od začátku.
- Vždy známé: vrhací zbraně včetně předmětu {boomerang}, jídlo, semínka a klíče. {magicMissile} se vždy pozná jako tento druh hůlky.

{table.start}

Poslední neznámý druh se identifikuje sám: když znáš {potions.after} z {potions.kinds} druhů lektvarů, {scrolls.after} z {scrolls.kinds} druhů svitků, {wands.after} z {wands.kinds} druhů hůlek nebo {rings.after} z {rings.kinds} druhů prstenů.

## Lektvary {#potions}

Vypití jakéhokoli lektvaru ho identifikuje. Hodem se identifikují jen některé:

{table.throwing}

## Svitky {#scrolls}

Přečtení svitku ho identifikuje, s výjimkou předmětu {mirrorImage}, když není místo pro žádný obraz. Svitek, který po tobě chce výběr předmětu, se identifikuje hned po přečtení. Pokud se identifikoval právě tímto přečtením a nic nevybereš, hra se zeptá na potvrzení: svitek se pak spotřebuje, nebo se vrátíš k výběru. Pokud druh už znáš, zrušením se svitek vrátí do batohu.

## Hůlky {#wands}

- První použití hůlky ukáže, o který druh jde.
- Použití hůlky bez nabití ukáže také její úroveň.
- Po {wand.uses} použitích hůlky, která spotřebovala nabití, je o této hůlce známé všechno.

## Prsteny {#rings}

- Nasazení prstenu ukáže, jestli je prokletý.
- Zloděj pozná jeho druh hned.
- Po {ring.turns} tazích nošení je o tomto prstenu známé všechno.

## Zbraně a zbroj {#weapons-armor}

- Nasazení ukáže, jestli je předmět prokletý.
- Zbraň ukáže svou úroveň po {weapon.hits} úspěšných zásazích.
- Zbroj ukáže svou úroveň po {armor.hits} fyzických zásazích do tebe.

Počet patří k předmětu a zůstává, i když ho sundáš.

## Další způsoby {#other-ways}

- {identifyScroll} odhalí o jednom předmětu všechno.
- {wellOfAwareness} funguje jen jednou. Napití identifikuje všechno, co máš na sobě, a u toho, co neseš, ukáže jen prokletí. Když do ní předmět hodíš, identifikuje se místo toho tento předmět.
- {upgradeScroll} ukáže, že předmět není prokletý, ale ne jeho úroveň. Rozbitý předmět jen opraví a odstraní prokletí.
- Už identifikované: zbraně a zbroj prodávané v obchodech, odměny za úkoly, které dávají postavy {ghost}, {wandmaker} a {imp}, a zbraň, která padá z nepřítele {statue}.

## Úrovně nalezených předmětů {#found-levels}

Náhodně vytvořený předmět může mít úroveň vyšší nebo nižší, než je běžná. U zbraní, zbroje a prstenů přináší záporná úroveň z tohoto hodu prokletí. Hůlky nikdy nemají úroveň pod nulou. Zbraně a zbroj ležící v místnosti postavy {ratKing} mohou mít úroveň pod nulou bez prokletí. Náhodně upuštěné zbraně a zbroj vznikají ve dvojicích a zůstane ta, jejíž potřebná síla sedí lépe; tabulka udává šance pro jeden předmět. Předměty {haggler} a {thorns} se nikdy negenerují náhodně: padají z nepřátel ({thief}, {bandit} a {dm300}) a jeden z nich mohou obsahovat i kosterní pozůstatky dřívějšího hrdiny, pokud ho tento hrdina nosil; takový je prokletý. Jsou vždy +{ring.fixed} a po sebrání plně identifikované.

{table.found}

## Prokleté předměty: jak je sundat {#cursed}

Prokletou zbraň, zbroj nebo prsten nelze sundat. Jak se jich zbavit:

- Přečti {removeCurse}. Působí na všechno, co máš na sobě, a na předměty v batohu, ale ne na předměty v jiných brašnách.
- Vylepši předmět: {upgradeScroll}, zbraň vybraná při překování, které spotřebuje {shortSword}, hůlka, která zůstane po sloučení, nebo hůlka vybraná při odčarování, které spotřebuje předmět {magicMissile}.
- Použij {enchantScroll} na zbraň na blízko, {boomerang} nebo zbroj.
- Pomůže {wellOfHealth}, když se z ní napiješ, nebo oživení, které zajistí {ankh}: obojí uvolní to, co máš na sobě.

O prokletých předmětech:

- O prokletí se dozvíš, když si předmět nasadíš, nebo dřív díky identifikaci.
- Jakmile víš, že je prokletý, prodá se za polovinu. Nasazený ho prodat nelze. {blacksmith} ho odmítne.
- Vybavení ponechané v kosterních pozůstatcích dřívějšího hrdiny je prokleté, kromě vrhacích zbraní držených v ruce; {boomerang} je prokletý také. Jeho úroveň je neznámá a je nejvýš (podlaží − {bones.plus}) × {bones.times} ÷ {bones.per}, zaokrouhleno dolů, plus {bones.plus}. Otevřením pozůstatků s prokletým předmětem se na tomto políčku vyvolá nepřítel {wraith}; když je políčko obsazené (například na něm stojíš), ztratíš místo toho polovinu aktuálního zdraví, zaokrouhleno dolů.
- {imp} dává prsten, který je zároveň vylepšený i prokletý.

## Záporná úroveň {#negative-level}

Prokletí a záporná úroveň jsou dvě různé věci: předmět může mít jedno bez druhého. Každá úroveň pod nulou ruší jedno vylepšení.

- Zbraň {weapon.tier}. stupně: nejmenší poškození −{weapon.min}, největší −{weapon.max}, potřebná síla +{weapon.str}.
- Zbroj {armor.tier}. stupně: nejvíc pohlceného poškození −{armor.block}, nikdy méně než nic, potřebná síla +{armor.str}.
- Prsten: účinek se obrátí. {accuracyRing} o dvě úrovně pod nulou ti z přesnosti nechá {ring.accuracy}.
- Opotřebovávají se jen vylepšené předměty, takže tyto se nikdy nerozbijí.
