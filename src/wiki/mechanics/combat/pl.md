<!-- en: 8a37b421b978 -->

## Kolejność w jednym ataku {#attack-order}

Ataki wręcz i rzuty przebiegają tak samo:

- Rzut na trafienie. Pudło kończy atak.
- Rzut na pancerz celu: ile tym razem pochłonie.
- Rzut na obrażenia atakującego i odjęcie pochłoniętej wartości, najniżej do zera.
- Dodatki atakującego: zaklęcie broni, dodatkowe obrażenia z serii ({gladiator}), ładunki różdżki ({battlemageName}) i tym podobne.
- Efekty po stronie celu: dodatkowe obrażenia, które {assassinName} zadaje potworowi, który jeszcze nie zauważył bohatera; gdy trafiony zostaje bohater, działają {ringThorns}, {earthroot} i glif zbroi.
- Częściowa odporność albo całkowita odporność na to źródło zmniejsza obrażenia, po czym cel traci zdrowie.

Dla różdżek nie ma rzutu na trafienie, a pancerz nie zmniejsza ich obrażeń.

## Czy trafisz {#hit-chance}

Każda strona losuje liczbę od zera do własnej celności (albo uniku). Atak trafia, jeśli liczba atakującego nie jest mniejsza od liczby obrońcy.

| Unik w porównaniu z celnością | Zwykły atak | Atak magiczny |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Wzór, gdzie A to celność, a D to unik:

- Gdy A wynosi co najmniej D, szansa trafienia to 1 − D ÷ (2 × A). Na przykład celność {ex.hit.attack} przeciw unikowi {ex.hit.defense} trafia z szansą {ex.hit.chance}.
- Gdy A jest mniejsze niż D, szansa trafienia to A ÷ (2 × D). Na przykład celność {ex.hit.attack} przeciw unikowi {ex.miss.defense} daje {ex.miss.chance}, a jako atak magiczny {ex.miss.magic}.

Przy atakach magicznych potworów liczba atakującego jest mnożona ({magicFactor}). Dotyczy to spojrzenia, którym atakuje {eye} (także z sąsiedniego pola), oraz ataków z dystansu: błyskawicy ({shaman}), cienistego pocisku ({warlock}) i ataku, który wykonuje {burningFist} (te trzy z sąsiedniego pola atakują zwyczajnie). Pancerz nie zmniejsza obrażeń od ataków magicznych, a {ringThorns}, {earthroot} i glify zbroi na nie nie działają.

Szanse, że trafisz każdego potwora i że on trafi ciebie, znajdziesz na [stronie potworów](page:monsters).

## Ataki z zaskoczenia {#surprise}

Jeśli potwór nie zauważył cię w swojej ostatniej turze, jego unik liczy się jako zero i zawsze trafiasz. Dotyczy to śpiących potworów, potworów, które nie mogły cię zobaczyć zza drzwi lub rogu, oraz ataków wykonanych, gdy działa na ciebie efekt {invisibility}. Samo trafienie nie sprawia, że potwór od razu cię zauważa: musi najpierw doczekać swojej tury. Potwór pod wpływem efektu {paralysis} lub {frost} też ma zerowy unik. Te potwory zauważają cię, gdy tylko się pojawią: {mimic}, {wraith}.

Gdy potwór nie zauważył bohatera, {assassinName} zadaje mu dodatkowe obrażenia. Obrażenia oznaczają tu to, co zostaje po odjęciu pancerza i doliczeniu dodatków atakującego. Dodatek to liczba od jednego do wartości o jeden mniejszej niż te obrażenia, na przykład {assassin.extra} przy obrażeniach {assassin.damage}; przy bardzo małych obrażeniach wynosi {assassin.small}, także wtedy, gdy pancerz pochłonął wszystko. Dodatku nie otrzymują: {exempt}.

Sam potwór {yog} zawsze liczy się jako ktoś, kto cię nie zauważył: każdy atak na niego trafia.

## Twoja celność i unik {#accuracy-evasion}

