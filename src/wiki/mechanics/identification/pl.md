<!-- en: fc420acaa43c -->

## Czego na początku nie wiesz {#unknown}

Na tej stronie zidentyfikować miksturę lub zwój to dowiedzieć się, jakiego są rodzaju. Różdżka, pierścień, broń lub zbroja liczą się jako zidentyfikowane dopiero wtedy, gdy znasz też ich poziom i klątwę.

Każda nowa gra miesza wygląd: kolory mikstur, runy zwojów, drewno różdżek i kamienie pierścieni. Dopóki nie zidentyfikujesz rodzaju, widzisz tylko wygląd. Gdy poznasz rodzaj jednego przedmiotu, znasz ten rodzaj wszędzie.

- Mikstury i zwoje: jaki to rodzaj.
- Różdżki i pierścienie: jaki to rodzaj oraz poziom, klątwa i (dla różdżek) ładunki tego jednego przedmiotu.
- Broń i zbroje: poziom i klątwa tego jednego przedmiotu. Zaklęcie lub glif widać w nazwie od początku.
- Zawsze znane: broń miotana (także {boomerang}), jedzenie, nasiona i klucze. {magicMissile}: ten rodzaj różdżki zawsze rozpoznajesz.

{table.start}

Ostatni nieznany rodzaj identyfikuje się sam: po zidentyfikowaniu {potions.after} z {potions.kinds} mikstur, {scrolls.after} z {scrolls.kinds} zwojów, {wands.after} z {wands.kinds} różdżek lub {rings.after} z {rings.kinds} pierścieni.

## Mikstury {#potions}

Wypicie dowolnej mikstury identyfikuje ją. Rzucenie identyfikuje tylko niektóre:

{table.throwing}

## Zwoje {#scrolls}

Przeczytanie zwoju identyfikuje go. Wyjątek: {mirrorImage}, gdy nie ma miejsca na żadne odbicie. Zwój, który każe wybrać przedmiot, zostaje zidentyfikowany, gdy tylko go przeczytasz. Jeśli to właśnie to czytanie go zidentyfikowało, a nic nie wybierzesz, gra prosi o potwierdzenie: albo zwój się zużywa, albo wracasz i wybierasz. Jeśli ten rodzaj był ci już znany, anulowanie zwraca zwój do plecaka.

## Różdżki {#wands}

- Pierwszy strzał z różdżki pokazuje, jakiego jest rodzaju.
- Strzał z różdżki bez ładunków pokazuje też jej poziom.
- Po {wand.uses} strzałach zużywających ładunek wiesz o tej różdżce wszystko.

## Pierścienie {#rings}

- Założenie pierścienia pokazuje, czy jest przeklęty.
- Gdy bohaterem jest łotrzyk, od razu poznaje jego rodzaj.
- Po {ring.turns} turach noszenia wiesz o tym pierścieniu wszystko.

## Broń i zbroje {#weapons-armor}

- Założenie pokazuje, czy przedmiot jest przeklęty.
- Broń ujawnia swój poziom po {weapon.hits} celnych trafieniach.
- Zbroja ujawnia swój poziom po {armor.hits} fizycznych trafieniach w ciebie.

Licznik należy do przedmiotu i zostaje, gdy go zdejmiesz.

## Inne sposoby {#other-ways}

- {identifyScroll} ujawnia wszystko o jednym przedmiocie.
- {wellOfAwareness} działa tylko raz. Napicie się z niej identyfikuje wszystko, co masz na sobie, a w przedmiotach, które niesiesz, pokazuje tylko klątwy. Wrzucenie przedmiotu do studni identyfikuje zamiast tego ten przedmiot.
- {upgradeScroll} pokazuje, że przedmiot nie jest przeklęty, ale nie pokazuje jego poziomu. Zepsuty przedmiot zwój tylko naprawia i zdejmuje z niego klątwę.
- Od razu zidentyfikowane: broń i zbroje sprzedawane w sklepach, nagrody za zadania, które zlecają {ghost}, {wandmaker} i {imp}, oraz broń, którą upuszcza {statue}.

