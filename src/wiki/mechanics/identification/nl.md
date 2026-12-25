<!-- en: fc420acaa43c -->
## Wat eerst onbekend is {#unknown}

Op deze pagina betekent een toverdrank of een rol identificeren dat je te weten komt welke soort het is. Een toverstaf, ring, wapen of harnas geldt pas als geïdentificeerd als je ook het niveau en de vloek kent.

Elk nieuw spel husselt de uiterlijken: de kleuren van de toverdranken, de runen op de rollen, de houtsoorten van de toverstaven en de edelstenen van de ringen. Tot je een soort identificeert, zie je alleen het uiterlijk. Als je de soort van één voorwerp kent, ken je die soort overal.

- Toverdranken en rollen: welke soort het is.
- Toverstaven en ringen: welke soort het is, plus het niveau, de vloek en (bij toverstaven) de ladingen van dat ene voorwerp.
- Wapens en harnassen: het niveau en de vloek van dat ene voorwerp. Een betovering of symbool staat vanaf het begin in de naam.
- Altijd bekend: werpwapens, ook de {boomerang}, eten, zaden en sleutels. Een {magicMissile} wordt altijd als deze soort toverstaf herkend.

{table.start}

De laatste onbekende soort identificeert zichzelf: na {potions.after} van de {potions.kinds} toverdranken, {scrolls.after} van de {scrolls.kinds} rollen, {wands.after} van de {wands.kinds} toverstaven of {rings.after} van de {rings.kinds} ringen.

## Toverdranken {#potions}

Elke toverdrank die je drinkt, wordt geïdentificeerd. Gooien identificeert er maar enkele:

{table.throwing}

## Rollen {#scrolls}

Een rol lezen identificeert hem, behalve de {mirrorImage} als er geen plaats is voor een spiegelbeeld. Een rol die je vraagt een voorwerp te kiezen, is geïdentificeerd zodra je hem leest. Als hij door dit lezen is geïdentificeerd en je niets kiest, wordt je om bevestiging gevraagd: de rol is dan verbruikt, of je gaat terug en kiest. Als je de soort al kende, komt de rol bij annuleren terug in je rugzak.

## Toverstaven {#wands}

- Het eerste schot toont welke soort het is.
- Schieten met een toverstaf zonder ladingen toont ook het niveau.
- Na {wand.uses} schoten die een lading verbruiken, is alles over die toverstaf bekend.

## Ringen {#rings}

- Een ring omdoen toont of hij vervloekt is.
- Een schurk kent de soort meteen.
- Nadat een ring {ring.turns} beurten is gedragen, is alles over die ring bekend.

## Wapens en harnassen {#weapons-armor}

- Als je ze draagt of in de hand neemt, zie je of ze vervloekt zijn.
- Een wapen toont zijn niveau na {weapon.hits} rake treffers.
- Een harnas toont zijn niveau na {armor.hits} fysieke treffers op jou.

De telling hoort bij het voorwerp en blijft bewaard als je het aflegt.

## Andere manieren {#other-ways}

- De {identifyScroll} maakt alles over één voorwerp bekend.
- De {wellOfAwareness} werkt één keer. Eruit drinken identificeert alles wat je draagt, en toont van wat je bij je hebt alleen de vloeken. Als je er een voorwerp in gooit, wordt in plaats daarvan dat voorwerp geïdentificeerd.
- De {upgradeScroll} toont dat het voorwerp niet vervloekt is, maar niet het niveau. Bij een kapot voorwerp herstelt de rol het alleen en verwijdert hij de vloek.
- Al geïdentificeerd: wapens en harnassen uit winkels, de beloningen voor de opdrachten van de {ghost}, de {wandmaker} en de {imp}, en het wapen dat een {statue} laat vallen.

## Niveaus van gevonden voorwerpen {#found-levels}

Een willekeurig aangemaakt voorwerp kan boven of onder het gewone niveau zitten. Bij wapens, harnassen en ringen komt een niveau onder nul uit deze loting met een vloek. Toverstaven zitten nooit onder nul. Wapens en harnassen in de kamer van de {ratKing} kunnen onder nul zitten zonder vloek. Wapens en harnassen die willekeurig verschijnen, worden per twee gemaakt en het voorwerp waarvan de vereiste kracht beter past, blijft over; de tabel geeft de kansen voor één voorwerp. De {haggler} en de {thorns} worden nooit willekeurig aangemaakt: de {thief}, de {bandit} en {dm300} laten ze vallen, en de skeletresten van een vorige held kunnen er ook een bevatten die die held droeg, en die is vervloekt. Ze zijn altijd +{ring.fixed} en volledig geïdentificeerd als je ze opraapt.

{table.found}

## Vervloekte voorwerpen: hoe je ze aflegt {#cursed}

Een vervloekt wapen, harnas of ring kun je niet afleggen. Om ervan af te komen:

- Lees een {removeCurse}. Die werkt op alles wat je draagt en op de voorwerpen in je rugzak, maar niet op voorwerpen in andere tassen.
- Verbeter het voorwerp: een {upgradeScroll}, het wapen dat je kiest bij het hersmeden van een {shortSword}, de toverstaf die overblijft na het samensmelten, of de toverstaf die je kiest bij het onttoveren van een {magicMissile}.
- Gebruik een {enchantScroll} op een slagwapen, de {boomerang} of een harnas.
- Drink uit de {wellOfHealth}, of word door een {ankh} weer tot leven gewekt: beide bevrijden wat je draagt.

Over vervloekte voorwerpen:

- Je komt achter een vloek als je het voorwerp gaat dragen, of eerder door identificatie.
- Zodra je weet dat het vervloekt is, is de verkoopprijs gehalveerd. Zolang je het draagt, kun je het niet verkopen. De {blacksmith} weigert het.
- Uitrusting in de skeletresten van een vorige held is vervloekt, behalve werpwapens die in de hand werden gehouden; de {boomerang} is ook vervloekt. Het niveau is onbekend en hoogstens (verdieping − {bones.plus}) × {bones.times} ÷ {bones.per}, naar beneden afgerond, plus {bones.plus}. Skeletresten openen die een vervloekt voorwerp bevatten, roept een {wraith} op dat vakje op; als het vakje bezet is (bijvoorbeeld omdat je erop staat), verlies je in plaats daarvan de helft van je huidige gezondheid, naar beneden afgerond.
- De {imp} geeft een ring die verbeterd en tegelijk vervloekt is.

## Negatief niveau {#negative-level}

Een vloek en een negatief niveau zijn twee verschillende dingen: een voorwerp kan het ene hebben zonder het andere. Elk niveau onder nul maakt één verbetering ongedaan.

- Wapen van rang {weapon.tier}: minimale schade −{weapon.min}, maximale −{weapon.max}, vereiste kracht +{weapon.str}.
- Harnas van rang {armor.tier}: maximaal opgevangen schade −{armor.block}, nooit minder dan niets, vereiste kracht +{armor.str}.
- Ring: het effect is omgekeerd. Een {accuracyRing} twee niveaus onder nul laat {ring.accuracy} van je nauwkeurigheid over.
- Alleen verbeterde voorwerpen slijten, dus deze gaan nooit kapot.