Bohater na pierwszym poziomie ma celność {hero.accuracy} i unik {hero.evasion}, a z każdym poziomem zyskuje odpowiednio {level.accuracy} i {level.evasion}. Na przykład celność na poziomie {ex.level} to {ex.levelAccuracy}.

Najpierw dodawanie: gdy {rogue} nosi zbroję i ma nadmiar siły, dostaje {rogueEvasion} uniku za każdy nadmiarowy punkt. Potem wynik mnoży się przez poniższe wartości i zaokrągla w dół:

- Za każdy poziom: {ringAccuracy} daje celność {ring.accuracy}, a {ringEvasion} daje unik {ring.evasion}. Poziomy mnożą się przez siebie, na przykład pierścień celności +{ex.ringLevel} to {ex.ringTwice}.
- Własną celność każdej broni podaje [strona broni](page:weapons). Jeśli broń została wyważona pod celność przedmiotem {weightstone}, celność mnoży się jeszcze raz: {imbue.accuracy}.
- Rzut w sąsiedniego wroga: celność {adjacentThrow}.
- Gdy rzuca {warrior}, przy liczeniu celności wymagana siła jest wyższa o {warrior.throw}. Gdy rzuca {huntress}, przy liczeniu celności i szybkości wymagana siła jest niższa o {huntress.throw}.
- Gdy działa na ciebie efekt {paralysis}: unik {paralysed}.
- Dla bohatera {freerunnerName} bez wygłodzenia, z siłą wystarczającą do noszonej zbroi i w trakcie czynności takiej jak ruch: unik {freerunner.evasion}.

Przykłady obliczeń:

- Bohater na poziomie {ex.level} z pierścieniem celności +{ex.ringLevel} ma celność {ex.ringAccuracy}.
- Gdy {rogue} na pierwszym poziomie ma w zbroi nadmiar siły równy {ex.rogueSpare} i nosi pierścień uników na pierwszym poziomie, jego unik to {ex.rogueEvasion}.

## Zbroja {#armor}

Przy każdym trafieniu w ciebie zbroja pochłania liczbę całkowitą od zera do swojej wartości pancerza, a każda z nich jest równie prawdopodobna. Wartość pancerza = klasa × ({armor.tier} + poziom ulepszenia, plus {armor.glyph} z glifem). Na przykład {plate} +{ex.plate.level} z glifem, klasa {ex.plate.tier}, ma wartość pancerza {ex.plate.value}. Zepsuta zbroja liczy się jako nieulepszona. Efekt {barkskin} dodaje się do wartości pancerza.

Pancerz potworów losuje się tak samo. Gdy rzuca {sniper}, pancerz celu nie działa.

Pancerz nie chroni przed obrażeniami, które nie są trafieniem: przed gazami, ogniem, trucizną, głodem i tym podobnymi. Trzy wyjątki też korzystają z wartości pancerza:

- Chwytająca pułapka: siła krwawienia zmniejsza się o liczbę od zera do połowy wartości pancerza.
- Wybuch, który powoduje {bomb}: obrażenia zmniejszają się o liczbę od zera do wartości pancerza, ale bez niej samej.
- Wybuch, z którym ginie {skeleton}: obrażenia zmniejszają się o liczbę od zera do połowy wartości pancerza.

## Twoje obrażenia {#damage}