## Poziomy znalezionych przedmiotów {#found-levels}

Przedmiot utworzony losowo może mieć poziom wyższy lub niższy od zwykłego. Jeśli w tym losowaniu broń, zbroja lub pierścień dostanie poziom poniżej zera, ma też klątwę. Różdżki nigdy nie są poniżej zera. Broń i zbroje leżące w pomieszczeniu, w którym mieszka {ratKing}, mogą być poniżej zera bez klątwy. Losowo upuszczane bronie i zbroje powstają parami i zostaje ta, której wymagana siła lepiej pasuje; tabela podaje szanse dla pojedynczego przedmiotu. Te pierścienie nigdy nie powstają losowo: {haggler}, {thorns}. Upuszczają je {thief}, {bandit} i {dm300}, a szczątki poprzedniego bohatera też mogą zawierać taki pierścień, który ten bohater nosił, i jest on wtedy przeklęty. Mają zawsze poziom +{ring.fixed} i po podniesieniu są w pełni zidentyfikowane.

{table.found}

## Przeklęte przedmioty: jak je zdjąć {#cursed}

Przeklętej broni, zbroi ani pierścienia nie da się zdjąć. Żeby się od nich uwolnić:

- Przeczytaj {removeCurse}. Działa na wszystko, co masz na sobie, i na przedmioty w plecaku, ale nie na przedmioty w innych torbach.
- Ulepsz przedmiot: {upgradeScroll}, broń wybrana przy przekuciu, w którym zużywasz {shortSword}, różdżka, która zostaje po połączeniu, albo różdżka wybrana przy odczarowaniu, w którym znika {magicMissile}.
- Użyj przedmiotu {enchantScroll} na broni białej, przedmiocie {boomerang} lub zbroi.
- Napij się wody, którą daje {wellOfHealth}, albo wróć do życia dzięki przedmiotowi {ankh}: oba sposoby uwalniają to, co masz na sobie.

O przeklętych przedmiotach:

- O klątwie dowiadujesz się, gdy założysz przedmiot, albo wcześniej przez identyfikację.
- Gdy już wiesz, że przedmiot jest przeklęty, sprzedaje się go za połowę ceny. Nie można go sprzedać, dopóki jest założony. {blacksmith} go nie przyjmuje.
- Wyposażenie zostawione w szczątkach poprzedniego bohatera jest przeklęte, z wyjątkiem broni miotanej trzymanej w ręce; {boomerang} też jest przeklęty. Jego poziom jest nieznany i wynosi najwyżej (piętro − {bones.plus}) × {bones.times} ÷ {bones.per}, z zaokrągleniem w dół, plus {bones.plus}. Otwarcie szczątków z przeklętym przedmiotem przyzywa na to pole potwora {wraith}; jeśli pole jest zajęte (na przykład stoisz na nim), tracisz zamiast tego połowę obecnego zdrowia, z zaokrągleniem w dół.
- {imp} daje pierścień, który jest jednocześnie ulepszony i przeklęty.

## Ujemny poziom {#negative-level}

Klątwa i ujemny poziom to dwie różne rzeczy: przedmiot może mieć jedno bez drugiego. Każdy poziom poniżej zera cofa jedno ulepszenie.

- Broń klasy {weapon.tier}: minimalne obrażenia −{weapon.min}, maksymalne −{weapon.max}, wymagana siła +{weapon.str}.
- Zbroja klasy {armor.tier}: maks. pochłaniane obrażenia −{armor.block}, ale nigdy mniej niż nic, wymagana siła +{armor.str}.
- Pierścień: efekt działa odwrotnie. {accuracyRing} o dwa poziomy poniżej zera zostawia ci {ring.accuracy} celności.
- Zużywają się tylko ulepszone przedmioty, więc te nigdy się nie psują.
