<!-- en: 32f80fce0698 -->

## Co działa na bossów {#what-works}

Tabela porównuje tylko paraliż, przerażenie, kołysankę, truciznę, ogień i toksyczny gaz; to, czego wiersz nie wymienia, działa.

{table.works}

Przerażenie sprawia, że te potwory przez pewien czas nie atakują: {actors.mobs.Goo}, {actors.mobs.Tengu}, {actors.mobs.King}. To okazja, żeby wypić miksturę. Kołysanka niewiele daje: gdy stoisz obok, szybko się budzą.

## {actors.mobs.Goo} {#goo}

{table.goo}

{rules}

- Gdy tylko boss się ruszy, schody w górę zostają zalane do czasu jego śmierci. W wodzie odzyskuje {goo.heal} pkt zdrowia na turę.
- Faza: przed atakiem może się wzdymać na czas {goo.pumpTurns} tur („!!!”); wzmocniony atak sięga do {goo.reach} pól.
- Jego trafienia mogą pokryć cię [mazią](entry:actors.buffs.Ooze).

{advice}

- Gdy boss śpi, najpierw rzuć w niego z dystansu: [nie może zrobić uniku, zanim cię zauważy](page:mechanics/combat#surprise). Jeśli nie nosisz przedmiotu {items.rings.RingOfShadows}, nie lewitujesz i nie masz niewidzialności, podejście zawsze go budzi.
- Gdy widzisz „!!!”, odsuń się tak, żeby dzieliły was co najmniej {goo.away} pola: [gdy tylko musi zrobić krok, wzmocniony atak przepada](entry:actors.mobs.Goo). Jeśli nie możesz odejść tak daleko, zostań i atakuj dalej.
- Zwab go na suchy grunt: [woda go leczy](entry:actors.mobs.Goo).
- Maź sama nie znika: wejdź do wody, żeby [ją zmyć](entry:actors.buffs.Ooze), a potem znów go odciągnij.
- {items.potions.PotionOfLiquidFlame} działa: [boss nie ma całkowitej odporności na ogień](entry:actors.mobs.Goo), ale [woda gasi ogień](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

{table.tengu}

{rules}

- Trafia z dowolnej odległości wzdłuż wolnej prostej linii; gdy cię widzi, ale nie może trafić, teleportuje się.
- Faza: od ataku numer {tengu.attacks}, jeśli stoisz obok, zamiast atakować teleportuje się dalej, po czym liczy od nowa. Każda teleportacja może zamienić podłogę areny w widoczne strzałkowe pułapki z trucizną. Pola przy ścianach nigdy się nie zmieniają.
- Drzwi areny są zamknięte na klucz; {items.keys.IronKey} leży w skrzyni w pomieszczeniu na zewnątrz.

{advice}

- Najpierw zdobądź klucz: [skrzynia z nim stoi w pomieszczeniu na zewnątrz](entry:items.keys.IronKey).
- Nie nadkładaj drogi, żeby omijać pułapki: [nowe są widoczne](entry:actors.mobs.Tengu), a gdy dotkniesz odległego pola, bohater sam je obchodzi; każdy dodatkowy krok to kolejny cios w ciebie.
- Jeśli walczysz tylko wręcz, po prostu podejdź: [odległość nie przeszkadza mu cię trafiać](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

{table.dm300}

{rules}

- W każdej turze wypuszcza toksyczny gaz tam, gdzie stoi.
- Faza: skały spadają tylko wtedy, gdy chodzi (mogą sparaliżować tego, kto stoi obok), a gdy boss wejdzie na nieaktywną pułapkę, naprawia się.
- Wejście zamyka się za tobą do czasu śmierci bossa.

{advice}

- Trzymaj się tuż przy nim i nie cofaj się: [gdy stoisz obok, nie chodzi](entry:actors.mobs.DM300); gdy się odsuniesz, idzie za tobą, zrzuca skały i się naprawia.
- Weź ze sobą coś do leczenia i pij na miejscu, zamiast odchodzić, żeby dojść do siebie: [w każdej turze wypuszcza więcej gazu](entry:actors.mobs.DM300).
- Gdy się zbliża, atakuj z dystansu, a potem walcz wręcz. [Paraliż działa](page:tactics/bosses#what-works): rzuć z daleka przedmiot {items.potions.PotionOfParalyticGas}, atakuj z dystansu, dopóki boss nie może się ruszyć, i nie wchodź w gaz.
- Nie używaj na nim przerażenia: odejdzie, a na nieaktywnej pułapce [się naprawi](entry:actors.mobs.DM300).
- Wypicie przedmiotu {items.potions.PotionOfPurity} [chroni przed toksycznym gazem i paraliżem](entry:actors.buffs.GasesImmunity) na czas {purity.turns} tur, co przydaje się, żeby dokończyć walkę z bliska.

## {actors.mobs.King} {#king}

{table.king}

{rules}

- Jego pancerz jest gruby. Gdy brakuje mu sług, zamiast atakować idzie do piedestału, żeby ich przyzwać (to {actors.mobs.King.Undead}); oba piedestały są używane na zmianę.
- Faza: im mniej ma zdrowia, tym więcej sług może istnieć naraz ([tabela](entry:actors.mobs.King)).

{advice}

- Gdy idzie do piedestału, nie atakuje, więc idź za nim i bij go: [gdy brakuje mu sług, idzie ich przyzwać](entry:actors.mobs.King).
- Nie pozbywaj się najpierw sług: [tylko przyzwie nowych](entry:actors.mobs.King).
- Jeśli masz różdżki, używaj ich: [dla różdżki nie ma rzutu na trafienie, a pancerz nie zmniejsza jej obrażeń](page:mechanics/combat#attack-order).
- Nie daj się otoczyć sługom: ich trafienia mogą [sparaliżować](entry:actors.mobs.King.Undead).
- Słudzy przeżywają króla i dalej atakują: możesz po prostu odejść, bo ich zabicie [nie daje doświadczenia](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

{table.yog}

{rules}

- Gdy odejdziesz od schodów, boss pojawia się z dwiema pięściami, a schody znikają. Sam nie rusza się ani nie atakuje.
- Faza: dopóki pięści żyją, otrzymuje dużo mniej obrażeń ([jaka część](entry:actors.mobs.Yog)). Gdy go zabijesz, pięści giną razem z nim.
- Trafienie go bronią białą lub bronią miotaną sprawia, że obok niego pojawia się {actors.mobs.Yog.Larva}.
- {actors.mobs.Yog.RottingFist} leczy się w wodzie; {actors.mobs.Yog.BurningFist} atakuje z dystansu i podpala otoczenie.

{advice}

- Zabij pięści przed ciałem: [ciosy w ciało, dopóki żyją, w większości się marnują](entry:actors.mobs.Yog).
- Na ciało używaj różdżek: [larwy powstają tylko od trafień bronią białą i miotaną](entry:actors.mobs.Yog.Larva).
- Wyciągnij potwora {actors.mobs.Yog.RottingFist} na suchy grunt: [woda go leczy](entry:actors.mobs.Yog.RottingFist).
- Jeśli masz różdżkę lub broń miotaną, walcz z dystansu z potworem {actors.mobs.Yog.BurningFist}: [jego atak z dystansu trwa dwa razy dłużej](entry:actors.mobs.Yog.BurningFist). Podchodzenie opłaca się tylko w bardzo ciężkiej zbroi.
- Woda nie pomaga, dopóki stoisz przy nim, bo w każdej turze znów podpala podłogę: odejdź, a potem [wejdź do wody](entry:actors.buffs.Burning).
- Nie wychodź w trakcie walki do ekranu tytułowego, żeby potem wczytać grę: [błąd zachowany z oryginału sprawia, że ciało staje się wytrzymalsze](entry:actors.mobs.Yog). Jeśli musisz przerwać, zamknij całą stronę i otwórz ją ponownie.
