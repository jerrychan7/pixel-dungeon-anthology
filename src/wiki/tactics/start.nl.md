<!-- en: f7bc77697729 -->
## Verrassing en deuren {#surprise}

{rules}

- Een monster dat je niet heeft opgemerkt, ontwijkt niet: je aanval raakt altijd ([verrassingsaanval](page:mechanics/combat#surprise)). Dat geldt ook voor slapende monsters.
- Een gesloten deur blokkeert het zicht.

{advice}

- Als een monster je volgt, wacht dan vlak naast de gesloten deur: als het erdoor loopt, heeft het je nog niet gezien, dus je slag [kan niet missen](page:mechanics/combat#surprise). Snelle monsters ({actors.mobs.Crab}, {actors.mobs.Bat}) zien je soms eerst.
- Gooi van een afstand iets naar een slapend monster: [een nietsvermoedend monster ontwijkt niet](page:mechanics/combat#surprise). Tenzij je een {items.rings.RingOfShadows} draagt, zweeft of onzichtbaar bent, wordt het zeker wakker als je ernaartoe loopt; wakker worden kost het een beurt, dus je slaat nog steeds als eerste, maar het kan ontwijken.

## Zoeken {#searching}

{rules}

- Verborgen deuren en vallen zijn onzichtbaar tot ze zijn gevonden. Zoeken vindt altijd die naast je; als je erlangs loopt, is het een kwestie van geluk ([verborgen dingen opmerken](page:mechanics/levelling#noticing)).

{advice}

- Zoek bij een doodlopende gang of langs een lange muur: [een verborgen deur naast je wordt altijd gevonden](page:mechanics/levelling#noticing).

## Rusten {#resting}

{rules}

- Je krijgt elke {regen} beurten één gezondheid terug, [maar niet als je uitgehongerd bent](page:mechanics/hunger#regeneration).
- Rusten duurt tot je gezondheid vol is; een nieuwe vijand, schade of uithongering stopt het.
- Gedode monsters worden [geleidelijk vervangen](page:floors).

{advice}

- Rust na een gevecht, als je niet uitgehongerd bent, voordat je de volgende deur opent: [je gezondheid komt met de tijd terug](page:mechanics/hunger#regeneration).
- Rust niet langer dan nodig: de tijd verstrijkt, [de honger groeit](page:mechanics/hunger#growth) en eten is beperkt.
- Eén {items.food.Food} gaat ongeveer {food.turns} beurten mee, genoeg om maar {food.heal} gezondheid [terug te krijgen](page:mechanics/hunger#regeneration): gebruik bij een groot verlies een geneesmiddel.

## Eten {#food}

{rules}

- Een {items.food.Food} haalt {food.energy} honger weg. Bij {hungry} ben je hongerig; bij {starving} ben je uitgehongerd en verlies je gezondheid ([fasen](page:mechanics/hunger#stages)).
- Eindbaasverdiepingen, de verdieping van de laatste winkel en de onderste verdieping krijgen geen eten; elke andere verdieping krijgt er één ([waar eten vandaan komt](page:mechanics/hunger#food-sources)).

{advice}

- Eet zodra je hongerig bent, niet eerder: [de honger kan niet onder nul komen](page:mechanics/hunger#food), dus als je vroeg eet, gaat een deel verloren.
- Eet voordat je uitgehongerd raakt: een uitgehongerde held [geneest niet vanzelf en verliest gezondheid](page:mechanics/hunger#stages).
- Loop niet heen en weer tussen verdiepingen: [elke tocht over een trap voegt honger toe](page:mechanics/hunger#other-changes).

## Een onbekende toverdrank proberen {#testing-potions}

{rules}

- De {items.potions.PotionOfToxicGas}, de {items.potions.PotionOfLiquidFlame} en de {items.potions.PotionOfParalyticGas} verwonden de drinker of houden hem vast. Als de soort bekend is, vraagt het spel om bevestiging voordat je er een drinkt.
- Sommige worden geïdentificeerd door ze te gooien ([hoe toverdranken worden geïdentificeerd](page:mechanics/identification#potions)).
- Giftig gas doet [meer schade op diepere verdiepingen](page:floors).

{advice}

- Lees eerst de rollen die je wilt lezen, voordat je toverdranken probeert: de {items.potions.PotionOfLiquidFlame} [kan rollen in je rugzak verbranden](entry:actors.buffs.Burning).
- Drink als er geen monster in de buurt is, terwijl je in water staat of er vlak naast: [water dooft vuur](entry:actors.buffs.Burning).
- Een deur in de buurt helpt ook: stap bij giftig gas naar buiten; een gesloten deur [houdt gas tegen](page:floors). Als je niet allebei kunt hebben, kies dan het water.
- Als je verlamd bent, kun je niet bewegen en [ontwijk je slechter](page:mechanics/combat#accuracy-evasion).
- Test geen toverdranken of rollen voor de ogen van de {actors.mobs.npcs.Shopkeeper}: [hij vertrekt met zijn koopwaar](entry:actors.mobs.npcs.Shopkeeper).
- Drink de {items.potions.PotionOfStrength} zodra je hem herkent: [de kracht is blijvend](entry:items.potions.PotionOfStrength).
- Probeer toverdranken vroeg: [giftig gas doet dieper meer pijn](page:floors).
- Gooien is veiliger, maar [alleen sommige soorten worden zo geïdentificeerd](page:mechanics/identification#potions), en een gegooide {items.potions.PotionOfStrength} is weg.

## Een onbekende rol lezen {#testing-scrolls}

{rules}

- Een rol lezen identificeert hem. Bij rollen die op een voorwerp werken, kies je er een dat je draagt of bij je hebt ([hoe rollen worden geïdentificeerd](page:mechanics/identification#scrolls)).
- De {items.scrolls.ScrollOfChallenge} lokt alle monsters op de verdieping naar je toe; de {items.scrolls.ScrollOfTeleportation} stuurt je ergens anders op de verdieping heen.
- Je kunt niet lezen zolang je [blind](entry:actors.buffs.Blindness) bent.

{advice}

- Neem niet geïdentificeerde uitrusting, of uitrusting die je wilt verbeteren, mee als je leest: [een rol die om een voorwerp vraagt](page:mechanics/identification#scrolls) is alleen nuttig als je er een hebt.
- Ruim eerst de monsters in de buurt op: de {items.scrolls.ScrollOfChallenge} [roept de hele verdieping](entry:items.scrolls.ScrollOfChallenge).

## Vervloekte uitrusting {#curses}

{rules}

- Vervloekte wapens, harnassen en ringen [kun je niet afleggen](page:mechanics/identification#cursed). Een deel van de willekeurig aangemaakte uitrusting is vervloekt ([niveaus van gevonden voorwerpen](page:mechanics/identification#found-levels)).

{advice}

- Trek geen niet geïdentificeerde uitrusting aan als er geen haast is: [een vloek die je pas bij het dragen ontdekt, houdt de uitrusting aan je vast](page:mechanics/identification#cursed).
- Zit je vast aan een vervloekt voorwerp, gebruik dan eerst een {items.scrolls.ScrollOfRemoveCurse}. Een {items.scrolls.ScrollOfUpgrade} [bevrijdt je ook](page:mechanics/identification#cursed), maar daar zijn er weinig van: alleen de moeite waard bij uitrusting die je wilt houden.

## Sleutels en speciale kamers {#rooms}

{rules}

- De {items.keys.IronKey} voor een afgesloten kamer verschijnt op dezelfde verdieping.
- Een verdieping met een van de kamers {rooms.STORAGE}, {rooms.TRAPS} of {rooms.POOL} krijgt ook de bijbehorende toverdrank: de {items.potions.PotionOfLiquidFlame}, de {items.potions.PotionOfLevitation} of de {items.potions.PotionOfInvisibility}.

{advice}

- Zoek bij een afgesloten deur de sleutel op deze verdieping: [hij is hier](entry:items.keys.IronKey).
- Gooi op een verdieping met een van die drie kamers onbekende toverdranken die je daar vindt niet weg en drink ze niet achter elkaar op: [de drank die je voor de kamer nodig hebt, zit ertussen](entry:items.potions.PotionOfLiquidFlame).
- Vecht niet vanuit de deuropening tegen de {actors.mobs.Piranha}: het eerste vakje binnen is water en daar kan hij je bijten. Laat iets in de deuropening vallen zodat de deur open blijft, stap één vakje terug en gooi: [hij kan het water niet uit](entry:actors.mobs.Piranha).

## Waar je rollen van verbetering gebruikt {#upgrading}

{rules}

- Hoeveel keer de eerste regio een {items.scrolls.ScrollOfUpgrade} geeft, staat niet vast ([hoeveel er verschijnen](entry:items.scrolls.ScrollOfUpgrade)).
- Een verbetering verlaagt de kracht die een wapen of harnas vereist; hoe hoger de rang van een wapen, hoe meer maximale schade elk niveau toevoegt ([verbeteren](page:mechanics/levelling#upgrading)).
- Verbeterde uitrusting [slijt](page:mechanics/levelling#durability); een volgende verbetering herstelt haar.
- Vanaf +{enchant.lose} kan het verbeteren van een betoverd wapen of een harnas met een symbool [de magie verwijderen](page:mechanics/levelling#enchantment-loss).

{advice}

- Steek rollen in uitrusting van hoge rang die je wilt houden: [elk niveau geeft haar meer](page:mechanics/levelling#upgrading). De prijs: [hoe hoger het niveau, hoe sneller ze slijt](page:mechanics/levelling#durability).
- Uitrusting waarvoor je niet sterk genoeg bent, kun je met verbeteringen helpen: [elk niveau verlaagt de vereiste kracht](page:mechanics/levelling#upgrading).
- Als je er een achterhoudt, gebruik die dan voordat de uitrusting kapotgaat: [een verbetering herstelt de duurzaamheid](page:mechanics/levelling#durability), maar bij kapotte uitrusting herstelt ze alleen en [voegt ze geen niveau toe](entry:items.scrolls.ScrollOfUpgrade).
- Andere manieren: hersmeden met een verbeterd {items.weapon.melee.ShortSword}, [toverstaven](page:wands) samensmelten en het [hersmeden](entry:actors.mobs.npcs.Blacksmith) door de {actors.mobs.npcs.Blacksmith} (bewaar er twee van dezelfde soort).

## Graftombes, resten, kisten en standbeelden {#dangers}

{rules}

- Een graftombe openen roept een {actors.mobs.Wraith} op elk vrij vakje boven, onder en naast je op; sommige kisten zijn een {actors.mobs.Mimic}.

{advice}

- Laat graftombes dicht tot een toverstaf een lading heeft voor elke {actors.mobs.Wraith}, en open ze waar weinig vakjes om je heen vrij zijn: [bij toverstaven hoeft niet te worden bepaald of ze raken](page:mechanics/combat#attack-order), van dichtbij raak je ze zelden.
- Onthoud de dichtstbijzijnde deur voordat je skeletresten doorzoekt: een vervloekt voorwerp erin [roept](page:mechanics/identification#cursed) een {actors.mobs.Wraith} op. Stap naar buiten, wacht vlak naast de deur, en je slag als hij binnenkomt [kan niet missen](page:mechanics/combat#surprise).
- Laat kisten dicht als je gewond bent: [er kan een mimic bij zitten](entry:actors.mobs.Mimic).
- Laat een {actors.mobs.Statue} met rust tot je er klaar voor bent: [het blijft staan tot het schade krijgt](entry:actors.mobs.Statue), maar een {items.scrolls.ScrollOfTerror} of {items.scrolls.ScrollOfLullaby} lezen terwijl je het ziet, zet het ook in beweging.
- Blijf uit het vuur van de {rooms.ALTAR} als je gewond bent: [het trekt monsters aan](entry:rooms.ALTAR).

## Dauwflesje en naar boven gaan {#dew-vial}

{rules}

- Alleen een vol {items.DewVial} wordt automatisch opgedronken als je gezondheid op is. Hoe voller het is, hoe meer elk deel ervan geneest.
- Als je gezondheid vol is, gaat een {items.Dewdrop} waar je overheen loopt in het flesje.
- Verdiepingen die je verlaat, worden bewaard zoals ze waren, met alles op de grond.

{advice}

- Verzamel dauw als je gezondheid vol is en bewaar een bijna vol flesje: [alleen een vol flesje redt je leven](entry:items.DewVial).
- Laat achter wat je nog niet kunt meenemen of gebruiken en kom er later voor terug: verdiepingen blijven zoals je ze achterliet, al [verhogen trappen de honger](page:mechanics/hunger#other-changes).