- Bez broni: zawsze {unarmed.weak}, dopóki siła wynosi najwyżej {unarmed.threshold}; przy sile {unarmed.strength} jest to {unarmed.strong}.
- Z bronią: od minimalnych do maksymalnych obrażeń broni, przy czym wartości środkowe wypadają częściej niż skrajne. Zobacz [stronę broni](page:weapons).
- Gdy masz więcej siły, niż wymaga broń, dolicz liczbę od zera do nadmiaru siły. Gdy bohaterem jest {huntress}, działa to tylko przy rzutach, a u pozostałych klas tylko w walce wręcz.
- Pod wpływem efektu {fury} wylosowane obrażenia są mnożone ({fury.factor}, z zaokrągleniem w dół), a pancerz odejmuje się dopiero potem. Na przykład wylosowane {ex.rolled} przy pochłoniętych {ex.blocked} zadaje normalnie {ex.plain}, a w furii {ex.furious}. Bohater {berserkerName} wpada w furię, gdy z dowolnego powodu straci zdrowie i zostanie mu {fury.health} maksymalnego zdrowia lub mniej; furia mija, gdy zdrowie znów przekroczy ten próg.
- Gdy {battlemageName} trafia różdżką, dodaje jej aktualne ładunki. Jeśli trafienie zadaje obrażenia, a różdżka nie jest pełna, najpierw odzyskuje ona jeden ładunek; pełna różdżka traci zamiast tego dodatkową trwałość. Na przykład {missileWand} z pełnymi ładunkami ({mage.charges}) dodaje {mage.extra}.
- Gdy {gladiator} trafia raz za razem bronią białą, zadaje dodatkowe obrażenia: zobacz tabelę serii poniżej.

### Tabela serii {#combo}

Gdy {gladiator} trafia raz za razem bronią białą, od trafienia numer {combo.from} zadaje dodatkowe obrażenia. Jeśli czas do następnego trafienia przekroczy liczbę tur z tabeli, liczenie zaczyna się od nowa.

| Trafienie | Dodatek | Maks. tur do następnego |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Każde kolejne trafienie dodaje o {combo.step} więcej i skraca dozwolony czas o {combo.shrink} tury. Na przykład obrażenia {ex.combo.damage} przy trafieniu numer {combo.last} dodają {ex.combo.extra}. Przy jednym trafieniu na turę seria kończy się na trafieniu numer {combo.last}; bronią, która potrzebuje na trafienie więcej niż {combo.window1} tury, nie da się zrobić serii.

## Za mało siły {#low-strength}

Policz, o ile punktów wymagana siła przedmiotu przewyższa twoją siłę; każdy punkt mnoży się przez poprzednie. Broń i zbroję liczy się osobno.

| Brakujące punkty | Broń: pozostała celność | Broń: czas ataku |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Brakujące punkty | Zbroja: pozostały unik | Zbroja: czas chodzenia |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Na przykład bohater na pierwszym poziomie, któremu brakuje dwóch punktów siły, ma celność {ex.shortAccuracy}. Zbyt mała siła nie obniża obrażeń broni ani wartości pancerza.

## Szybkość ataku {#attack-speed}

Atak trwa tyle, ile wynosi własny czas broni (jedna tura bez broni, zobacz [stronę broni](page:weapons)), pomnożony przez:

- Karę za zbyt małą siłę opisaną wyżej.
- Broń wyważoną pod szybkość: {imbue.speed}.
- Gdy {berserkerName} ma na ośmiu polach wokół siebie co najmniej {berserker.from} istoty, każda z nich skraca czas ataku wręcz o {berserker.share}, i przyjaciel, i wróg. Przy dwóch czas wynosi {berserker.two}, przy wszystkich ośmiu polach zajętych {berserker.eight}.
- Każdy poziom, jaki ma {ringHaste}, sprawia, że wszystko robisz szybciej: {ring.haste}.
- Gdy działa na ciebie efekt {slowName}, czas mnoży się przez (1 + pozostałe tury ÷ {slow.divisor}): {slow.factor}, gdy pozostałych tur jest {slow.turns}, i {slow.halfFactor}, gdy jest ich {slow.half}.
- Trafienie rzutem, który wykonuje {sniper} lub {battlemageName}, oznacza cel; następny rzut w niego trwa krócej ({sniperMark}). Oznaczenie trwa tylko {markLasts} zwykłego czasu ataku tą bronią, więc rzuć ponownie od razu.

Na przykład {spear} potrzebuje na trafienie {ex.spear.fit} tury przy wystarczającej sile, a {ex.spear.short} tury, gdy brakuje jednego punktu.

Efekt {crippleName} wpływa tylko na chodzenie (czas {cripple}), nie na ataki. Bez wygłodzenia i z siłą wystarczającą do noszonej zbroi bohater {freerunnerName} biega szybciej: {freerunner.speed}.
