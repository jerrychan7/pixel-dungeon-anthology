<!-- en: 8a37b421b978 -->
## Pořadí jednoho útoku {#attack-order}

Útoky zblízka i vrhací zbraní probíhají takto:

- Hodí se na zásah. Minutím útok končí.
- Hodí se zbroj cíle: kolik tentokrát pohltí.
- Hodí se poškození útočníka a odečte se pohlcená část, nejméně na nulu.
- Útočníkovy přídavky: očarování zbraně, poškození z komba (specializace {gladiator}), nabití hůlky (specializace {battlemageName}) a podobně.
- Efekty cíle: dodatečné poškození nepříteli, který si útočníka nevšiml (specializace {assassinName}); když je zasažen hrdina, {ringThorns}, {earthroot} a runa na zbroji.
- Odolnost nebo imunita vůči tomuto zdroji poškození sníží a potom se ubere zdraví.

Hůlky na zásah neházejí a zbroj jejich poškození nesnižuje.

## Jestli zasáhneš {#hit-chance}

Každá strana si vybere náhodné číslo mezi nulou a svou přesností (nebo vyhýbáním). Útok zasáhne, pokud útočníkovo číslo není menší než obráncovo.

| Vyhýbání v poměru k přesnosti | Běžný útok | Magický útok |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Vzorec, kde A je přesnost a D vyhýbání:

- Když je A aspoň D, šance na zásah je 1 − D ÷ (2 × A). Například přesnost {ex.hit.attack} proti vyhýbání {ex.hit.defense} zasáhne s šancí {ex.hit.chance}.
- Když je A menší než D, šance na zásah je A ÷ (2 × D). Například přesnost {ex.hit.attack} proti vyhýbání {ex.miss.defense} dává {ex.miss.chance}; jako magický útok {ex.miss.magic}.

Magické útoky nepřátel mají číslo útočníka {magicFactor}: pohled nepřítele {eye} (i když stojí hned vedle) a také tyto útoky na dálku: blesk (nepřítel {shaman}), stínová střela (nepřítel {warlock}) a útok nepřítele {burningFist} (tito tři hned vedle útočí běžně). Zbroj magické útoky nesnižuje a {ringThorns}, {earthroot} ani runy na zbroji na ně nepůsobí.

Šance, že zasáhneš jednotlivé nepřátele a že oni zasáhnou tebe, najdeš na [stránce nepřátel](page:monsters).

## Útoky ze zálohy {#surprise}

Pokud si tě nepřítel ve svém posledním tahu nevšiml, jeho vyhýbání se počítá jako nula a vždy zasáhneš. Platí to pro spící nepřátele, pro nepřátele, kteří tě neviděli za dveřmi nebo za rohem, i pro útoky, když máš efekt {invisibility}. Zásah nezpůsobí, že si tě všimne okamžitě: nejdřív musí přijít na tah. Nulové vyhýbání má i nepřítel s efektem {paralysis} nebo {frost}. Nepřátelé {mimic} a {wraith} si tě všimnou, hned jak se objeví.

Specializace {assassinName} působí dodatečné poškození nepříteli, který si hrdiny nevšiml. Poškozením se tu myslí to, co zbude po zbroji a útočníkových přídavcích. Dodatek je číslo od jedné do hodnoty o jednu menší než toto poškození, například {assassin.extra} při poškození {assassin.damage}; při velmi malém poškození je to {assassin.small}, i když zbroj pohltila všechno. Dodatek nedostávají: {exempt}.

Nepřítel {yog} se vždy počítá, jako by si tě nevšiml: každý útok na něj zasáhne.

## Tvoje přesnost a vyhýbání {#accuracy-evasion}

Hrdina na úrovni jedna má přesnost {hero.accuracy} a vyhýbání {hero.evasion} a s každou úrovní získává {level.accuracy} a {level.evasion}. Například přesnost na úrovni {ex.level} je {ex.levelAccuracy}.

Nejdřív se přičítá: hrdina {rogue} ve zbroji s přebytečnou silou dostane za každý bod navíc vyhýbání {rogueEvasion}. Potom se vynásobí tímto a zaokrouhlí dolů:

- Každá úroveň předmětu {ringAccuracy}: přesnost {ring.accuracy}. Každá úroveň předmětu {ringEvasion}: vyhýbání {ring.evasion}. Úrovně se násobí mezi sebou, například prsten přesnosti +{ex.ringLevel} dává {ex.ringTwice}.
- Vlastní přesnost každé zbraně najdeš na [stránce zbraní](page:weapons). U zbraně vyvážené na přesnost (předmět {weightstone}) se přesnost násobí ještě jednou: {imbue.accuracy}.
- Házení na nepřítele hned vedle: přesnost {adjacentThrow}.
- Když hází hrdina {warrior}, potřebná síla se pro přesnost počítá vyšší o {warrior.throw}. Když hází hrdina {huntress}, pro přesnost a rychlost se počítá nižší o {huntress.throw}.
- Když máš efekt {paralysis}: vyhýbání {paralysed}.
- Specializace {freerunnerName}, která nehladoví, má dost síly na nošenou zbroj a právě provádí nějakou činnost, například se pohybuje: vyhýbání {freerunner.evasion}.

Příklady výpočtu:

- Hrdina na úrovni {ex.level} a s prstenem přesnosti +{ex.ringLevel} má přesnost {ex.ringAccuracy}.
- Hrdina {rogue} na úrovni jedna s přebytečnou silou {ex.rogueSpare} ve zbroji a s prstenem vyhýbání na úrovni jedna má vyhýbání {ex.rogueEvasion}.

## Zbroj {#armor}

