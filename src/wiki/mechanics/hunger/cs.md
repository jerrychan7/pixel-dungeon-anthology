<!-- en: 861ac6730dc1 -->
## Jak roste hlad {#growth}

Každý hrdina má hodnotu hladu. Začíná na nule, každých {interval} tahů stoupne o {gain} a klesá, když hrdina jí.

| Fáze | Hodnota | V tahu | {rogue} |
|---|---|---|---|
| Hlad | {hungry} | {hungryAfter} | {rogue.hungry} |
| Hladovění | {starving} | {starvingAfter} | {rogue.starving} |

Pro povolání {rogue} stoupá jen každých {rogue.interval} tahů. Tabulka ukazuje tah, ve kterém nový hrdina dosáhne každé fáze. První nárůst přijde v nultém tahu; když se po snězení na nulu počítá znovu, trvá to nejvýš o jeden interval déle. Když máš efekt {shadows} (stojíš ve světle místnosti {garden} a nevidíš žádného nepřítele), interval je {shadows.interval} tahů místo {interval} ({rogue}: {shadows.rogue}).

## Co dělá každá fáze {#stages}

**Hlad**: zpráva a ikona, nic víc.

**Hladovění**:

- Každých {interval} tahů ({rogue}: {rogue.interval}) je {starve.chance} šance, že ztratíš {starve.damage} zdraví, což také přeruší to, co právě děláš. Hlady se dá umřít. Jediná výjimka: neublíží, když máš efekt {paralysis} a zbývá ti jen jedno zdraví. V průměru je to jedno zdraví zhruba za {starve.average} tahů (pro povolání {rogue} pomaleji).
- Zdraví se už neobnovuje a odpočinek do uzdravení se zastaví.
- Bonusy k vyhýbání a rychlosti, které má specializace {freerunner}, se ztrácejí.

## Regenerace {#regeneration}

Když nehladovíš a nemáš plné zdraví, obnoví se ti každých {regen.interval} tahů jedno zdraví. {ringMending} tento interval zkracuje; prsten se zápornou úrovní ho prodlužuje:

| Úroveň prstenu | Tahů na bod zdraví |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## Kolik které jídlo zasytí {#food}

Jíš po dobu {eat.turns} tahů. Tabulka ukazuje, o kolik klesne hodnota hladu. Pod nulu klesnout nemůže; zbytek přijde nazmar. Například když sníš jídlo {ration.name} při hodnotě {meal.before}, zůstane {meal.after}.

| Jídlo | Snížení hladu |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} šance na něco špatného ({burning}, {roots}, {poison} nebo {slowName}). Upečení nebo zmrazení to odstraní.
- {carpaccio.name}: {carpaccio.side} šance na něco dobrého ({invisibility}, {barkskin}, vyléčení efektů nebo uzdravení).
- Hrdina {warrior} si s každým jídlem obnoví až {warrior.heal} zdraví. Hrdina {mage} jídlem nabíjí hůlky.

## Co dalšího mění hlad {#other-changes}

- Napití ze studny zdraví: hlad klesne na nulu.
- Návrat k životu díky předmětu {ankh}: hlad začne znovu od nuly, ať tě zabilo cokoli.
- Když specializace {warlock} získá zkušenosti (za zabití nebo z lektvaru zkušeností): hlad klesne o {warlock.energy} a obnoví se zdraví (až {warlock.heal} na {warlock.depth}. podlaží, na hlubších podlažích víc).
- Cesta po schodech nahoru nebo dolů: hlad stoupne o {stairs}.
- Těžba temné zlaté rudy, když ji dělá {pickaxe}: stoupne o {pickaxeCost}.
- {metabolism} tě uzdraví svou runou: hlad stoupne o {metabolismCost}.

Poslední tři nepřidávají nic, jakmile hladovíš, a runa tehdy neléčí.

## {ringSatiety} {#ring-of-satiety}

Každý nárůst je {gain} minus úroveň prstenu a dva prsteny se sčítají. Například při prstenu +{satiety.example} je každý nárůst {satiety.exampleGain}. S prstenem se zápornou úrovní dostáváš hlad rychleji. Vyšší úrovně se řídí stejným pravidlem. Tabulka platí pro hrdiny jiné než {rogue}.

| Úroveň prstenu | Nárůst pokaždé | Hlad v tahu | Hladovění v tahu |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Kde se bere jídlo {#food-sources}

- Každý hrdina začíná s jedním jídlem {ration.name}.
- Na každém podlaží vznikne při jeho vytvoření jeden kus jídla ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), kromě těchto podlaží: {floors.none}.
- Sklady a místnosti s jámou mohou obsahovat další jídlo.
- Obchody na podlažích {shops.all} prodávají jídlo {overpriced.name}, v každém je ho {shops.rations}; všechno jejich zboží je na [stránce podlaží](page:floors). {shopFloor21}
- Někteří nepřátelé upouštějí jídlo: viz [stránka nepřátel](page:monsters).
- S výzvou „{noFood}“ se jídlo, které by leželo na zemi, změní ve zlato.
