<!-- en: fc420acaa43c -->

## Vad som är okänt i början {#unknown}

På den här sidan betyder att identifiera en dryck eller en skriftrulle att få veta vilken sort det är. En trollstav, en ring, ett vapen eller en rustning räknas som identifierad först när även nivån och förbannelsen är kända.

Varje nytt spel blandar om utseendena: dryckernas färger, skriftrullarnas runor, trollstavarnas träslag och ringarnas ädelstenar. Tills du har identifierat en sort ser du bara dess utseende. När du har lärt dig sorten på ett föremål känner du till den sorten överallt.

- Drycker och skriftrullar: vilken sort det är.
- Trollstavar och ringar: vilken sort det är, plus nivå, förbannelse och (för trollstavar) laddningar för just det föremålet.
- Vapen och rustningar: nivån och förbannelsen för just det föremålet. En förtrollning eller glyf syns i namnet från början.
- Alltid kända: kastvapen inklusive {boomerang}, mat, frön och nycklar. {magicMissile} känns alltid igen som den sortens trollstav.

{table.start}

Den sista okända sorten identifierar sig själv: efter {potions.after} av de {potions.kinds} dryckerna, {scrolls.after} av de {scrolls.kinds} skriftrullarna, {wands.after} av de {wands.kinds} trollstavarna eller {rings.after} av de {rings.kinds} ringarna.

## Drycker {#potions}

Om du dricker en dryck identifieras den, vilken det än är. Om du kastar den identifieras bara vissa:

{table.throwing}

## Skriftrullar {#scrolls}

Att läsa en skriftrulle identifierar den, utom {mirrorImage} när det inte finns plats för någon spegelbild. En skriftrulle som ber dig välja ett föremål identifieras så fort du läser den. Om det var den här läsningen som identifierade den och du inte väljer något får du bekräfta: då förbrukas skriftrullen, eller så går du tillbaka och väljer. Om du redan kände till sorten återgår skriftrullen till ryggsäcken när du avbryter.

## Trollstavar {#wands}

- Första gången du avfyrar den visas vilken sort det är.
- Om du avfyrar en trollstav utan laddningar kvar visas även dess nivå.
- Efter {wand.uses} avfyrningar som förbrukar en laddning är allt om den trollstaven känt.

## Ringar {#rings}

- När du sätter på dig en ring visas om den är förbannad.
- En skurk får veta dess sort direkt.
- Efter att ringen har burits i {ring.turns} turer är allt om den känt.

## Vapen och rustningar {#weapons-armor}

- När du utrustar föremålet visas om det är förbannat.
- Ett vapen visar sin nivå efter {weapon.hits} träffar.
- En rustning visar sin nivå efter {armor.hits} fysiska träffar mot dig.

Räkningen hör till föremålet och finns kvar när du tar av det.

## Andra sätt {#other-ways}

- {identifyScroll} gör allt om ett föremål känt.
- {wellOfAwareness} fungerar en gång. Om du dricker ur den identifieras allt du har på dig, och för det du bär med dig visas bara förbannelserna. Om du kastar i ett föremål identifieras det föremålet i stället.
- {upgradeScroll} visar att föremålet inte är förbannat, men inte dess nivå. På ett trasigt föremål reparerar den bara och tar bort förbannelsen.
- Redan identifierade: vapen och rustningar som säljs i butiker, uppdragsbelöningarna från {ghost}, {wandmaker} och {imp} samt vapnet som {statue} släpper.

## Nivå på hittade föremål {#found-levels}

Ett slumpmässigt skapat föremål kan ligga över eller under den normala nivån. För vapen, rustningar och ringar följer en förbannelse med en nivå under noll från detta slag. Trollstavar har aldrig en nivå under noll. Vapen och rustningar som ligger i rummet hos {ratKing} kan ha en nivå under noll utan förbannelse. Vapen och rustningar som släpps slumpmässigt skapas i par, och det vars styrkekrav passar bäst behålls. Tabellen visar chanserna för ett enskilt föremål. {haggler} och {thorns} skapas aldrig slumpmässigt: {thief}, {bandit} och {dm300} släpper dem, och skelettdelarna efter en tidigare hjälte kan också innehålla en sådan ring som den hjälten bar, och den är då förbannad. De är alltid +{ring.fixed} och helt identifierade när de plockas upp.

{table.found}

## Förbannade föremål: så tar du av dem {#cursed}

Ett förbannat vapen, en förbannad rustning eller ring kan inte tas av. Så här blir du fri från det:

- Läs {removeCurse}. Den verkar på allt du har på dig och på föremålen i ryggsäcken, men inte på föremål inuti andra väskor.
- Uppgradera föremålet: {upgradeScroll}, vapnet som väljs när du smider om med {shortSword}, trollstaven som blir kvar när du slår ihop två trollstavar eller trollstaven som väljs när du avförtrollar {magicMissile}.
- Använd {enchantScroll} på ett närstridsvapen, {boomerang} eller en rustning.
- Drick ur {wellOfHealth} eller bli återuppväckt av {ankh}: båda befriar det du har på dig.

Om förbannade föremål:

- Du får veta att det är förbannat när du sätter på dig det, eller tidigare genom identifiering.
- När du vet att det är förbannat säljs det för halva priset. Det kan inte säljas medan det är utrustat. {blacksmith} tar inte emot det.
- En utrustningsdel som finns i skelettdelarna efter en tidigare hjälte är förbannad, utom kastvapen som hölls i handen. Även {boomerang} är förbannad. Nivån är okänd och är högst (våning − {bones.plus}) × {bones.times} ÷ {bones.per}, avrundat nedåt, plus {bones.plus}. Om du öppnar skelettdelar med ett förbannat föremål tillkallas en {wraith} på den rutan. Om rutan är upptagen (till exempel för att du står på den) förlorar du i stället hälften av din nuvarande hälsa, avrundat nedåt.
- {imp} ger en ring som är både uppgraderad och förbannad.

## Negativ nivå {#negative-level}

En förbannelse och en negativ nivå är skilda saker: ett föremål kan ha den ena utan den andra. Varje nivå under noll upphäver en uppgradering.

- Vapen av klass {weapon.tier}: lägsta skada −{weapon.min}, högsta −{weapon.max}, styrkekrav +{weapon.str}.
- Rustning av klass {armor.tier}: högsta absorberade skada −{armor.block}, aldrig mindre än ingenting, styrkekrav +{armor.str}.
- Ring: effekten blir omvänd. {accuracyRing} två nivåer under noll lämnar {ring.accuracy} av din träffsäkerhet.
- Bara uppgraderade föremål slits, så dessa går aldrig sönder.