Pokaždé, když tě něco zasáhne, zbroj pohltí celé číslo od nuly do své hodnoty zbroje, všechna se stejnou šancí. Hodnota zbroje = stupeň × ({armor.tier} + úroveň vylepšení, plus {armor.glyph} s runou). Například {plate} +{ex.plate.level} s runou, stupeň {ex.plate.tier}, má hodnotu zbroje {ex.plate.value}. Rozbitá zbroj se počítá jako nevylepšená. Efekt {barkskin} se k hodnotě zbroje přičítá.

Zbroj nepřátel se hází stejně. Útoky vrhací zbraní, které provádí specializace {sniper}, zbroj cíle ignorují.

Zbroj nepohlcuje poškození, které není zásahem: plyny, hoření, otravu, hlad a podobně. Tři výjimky hodnotu zbroje také používají:

- Chňapající past: síla krvácení se sníží o číslo od nuly do poloviny hodnoty zbroje.
- Výbuch předmětu {bomb}: poškození se sníží o číslo od nuly až po hodnotu zbroje, té ale nikdy nedosáhne.
- Výbuch umírajícího nepřítele {skeleton}: poškození se sníží o číslo od nuly do poloviny hodnoty zbroje.

## Tvé poškození {#damage}

- Beze zbraně: vždy {unarmed.weak}, dokud je síla nejvýš {unarmed.threshold}; při síle {unarmed.strength} je to {unarmed.strong}.
- Se zbraní: mezi nejmenším a největším poškozením zbraně, prostřední hodnoty padají častěji než krajní. Viz [stránka zbraní](page:weapons).
- Když máš víc síly, než zbraň potřebuje, přičte se číslo od nuly do počtu přebytečných bodů. Hrdina {huntress} to dostává jen při házení, ostatní povolání jen zblízka.
- Při efektu {fury} se hozené poškození násobí {fury.factor} (zaokrouhleno dolů) a zbroj se odečítá až potom. Například hod {ex.rolled} proti pohlceným {ex.blocked} dá běžně {ex.plain} a v tomto stavu {ex.furious}. Specializace {berserkerName} do tohoto stavu přejde, když z jakéhokoli důvodu přijde o zdraví a zbude jí {fury.health} maximálního zdraví nebo méně; skončí, když je zdraví zase nad touto hranicí.
- Specializace {battlemageName}, která zasáhne hůlkou, přičte aktuální nabití hůlky. Když zásah způsobí poškození a hůlka není plná, nejdřív se obnoví jedno nabití; plná hůlka místo toho ztratí víc výdrže. Například plná {missileWand} s nabitím {mage.charges} přičte {mage.extra}.
- Specializace {gladiator}, která opakovaně zasahuje zbraní na blízko, působí dodatečné poškození: viz tabulka komba níže.

### Tabulka komba {#combo}

Specializace {gladiator}, která opakovaně zasahuje zbraní na blízko, dostává dodatečné poškození od zásahu číslo {combo.from}. Pokud doba do dalšího zásahu přesáhne počet tahů v tabulce, počítá se znovu od začátku.

| Zásah | Navíc | Nejvýš tahů do dalšího |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Každý další zásah potom přidá o {combo.step} víc a dovolí o {combo.shrink} tahu méně. Například poškození {ex.combo.damage} při zásahu číslo {combo.last} přidá {ex.combo.extra}. Při jednom zásahu za tah řetěz končí zásahem číslo {combo.last}; se zbraněmi, které potřebují víc než {combo.window1} tahu na zásah, kombo nevznikne.

## Nedostatek síly {#low-strength}

Spočítej, o kolik bodů požadavek předmětu převyšuje tvou sílu; každý bod se násobí s předchozími. Zbraň a zbroj se počítají zvlášť.

| Chybějící body | Zbraň: zbylá přesnost | Zbraň: doba útoku |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Chybějící body | Zbroj: zbylé vyhýbání | Zbroj: doba chůze |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Například hrdina na úrovni jedna, kterému chybí dva body, má přesnost {ex.shortAccuracy}. Nedostatek síly nesnižuje poškození zbraně ani hodnotu zbroje.

## Rychlost útoku {#attack-speed}

Útok trvá tolik, kolik je vlastní doba zbraně (beze zbraně jeden tah, viz [stránka zbraní](page:weapons)), vynásobená tímto:

- Postih za nedostatek síly uvedený výše.
- Zbraň vyvážená na rychlost: {imbue.speed}.
- Pro specializaci {berserkerName}, když je na osmi políčkách kolem aspoň {berserker.from} tvorů: každý z nich ubere {berserker.share} z doby útoku zblízka, přítel i nepřítel. Se dvěma je doba {berserker.two}, s obsazenými všemi osmi políčky {berserker.eight}.
- Každá úroveň předmětu {ringHaste} zrychlí všechno, co děláš: {ring.haste}.
- Když máš efekt {slowName}, doba se násobí (1 + zbývající tahy ÷ {slow.divisor}): {slow.factor} při zbývajících {slow.turns} tazích, {slow.halfFactor} při zbývajících {slow.half}.
- Zásah vrhací zbraní, který provede specializace {sniper} nebo {battlemageName}, označí cíl značkou; další hod na něj trvá {sniperMark} té doby. Značka vydrží jen {markLasts} obvyklé doby útoku zbraně, takže házej hned znovu.

Například zbraň {spear} potřebuje s dostatečnou silou {ex.spear.fit} tahu na zásah a s jedním chybějícím bodem {ex.spear.short} tahu.

Efekt {crippleName} ovlivňuje jen chůzi (doba {cripple}), ne útok. Specializace {freerunnerName}, která nehladoví a má dost síly na nošenou zbroj, běhá rychlostí {freerunner.speed}.
