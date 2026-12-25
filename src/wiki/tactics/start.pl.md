<!-- en: f7bc77697729 -->

## Zaskoczenie i drzwi {#surprise}

{rules}

- Potwór, który cię nie zauważył, nie robi uników: twój atak zawsze trafia ([zaskoczenie](page:mechanics/combat#surprise)). Dotyczy to też śpiących potworów.
- Zamknięte drzwi zasłaniają widok.

{advice}

- Gdy potwór za tobą idzie, czekaj tuż przy zamkniętych drzwiach: przechodząc przez nie, jeszcze cię nie widzi, więc twój cios [nie może chybić](page:mechanics/combat#surprise). Szybkie potwory ({actors.mobs.Crab}, {actors.mobs.Bat}) mogą zobaczyć cię pierwsze.
- W śpiącego potwora rzuć czymś z dystansu: [nieświadomy potwór nie robi uników](page:mechanics/combat#surprise). Jeśli nie nosisz przedmiotu {items.rings.RingOfShadows}, nie lewitujesz i nie masz niewidzialności, podejście na pewno go obudzi; przebudzenie kosztuje go turę, więc pierwszy cios nadal należy do ciebie, ale potwór może go uniknąć.

## Szukanie {#searching}

{rules}

- Ukryte drzwi i ukryte pułapki są niewidoczne, dopóki ich nie znajdziesz. Szukanie zawsze znajduje te obok ciebie; przy zwykłym przechodzeniu to kwestia szczęścia ([zauważanie ukrytych rzeczy](page:mechanics/levelling#noticing)).

{advice}

- W ślepym zaułku lub wzdłuż długiej ściany szukaj: [ukryte drzwi obok ciebie zawsze się znajdują](page:mechanics/levelling#noticing).

## Odpoczynek {#resting}

{rules}

- Odzyskujesz jeden punkt zdrowia co {regen} tur, [ale nie podczas wygłodzenia](page:mechanics/hunger#regeneration).
- Odpoczynek trwa, aż zdrowie będzie pełne; przerywa go nowy wróg, obrażenia lub wygłodzenie.
- Zabite potwory są [stopniowo zastępowane nowymi](page:floors).

{advice}

- Po walce, jeśli nie cierpisz na wygłodzenie, odpocznij, zanim otworzysz następne drzwi: [zdrowie wraca z czasem](page:mechanics/hunger#regeneration).
- Nie odpoczywaj dłużej, niż trzeba: czas płynie, [głód rośnie](page:mechanics/hunger#growth), a jedzenie jest ograniczone.
- Jeden przedmiot {items.food.Food} starcza na około {food.turns} tur, co pozwala [odzyskać](page:mechanics/hunger#regeneration) tylko {food.heal} pkt zdrowia: przy dużej stracie użyj czegoś do leczenia.

## Jedzenie {#food}

{rules}

- {items.food.Food} zmniejsza głód o {food.energy}. Od wartości {hungry} masz głód, od wartości {starving} dopada cię wygłodzenie i tracisz zdrowie ([etapy](page:mechanics/hunger#stages)).
- Piętra z bossem, piętro z ostatnim sklepem i najniższe piętro nie dostają jedzenia; każde inne piętro dostaje jedną porcję ([skąd bierze się jedzenie](page:mechanics/hunger#food-sources)).

{advice}

- Jedz, gdy poczujesz głód, nie wcześniej: [głód nie może spaść poniżej zera](page:mechanics/hunger#food), więc jedząc za wcześnie, część marnujesz.
- Zjedz, zanim dopadnie cię wygłodzenie: wtedy [zdrowie się nie regeneruje, a bohater je traci](page:mechanics/hunger#stages).
- Nie biegaj tam i z powrotem między piętrami: [każde przejście schodami zwiększa głód](page:mechanics/hunger#other-changes).

## Sprawdzanie nieznanej mikstury {#testing-potions}

{rules}

- Te mikstury ranią lub unieruchamiają pijącego: {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfParalyticGas}. Gdy już je znasz, gra pyta, zanim którąś wypijesz.
- Niektóre można zidentyfikować, rzucając je ([jak identyfikuje się mikstury](page:mechanics/identification#potions)).
- Toksyczny gaz zadaje [więcej obrażeń na głębszych piętrach](page:floors).

{advice}

- Zanim zaczniesz sprawdzać mikstury, przeczytaj zwoje, które chcesz przeczytać: {items.potions.PotionOfLiquidFlame} [może spalić zwoje w plecaku](entry:actors.buffs.Burning).
- Pij, gdy w pobliżu nie ma potworów, stojąc w wodzie lub tuż przy niej: [woda gasi ogień](entry:actors.buffs.Burning).
- Pomagają też drzwi w pobliżu: jeśli to toksyczny gaz, wyjdź; zamknięte drzwi [zatrzymują gaz](page:floors). Jeśli nie możesz mieć obu, wybierz wodę.
- Podczas paraliżu nie możesz się ruszać i [gorzej unikasz](page:mechanics/combat#accuracy-evasion).
- Nie sprawdzaj mikstur ani zwojów, gdy patrzy {actors.mobs.npcs.Shopkeeper}: [odejdzie razem z towarami](entry:actors.mobs.npcs.Shopkeeper).
- Gdy tylko rozpoznasz przedmiot {items.potions.PotionOfStrength}, wypij go: [siła zostaje na stałe](entry:items.potions.PotionOfStrength).
- Sprawdzaj mikstury wcześnie: [toksyczny gaz rani mocniej im głębiej](page:floors).
- Rzucanie jest bezpieczniejsze, ale [tylko niektóre rodzaje da się tak zidentyfikować](page:mechanics/identification#potions), a rzucony przedmiot {items.potions.PotionOfStrength} przepada.

## Czytanie nieznanego zwoju {#testing-scrolls}

{rules}

- Przeczytanie zwoju identyfikuje go. Zwoje działające na przedmiot pozwalają wybrać taki, który masz na sobie lub niesiesz ([jak identyfikuje się zwoje](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} ściąga do ciebie wszystkie potwory na piętrze; {items.scrolls.ScrollOfTeleportation} przenosi cię w inne miejsce na piętrze.
- Gdy dotyka cię [ślepota](entry:actors.buffs.Blindness), nie możesz czytać.

{advice}

- Czytając, miej przy sobie niezidentyfikowane wyposażenie albo takie, które chcesz ulepszyć: [zwój, który prosi o przedmiot](page:mechanics/identification#scrolls), przydaje się tylko wtedy, gdy go masz.
- Najpierw pozbądź się pobliskich potworów: {items.scrolls.ScrollOfChallenge} [przywołuje całe piętro](entry:items.scrolls.ScrollOfChallenge).

## Przeklęte wyposażenie {#curses}

{rules}

- Przeklętej broni, zbroi i pierścieni [nie da się zdjąć](page:mechanics/identification#cursed). Część losowo utworzonego wyposażenia jest przeklęta ([poziomy znalezionych przedmiotów](page:mechanics/identification#found-levels)).

{advice}

- Jeśli nic nie nagli, nie zakładaj niezidentyfikowanego wyposażenia: [jeśli klątwę odkryjesz przez założenie, przedmiot zostaje na tobie](page:mechanics/identification#cursed).
- Gdy utkniesz z przeklętym przedmiotem, najpierw użyj przedmiotu {items.scrolls.ScrollOfRemoveCurse}. {items.scrolls.ScrollOfUpgrade} [też od niego uwalnia](page:mechanics/identification#cursed), ale tych zwojów jest mało: opłaca się tylko na wyposażeniu, które chcesz zatrzymać.

## Klucze i pomieszczenia specjalne {#rooms}

{rules}

- {items.keys.IronKey} do zamkniętego pomieszczenia powstaje na tym samym piętrze.
- Piętro z którymś z pomieszczeń: {rooms.STORAGE}, {rooms.TRAPS}, {rooms.POOL}, dostaje też pasującą miksturę: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} lub {items.potions.PotionOfInvisibility}.

{advice}

- Przy drzwiach zamkniętych na klucz szukaj klucza na tym piętrze: [jest tutaj](entry:items.keys.IronKey).
- Na piętrze z jednym z tych trzech pomieszczeń nie wyrzucaj ani nie wypijaj pochopnie nieznanych mikstur znalezionych na nim: [ta potrzebna do pomieszczenia jest wśród nich](entry:items.potions.PotionOfLiquidFlame).
- Nie walcz z potworem {actors.mobs.Piranha} z progu: pierwsze pole w środku to woda i może cię tam ugryźć. Upuść coś w drzwiach, żeby zostały otwarte, cofnij się o jedno pole i rzucaj: [nie może opuścić wody](entry:actors.mobs.Piranha).

## Na co wydać zwoje ulepszenia {#upgrading}

{rules}

- To, ile zwojów ulepszenia ({items.scrolls.ScrollOfUpgrade}) daje pierwszy region, nie jest stałe ([ile się pojawia](entry:items.scrolls.ScrollOfUpgrade)).
- Ulepszenie obniża wymaganą siłę broni lub zbroi; im wyższa klasa broni, tym więcej maksymalnych obrażeń dodaje każdy poziom ([ulepszanie](page:mechanics/levelling#upgrading)).
- Ulepszone wyposażenie [się zużywa](page:mechanics/levelling#durability); kolejne ulepszenie je naprawia.
- Od poziomu +{enchant.lose} ulepszanie zaklętej broni lub zbroi z glifem [może usunąć magię](page:mechanics/levelling#enchantment-loss).

{advice}

- Zwoje wkładaj w wyposażenie wysokiej klasy, które chcesz zatrzymać: [każdy poziom daje mu więcej](page:mechanics/levelling#upgrading). Cena: [im wyższy poziom, tym szybciej się zużywa](page:mechanics/levelling#durability).
- Gdy brakuje ci siły do jakiegoś wyposażenia, mogą pomóc ulepszenia: [każdy poziom obniża wymaganą siłę](page:mechanics/levelling#upgrading).
- Jeśli trzymasz zwój w zapasie, użyj go, zanim wyposażenie się zepsuje: [ulepszenie przywraca trwałość](page:mechanics/levelling#durability), ale zepsuty przedmiot tylko naprawia i [nie dodaje poziomu](entry:items.scrolls.ScrollOfUpgrade).
- Inne sposoby: przekucie, w którym zużywasz ulepszony przedmiot {items.weapon.melee.ShortSword}, łączenie [różdżek](page:wands) oraz [przekucie](entry:actors.mobs.npcs.Blacksmith), które wykonuje {actors.mobs.npcs.Blacksmith} (zachowaj dwa przedmioty tego samego rodzaju).

## Groby, szczątki, skrzynie i posągi {#dangers}

{rules}

- Otwarcie grobu przyzywa potwory {actors.mobs.Wraith} na wolne pola nad tobą, pod tobą i po bokach; niektóre skrzynie to {actors.mobs.Mimic}.

{advice}

- Nie otwieraj grobów, dopóki różdżka nie ma po jednym ładunku na każdego potwora {actors.mobs.Wraith}, i otwieraj je tam, gdzie wokół ciebie jest mało wolnych pól: [dla różdżek nie ma rzutu na trafienie](page:mechanics/combat#attack-order), a wręcz rzadko je trafisz.
- Zanim przeszukasz szczątki, zapamiętaj najbliższe drzwi: przeklęty przedmiot w środku [przyzywa](page:mechanics/identification#cursed) potwora {actors.mobs.Wraith}. Wyjdź, czekaj tuż przy drzwiach, a twój cios, gdy będzie wchodzić, [nie może chybić](page:mechanics/combat#surprise).
- Gdy masz rany, nie otwieraj skrzyń: [któraś może być mimikiem](entry:actors.mobs.Mimic).
- Zostaw potwora {actors.mobs.Statue}, dopóki nie jesteś w gotowości: [stoi nieruchomo, dopóki nie otrzyma obrażeń](entry:actors.mobs.Statue), ale przeczytanie przedmiotu {items.scrolls.ScrollOfTerror} lub {items.scrolls.ScrollOfLullaby}, gdy jest w zasięgu wzroku, też wprawia go w ruch.
- Gdy masz rany, trzymaj się z dala od ognia, który płonie w pomieszczeniu {rooms.ALTAR}: [przyciąga potwory](entry:rooms.ALTAR).

## Fiolka na rosę i droga w górę {#dew-vial}

{rules}

- Tylko pełny przedmiot {items.DewVial} zostaje wypity automatycznie, gdy skończy ci się zdrowie. Im jest pełniejszy, tym więcej leczy każda jego porcja.
- Przy pełnym zdrowiu przedmiot {items.Dewdrop}, po którym przejdziesz, trafia do fiolki.
- Piętra, które opuszczasz, zostają zapisane w takim stanie, w jakim były, ze wszystkim, co leży na ziemi.

{advice}

- Zbieraj rosę, gdy masz pełne zdrowie, a prawie pełną fiolkę zachowaj i nie pij z niej: [tylko pełna ratuje życie](entry:items.DewVial).
- Zostaw to, czego nie możesz jeszcze unieść lub użyć, i wróć po to później: piętra zostają takie, jak je zostawisz, choć schody [zwiększają głód](page:mechanics/hunger#other-changes).
