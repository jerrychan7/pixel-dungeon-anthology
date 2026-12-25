<!-- en: 845a82434625 -->
## Ervaring en heldenniveaus {#hero-levels}

Van niveau L naar het volgende kost {xp.base} + {xp.step} × L ervaring: {xp.first} aan het begin. Ervaring die over is, telt mee voor het volgende niveau. Een {experiencePotion} geeft precies wat ontbreekt voor het volgende niveau. Als je door een {ankh} weer tot leven wordt gewekt, gaat de ervaring verloren die je al voor het volgende niveau had verzameld. De tabel noemt maar enkele niveaus; de formule geldt voor de rest.

{table.xp}

Elk niveau geeft +{gain.health} maximale gezondheid (en herstelt evenveel gezondheid), +{gain.attack} nauwkeurigheid en +{gain.defense} ontwijking. Een held begint met nauwkeurigheid {start.attack} en ontwijking {start.defense}. Niveaus geven geen kracht.

De gezondheid bij het begin hangt af van de klasse: zie [helden](page:heroes#compare).

## Verborgen dingen opmerken {#noticing}

Tijdens het lopen kan de held een verborgen deur of val in de buurt opmerken. De kans per verborgen vakje stijgt tot niveau {awareness.last} en blijft dan gelijk. Bewust zoeken vindt altijd wat naast je verborgen is.

Bij het laden van een opgeslagen spel wordt deze kans berekend alsof de held niveau {awareness.first} had. Pas als de held later een niveau omhoog gaat naar niveau {awareness.last} of lager, wordt de kans weer juist; vanaf niveau {awareness.last} blijft ze dus op de beginwaarde.

{table.awareness}

## Ervaring van monsters {#monster-experience}

Een monster geeft alleen ervaring zolang het niveau van de held niet boven de grens van dat monster ligt. Je krijgt die, of jij het monster nu hebt gedood of iets anders. Willekeurige buit blijft vallen zolang de held hoogstens {loot.margin} niveaus boven die grens zit, en stopt daarboven; vergeleken wordt het niveau nadat je de ervaring van dit monster hebt gekregen.

{table.mobs}

De {mimic} wordt op een diepere verdieping sterker en geeft meer ervaring:

{table.mimic}

Geen ervaring: {none}.

## Subklassen {#subclasses}

Het {tomeItem} lezen geeft een subklasse; {tengu} op verdieping {tome.depth} laat het vallen. Hoe je het boek krijgt en wat elk van de acht subklassen doet: zie [helden](page:heroes#subclasses).

## Voorwerpen verbeteren {#upgrading}

De {upgradeScroll} werkt op wapens, harnassen, toverstaven en ringen. Deze kun je niet verbeteren: {notUpgradable}, en werpwapens behalve de boemerang. Een verbetering verwijdert ook een vloek, herstelt de duurzaamheid en toont dat het voorwerp niet vervloekt is. Het niveau van een niet geïdentificeerd voorwerp wordt er niet door onthuld. Bij een kapot voorwerp herstelt de rol het alleen en verwijdert hij de vloek, zonder een niveau toe te voegen.

{table.upgrade}

Andere manieren om een niveau toe te voegen:

- Na de opdracht hersmeedt de {blacksmith} één keer: geef twee voorwerpen van dezelfde soort, allebei geïdentificeerd, geen van beide vervloekt of onder niveau nul. Het voorwerp met het hoogste niveau wordt verbeterd en het andere gaat verloren.
- Een verbeterd {shortSword} kun je weghersmeden: het wordt verbruikt en een ander slagwapen (niet de {boomerang}) wordt verbeterd. Dit duurt {reforge.turns} beurten.
- Een toverstaf kun je samensmelten als je er meer dan één van dezelfde soort bij je hebt. Er is geen opdracht of identificatie nodig. De toverstaf van waaruit je samensmelt, verdwijnt; de toverstaf die je kiest, blijft, één niveau boven de hoogste van de twee. Dit duurt {merge.turns} beurten. Het niveau van het resultaat wordt alleen getoond als beide niveaus bekend waren.
- Een verbeterde {magicMissile} kun je onttoveren: hij verdwijnt en een andere toverstaf die je kiest, wordt verbeterd. Dit duurt {disenchant.turns} beurten.

## Een betovering verliezen {#enchantment-loss}

Een betoverd wapen of een harnas met een symbool verbeteren kan de betovering of het symbool verwijderen. Bij niveau L vóór de verbetering is de kans (L − {loss.one}) / L. Het gebeurt nooit op niveau {loss.one} of lager. Niveaus boven de tabel volgen dezelfde regel. Hersmeden met een {shortSword} behoudt de betovering altijd; bij het hersmeden door de {blacksmith} kan ze verloren gaan, net als bij elke andere verbetering. De {enchantScroll} werkt alleen op slagwapens, de {boomerang} en harnassen: hij geeft een nieuwe betovering of een nieuw symbool zonder het niveau te veranderen.

{table.loss}

## Duurzaamheid {#durability}

Alleen verbeterde voorwerpen slijten. Een wapen slijt bij elke treffer, een harnas bij elke treffer die je krijgt, een toverstaf bij elk schot en een ring elke beurt dat je hem draagt. Als je het niveau van een voorwerp kent, word je gewaarschuwd als het bijna kapotgaat en als het kapotgaat; een voorwerp waarvan het niveau onbekend is, geeft helemaal geen waarschuwing. Tot het is hersteld, werkt een kapot wapen, harnas of kapotte toverstaf als een voorwerp zonder verbeteringen, al blijven de vereiste kracht en het maximale aantal ladingen van een toverstaf zoals na de verbeteringen; een kapotte ring werkt als een ring van niveau één. De {upgradeScroll} herstelt al deze voorwerpen. De {enchantScroll} herstelt slagwapens, de {boomerang} en harnassen. Een {weightstone} herstelt een slagwapen of de {boomerang}, en je moet het dan anders uitbalanceren dan het nu is. Met elk hoger niveau kun je het steeds evenveel keren minder gebruiken voordat het kapotgaat, tot een minimum dat bij niveau +{durability.floor} is bereikt. Aantal keren gebruiken tot het kapotgaat:

{table.durability}

## Vloeken: hoe je vervloekte uitrusting aflegt {#curses}

Een vervloekt wapen, harnas of ring kun je niet meer afleggen als je het eenmaal draagt. Manieren om de vloek te verwijderen:

- Lees een {removeCurse}. Die werkt op alles wat je draagt en op de voorwerpen in je rugzak, maar niet op voorwerpen in andere tassen.
- Verbeter het voorwerp. Elke verbetering verwijdert de vloek ervan: een {upgradeScroll}, hersmeden met een {shortSword}, samensmelten, of een {magicMissile} onttoveren.
- Gebruik een {enchantScroll} op een slagwapen, de {boomerang} of een harnas.
- Drink uit de {wellOfHealth}, of word door een {ankh} weer tot leven gewekt: beide bevrijden alles wat je draagt.
