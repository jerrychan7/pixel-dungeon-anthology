<!-- en: 845a82434625 -->

## Doświadczenie i poziomy bohatera {#hero-levels}

Przejście z poziomu L na następny wymaga {xp.base} + {xp.step} × L punktów doświadczenia: na początku {xp.first}. Nadwyżka doświadczenia przechodzi dalej. {experiencePotion} daje dokładnie tyle, ile brakuje do następnego poziomu. Powrót do życia dzięki przedmiotowi {ankh} kasuje doświadczenie zebrane na następny poziom. Tabela pokazuje tylko niektóre poziomy; resztę wyznacza wzór.

{table.xp}

Każdy poziom daje +{gain.health} maksymalnego zdrowia (i przywraca tyle samo), +{gain.attack} celności i +{gain.defense} uniku. Bohater zaczyna z celnością {start.attack} i unikiem {start.defense}. Poziomy nie dają siły.

Zdrowie na początku zależy od klasy: zobacz [bohaterów](page:heroes#compare).

## Zauważanie ukrytych rzeczy {#noticing}

Gdy bohater chodzi, może zauważyć w pobliżu ukryte drzwi lub pułapkę. Szansa dla każdego ukrytego pola rośnie do poziomu {awareness.last}, a potem już się nie zmienia. Gdy szukasz celowo, zawsze znajdujesz to, co jest ukryte obok ciebie.

Po wczytaniu zapisanej gry ta szansa jest liczona tak, jakby bohater miał poziom {awareness.first}. Poprawia ją dopiero późniejsze zdobycie poziomu nie wyższego niż {awareness.last}, więc od poziomu {awareness.last} wzwyż zostaje przy wartości początkowej.

{table.awareness}

## Doświadczenie za potwory {#monster-experience}

Potwór daje doświadczenie tylko wtedy, gdy poziom bohatera nie przekracza limitu tego potwora. Dostajesz je niezależnie od tego, czy potwora zabijesz ty, czy coś innego. Losowe łupy wypadają nadal, dopóki bohater jest najwyżej o {loot.margin} poziomy powyżej tego limitu, a dalej już nie; porównywany jest poziom po otrzymaniu doświadczenia za tego potwora.

{table.mobs}

Na głębszych piętrach potwór {mimic} jest silniejszy i daje więcej doświadczenia:

{table.mimic}

Bez doświadczenia: {none}.

## Specjalizacje {#subclasses}

Przeczytanie przedmiotu {tomeItem} daje specjalizację; przedmiot ten upuszcza {tengu} na piętrze {tome.depth}. Jak zdobyć księgę i co daje każda z ośmiu specjalizacji: zobacz [bohaterów](page:heroes#subclasses).

## Ulepszanie przedmiotów {#upgrading}

{upgradeScroll} działa na broń, zbroje, różdżki i pierścienie. Tych przedmiotów nie da się ulepszyć: {notUpgradable}. Nie da się też ulepszyć broni miotanej innej niż bumerang. Ulepszenie zdejmuje też klątwę, przywraca trwałość i pokazuje, że przedmiot nie jest przeklęty. Nie ujawnia poziomu niezidentyfikowanego przedmiotu. Zepsuty przedmiot zwój tylko naprawia i zdejmuje z niego klątwę, bez dodawania poziomu.

{table.upgrade}

Inne sposoby na dodanie poziomu:

- Po wykonaniu zadania {blacksmith} może raz przekuć: daj dwa przedmioty tego samego rodzaju, oba zidentyfikowane, żaden nie może być przeklęty ani poniżej poziomu zero. Ten z wyższym poziomem zostaje ulepszony, a drugi zniszczony.
- Ulepszony przedmiot {shortSword} można zużyć na przekucie: znika, a inna broń biała (nie {boomerang}) zostaje ulepszona. Trwa to przez {reforge.turns} tur.
- Różdżkę można połączyć, gdy masz więcej niż jedną tego rodzaju. Nie trzeba zadania ani identyfikacji. Różdżka, z której zaczynasz łączenie, znika; wybrana zostaje i ma poziom o jeden wyższy niż wyższy z dwóch. Trwa to przez {merge.turns} tur. Poziom wyniku widać tylko wtedy, gdy oba poziomy były znane.
- Ulepszony przedmiot {magicMissile} można odczarować: znika, a inna wybrana różdżka zostaje ulepszona. Trwa to przez {disenchant.turns} tur.

## Utrata zaklęcia {#enchantment-loss}

Ulepszenie zaklętej broni lub zbroi z glifem może usunąć zaklęcie albo glif. Dla poziomu L przed ulepszeniem szansa wynosi (L − {loss.one}) / L. Nigdy nie dzieje się to na poziomie {loss.one} lub niższym. Poziomy wyższe niż w tabeli działają według tej samej zasady. Przekucie, w którym zużywasz {shortSword}, zawsze zachowuje zaklęcie; przy przekuciu, które wykonuje {blacksmith}, można je stracić jak przy każdym innym ulepszeniu. {enchantScroll} działa tylko na broń białą, przedmiot {boomerang} i zbroje: daje nowe zaklęcie lub glif bez zmiany poziomu.

{table.loss}

## Trwałość {#durability}

Zużywają się tylko ulepszone przedmioty. Broń traci jedno użycie przy każdym trafieniu, zbroja przy każdym otrzymanym ciosie, różdżka przy każdym strzale, a pierścień przy każdej turze noszenia. Gdy znasz poziom przedmiotu, dostajesz ostrzeżenie, gdy ma się zaraz zepsuć i gdy się psuje; przedmiot o nieznanym poziomie nie daje żadnego ostrzeżenia. Do czasu naprawy zepsuta broń, zbroja lub różdżka działa jak nieulepszona, choć wymagana siła i maksymalna liczba ładunków różdżki zostają takie jak po ulepszeniach; zepsuty pierścień działa jak pierścień na pierwszym poziomie. {upgradeScroll} naprawia każdy z tych przedmiotów. {enchantScroll} naprawia broń białą, przedmiot {boomerang} i zbroje. {weightstone} naprawia broń białą lub przedmiot {boomerang}, ale trzeba wybrać inne wyważenie niż obecne. Z każdym kolejnym poziomem przedmiot psuje się wcześniej o tę samą liczbę użyć, aż do minimum osiąganego na poziomie +{durability.floor}. Liczba użyć do zepsucia:

{table.durability}

## Klątwy: jak zdjąć przeklęte wyposażenie {#curses}

Przeklętej broni, zbroi ani pierścienia nie da się zdjąć po założeniu. Sposoby na zdjęcie klątwy:

- Przeczytaj {removeCurse}. Działa na wszystko, co masz na sobie, i na przedmioty w plecaku, ale nie na przedmioty w innych torbach.
- Ulepsz przedmiot. Każde ulepszenie zdejmuje z niego klątwę: {upgradeScroll}, przekucie, w którym zużywasz {shortSword}, połączenie różdżek albo odczarowanie, w którym znika {magicMissile}.
- Użyj przedmiotu {enchantScroll} na broni białej, przedmiocie {boomerang} lub zbroi.
- Napij się wody, którą daje {wellOfHealth}, albo wróć do życia dzięki przedmiotowi {ankh}: oba sposoby uwalniają wszystko, co masz na sobie.
