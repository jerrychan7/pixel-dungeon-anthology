<!-- en: f7bc77697729 -->

## Överraskning och dörrar {#surprise}

{rules}

- Ett monster som inte har upptäckt dig undviker inte: din attack träffar alltid ([överraskning](page:mechanics/combat#surprise)). Det gäller även sovande monster.
- En stängd dörr skymmer sikten.

{advice}

- När ett monster följer efter dig, vänta precis intill den stängda dörren: när det går igenom har det inte sett dig än, så ditt slag [kan inte missa](page:mechanics/combat#surprise). Snabba monster ({actors.mobs.Crab}, {actors.mobs.Bat}) kan se dig först.
- Kasta något på ett sovande monster på avstånd: [ett monster som inte har upptäckt dig undviker inte](page:mechanics/combat#surprise). Om du inte har på dig {items.rings.RingOfShadows}, svävar eller är osynlig väcker du det garanterat genom att gå fram till det. Att vakna kostar det en tur, så du slår fortfarande först, men det kan undvika.

## Att söka {#searching}

{rules}

- Lönndörrar och dolda fällor är osynliga tills de har hittats. Att söka hittar alltid dem intill dig. När du går förbi är det en fråga om tur ([att upptäcka det dolda](page:mechanics/levelling#noticing)).

{advice}

- Sök i en återvändsgränd eller längs en lång vägg: [en lönndörr intill dig hittas alltid](page:mechanics/levelling#noticing).

## Att vila {#resting}

{rules}

- Du får tillbaka en hälsa var {regen}:e tur, [men inte medan du svälter](page:mechanics/hunger#regeneration).
- Vilan varar tills hälsan är full. En ny fiende, skada eller svält avbryter den.
- Dödade monster [ersätts efter hand](page:floors).

{advice}

- Vila efter en strid innan du öppnar nästa dörr, om du inte svälter: [hälsan kommer tillbaka med tiden](page:mechanics/hunger#regeneration).
- Vila inte längre än du behöver: tiden går, [hungern växer](page:mechanics/hunger#growth) och maten är begränsad.
- En {items.food.Food} räcker i ungefär {food.turns} turer, vilket räcker för att [få tillbaka](page:mechanics/hunger#regeneration) bara {food.heal} hälsa: använd läkande medel vid stora förluster.

## Mat {#food}

{rules}

- {items.food.Food} minskar hungern med {food.energy}. Vid {hungry} är du hungrig. Vid {starving} svälter du och förlorar hälsa ([stadierna](page:mechanics/hunger#stages)).
- Bossvåningar, våningen med den sista butiken och den nedersta våningen får ingen mat. Alla andra våningar får en matbit ([var maten kommer ifrån](page:mechanics/hunger#food-sources)).

{advice}

- Ät när du har blivit hungrig, inte innan: [hungern kan inte sjunka under noll](page:mechanics/hunger#food), så om du äter tidigt går en del till spillo.
- Ät innan du börjar svälta: en svältande hjälte [får ingen naturlig läkning och förlorar hälsa](page:mechanics/hunger#stages).
- Spring inte fram och tillbaka mellan våningarna: [varje gång du går i en trappa ökar hungern](page:mechanics/hunger#other-changes).

## Att prova en okänd dryck {#testing-potions}

{rules}

- {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame} och {items.potions.PotionOfParalyticGas} skadar eller lamslår den som dricker. När drycken är känd frågar spelet innan du dricker den.
- Vissa identifieras när du kastar dem ([så identifieras drycker](page:mechanics/identification#potions)).
- Giftig gas gör [mer skada på djupare våningar](page:floors).

{advice}

- Läs de skriftrullar du tänker läsa innan du provar drycker: {items.potions.PotionOfLiquidFlame} [kan bränna skriftrullar i ryggsäcken](entry:actors.buffs.Burning).
- Drick när inget monster är i närheten, medan du står i vatten eller precis intill det: [vatten släcker elden](entry:actors.buffs.Burning).
- En dörr i närheten hjälper också: om det är giftig gas, gå ut. En stängd dörr [håller tillbaka gasen](page:floors). Om du inte kan få båda, välj vattnet.
- Medan du är förlamad kan du inte röra dig och [undviker sämre](page:mechanics/combat#accuracy-evasion).
- Prova inte drycker eller skriftrullar framför {actors.mobs.npcs.Shopkeeper}: [han ger sig av med sina varor](entry:actors.mobs.npcs.Shopkeeper).
- Drick {items.potions.PotionOfStrength} så fort du känner till den: [styrkan är permanent](entry:items.potions.PotionOfStrength).
- Prova drycker tidigt: [giftig gas gör mer ont längre ner](page:floors).
- Det är säkrare att kasta, men [bara vissa sorter identifieras så](page:mechanics/identification#potions), och en kastad {items.potions.PotionOfStrength} är borta.

## Att läsa en okänd skriftrulle {#testing-scrolls}

{rules}

- Att läsa en skriftrulle identifierar den. Skriftrullar som verkar på ett föremål låter dig välja ett som du har på dig eller bär med dig ([så identifieras skriftrullar](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} drar till sig alla monster på våningen. {items.scrolls.ScrollOfTeleportation} skickar dig någon annanstans på våningen.
- Du kan inte läsa medan du har effekten [bländad](entry:actors.buffs.Blindness).

{advice}

- Ha oidentifierad utrustning, eller utrustning som du vill uppgradera, med dig när du läser: [en skriftrulle som ber om ett föremål](page:mechanics/identification#scrolls) är bara till nytta om du har ett.
- Röj undan monster i närheten först: {items.scrolls.ScrollOfChallenge} [kallar på hela våningen](entry:items.scrolls.ScrollOfChallenge).

## Förbannad utrustning {#curses}

{rules}

- Förbannade vapen, rustningar och ringar [kan inte tas av](page:mechanics/identification#cursed). En del av den slumpmässigt skapade utrustningen är förbannad ([nivå på hittade föremål](page:mechanics/identification#found-levels)).

{advice}

- Om det inte är bråttom, sätt inte på dig oidentifierad utrustning: [en förbannelse som du upptäcker genom att bära föremålet gör att det sitter kvar](page:mechanics/identification#cursed).
- Om du sitter fast med ett förbannat föremål, använd {items.scrolls.ScrollOfRemoveCurse} i första hand. {items.scrolls.ScrollOfUpgrade} [befriar dig också](page:mechanics/identification#cursed), men de är få: det är bara värt det på utrustning du tänker behålla.

## Nycklar och specialrum {#rooms}

{rules}

- {items.keys.IronKey} till ett låst rum skapas på samma våning.
- En våning med något av rummen {rooms.STORAGE}, {rooms.TRAPS} eller {rooms.POOL} får också den matchande drycken: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} eller {items.potions.PotionOfInvisibility}.

{advice}

- Vid en låst dörr, leta efter nyckeln på den här våningen: [den finns här](entry:items.keys.IronKey).
- På en våning med något av de tre rummen, kasta inte bort och svep inte okända drycker som du hittar där: [den du behöver för rummet finns bland dem](entry:items.potions.PotionOfLiquidFlame).
- Slåss inte mot {actors.mobs.Piranha} från dörröppningen: den första rutan innanför är vatten och den kan bita dig där. Lägg något i dörröppningen så att dörren står öppen, backa en ruta och kasta: [den kan inte lämna vattnet](entry:actors.mobs.Piranha).

## Var skriftrullarna för uppgradering gör mest nytta {#upgrading}

{rules}

- Hur många {items.scrolls.ScrollOfUpgrade} den första regionen ger är inte fast ([hur många som dyker upp](entry:items.scrolls.ScrollOfUpgrade)).
- En uppgradering sänker styrkekravet för ett vapen eller en rustning. Ju högre klass ett vapen har, desto mer högsta skada lägger varje nivå till ([uppgradering](page:mechanics/levelling#upgrading)).
- Uppgraderad utrustning [slits](page:mechanics/levelling#durability). En ny uppgradering reparerar den.
- Från och med +{enchant.lose} kan uppgradering av ett förtrollat vapen eller en rustning med glyf [ta bort magin](page:mechanics/levelling#enchantment-loss).

{advice}

- Lägg skriftrullarna på utrustning av hög klass som du tänker behålla: [varje nivå ger den mer](page:mechanics/levelling#upgrading). Priset: [ju högre nivå, desto snabbare slits den](page:mechanics/levelling#durability).
- Utrustning som du inte är stark nog för kan få hjälp av uppgraderingar: [varje nivå sänker kravet](page:mechanics/levelling#upgrading).
- Om du sparar en, använd den innan utrustningen går sönder: [en uppgradering återställer hållbarheten](page:mechanics/levelling#durability), men på trasig utrustning reparerar den bara och [lägger inte till någon nivå](entry:items.scrolls.ScrollOfUpgrade).
- Andra sätt: att smida om med ett uppgraderat {items.weapon.melee.ShortSword}, att slå ihop [trollstavar](page:wands) och att låta {actors.mobs.npcs.Blacksmith} [smida om](entry:actors.mobs.npcs.Blacksmith) (spara två av samma sort).

## Gravar, skelettdelar, kistor och statyer {#dangers}

{rules}

- Att öppna en grav kallar fram {actors.mobs.Wraith} på varje ledig ruta ovanför, nedanför och bredvid dig. Vissa kistor är {actors.mobs.Mimic}.

{advice}

- Låt gravarna vara stängda tills en trollstav har en laddning för varje {actors.mobs.Wraith}, och öppna dem där få rutor omkring dig är lediga: [trollstavar slår inget träffslag](page:mechanics/combat#attack-order), närstrid träffar dem sällan.
- Lägg märke till närmaste dörr innan du söker igenom skelettdelar: ett förbannat föremål i dem [kallar fram](page:mechanics/identification#cursed) en {actors.mobs.Wraith}. Gå ut, vänta precis intill dörren, så [kan ditt slag inte missa](page:mechanics/combat#surprise) när den kommer in.
- Låt kistorna vara stängda när du är skadad: [en kan vara en mimare](entry:actors.mobs.Mimic).
- Låt {actors.mobs.Statue} vara tills du är redo: [den står stilla tills den tar skada](entry:actors.mobs.Statue), men att läsa {items.scrolls.ScrollOfTerror} eller {items.scrolls.ScrollOfLullaby} med den i synfältet sätter den också i rörelse.
- Håll dig borta från elden i {rooms.ALTAR} när du är skadad: [den drar till sig monster](entry:rooms.ALTAR).

## Daggflaskan och att gå upp igen {#dew-vial}

{rules}

- Bara en full {items.DewVial} dricks automatiskt när hälsan tar slut. Ju fullare den är, desto mer läker varje del av den.
- Med full hälsa hamnar en {items.Dewdrop} som du går över i flaskan.
- Våningar som du lämnar sparas som de var, med allt som ligger på marken.

{advice}

- Samla dagg när du har full hälsa och spara en nästan full flaska: [bara en full flaska räddar ditt liv](entry:items.DewVial).
- Lämna kvar det du inte kan bära eller använda än och kom tillbaka efter det: våningarna bevaras som du lämnade dem, men trappor [ökar hungern](page:mechanics/hunger#other-changes).
