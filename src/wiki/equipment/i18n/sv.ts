import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Vapen',
  meleeTitle: 'Närstridsvapen',
  strengthTitle: 'Styrkekrav',
  upgradeTitle: 'Uppgraderingar',
  wearTitle: 'Hållbarhet',
  foundTitle: 'Slumpmässiga fynd',
  changeTitle: 'Ändringar av vapen',
  thrownTitle: 'Kastvapen',
  classTitle: 'Klassrustning',
  missing: 'Styrka som saknas',
  accuracy: 'Träffsäkerhet',
  attackTime: 'Turer per attack',
  timeFactor: 'Attacktid',
  dodge: 'Undvikande',
  moveSpeed: 'Rörelsehastighet',
  spare: 'Överflödig styrka',
  extraDamage: 'Extra skada per träff',
  upTo: 'upp till {n}',
  strengthNeed: 'Styrkekrav',
  hits: 'Träffar tills föremålet går sönder',
  blocks: 'Absorberad skada per träff',
  blocksGlyph: 'Med en glyf',
  quantity: 'Antal per hittad bunt',
  each: 'Säljpris per styck',
  throwTime: 'Turer per kast',
  onHit: 'Vid träff',
  getTitle: 'Så får du tag på föremålet',
  sold: 'Butiken på våning {depth}: {price} guld',
  randomFind: 'Kan dyka upp som ett slumpmässigt vapen i fängelsehålan.',
  randomArmor: 'Kan dyka upp som en slumpmässig rustning i fängelsehålan.',
  rooms: 'Rum',
  source: 'Gjord av',
  madeCell: 'styrkekrav {str}, absorberar {blocks}',
  weaponShort:
    'Ett vapen som kräver mer styrka än du har träffar mer sällan och attackerar långsammare.',
  weaponSpare:
    'Överflödig styrka ger slumpmässig extra skada vid träffar i närstrid. Jägaren får den i stället vid träffar med kast, inte i närstrid.',
  thrownNeed:
    'Vid kast behöver krigaren {warrior} mer i styrka än det angivna för full träffsäkerhet. Jägaren behöver {huntress} mindre för träffsäkerheten och {speed} mindre för farten.',
  adjacent: 'Ett kast mot en fiende intill har {factor} av den vanliga träffsäkerheten.',
  thrownLoss:
    'Ett kastvapen som träffar förbrukas. Ett som missar hamnar på golvet och kan plockas upp. Bumerangen kommer tillbaka i båda fallen.',
  upgradeWeapon:
    'Varje uppgradering av ett närstridsvapen sänker styrkekravet med ett och höjer skadan. Ett försämrat vapen kräver mer styrka och gör mindre skada.',
  upgradeArmorText:
    'Varje uppgradering av en rustning sänker styrkekravet med ett och låter rustningen absorbera mer.',
  wear: 'Bara uppgraderad utrustning slits. Föremål på nivå noll eller lägre går aldrig sönder. Varje träff du får in med ett uppgraderat vapen, och varje träff du tar i en uppgraderad rustning, förbrukar en användning. När du känner till ett föremåls nivå varnas du när det är på väg att gå sönder och när det går sönder. Ett föremål med okänd nivå ger ingen varning alls.',
  brokenEffect:
    'Ett trasigt föremål fungerar i strid som ett på nivå noll. Styrkekravet är kvar som det var, och föremålet säljs för halva priset.',
  identifyWeapon: 'Nivån på ett oidentifierat vapen blir känd efter {hits} träffar.',
  identifyArmor:
    'Nivån på en oidentifierad rustning blir känd när du har träffats {hits} gånger med den på dig.',
  cursed:
    'Ett förbannat föremål kan inte tas av, och säljs för halva priset när du vet att det är förbannat.',
  enchantedPrice:
    'Ett förtrollat vapen eller en rustning med glyf säljs för {factor} av det angivna priset.',
  shopRule:
    'Säljpriserna gäller föremål som inte är förbannade. Butikerna tar mer betalt ju djupare de ligger.',
  stone:
    '{stone} balanserar ett vapen åt ena eller andra hållet: för snabbhet tar attackerna {time} av den vanliga tiden, för träffsäkerhet blir träffsäkerheten {accuracy}.',
  rogueSpare:
    'För en skurk hjälper varje poäng överflödig styrka undvikandet lika mycket som {levels} nivåhöjning.',
  armorShort:
    'En rustning som kräver mer styrka än du har gör att du undviker sämre och rör dig långsammare.',
  classMade:
    'Klassrustning får du genom att använda {kit}, som släpps av {king}, på valfri rustning. Klassrustningen behåller den rustningens styrkekrav, absorption och glyf som de är just då.',
  classFixed:
    'Den kan inte uppgraderas efteråt, slits aldrig och har inget säljpris. Bara motsvarande klass kan bära den.',
  incendiaryFire: 'Startar en eld om rutan kan brinna.',
  bleedingFromDamage: 'Lika stark som skadan från träffen.',
  thrownHeld:
    'Bara jägaren och skurken kan ha ett kastvapen som utrustat vapen. I närstrid förbrukar varje träff ett vapen, utom när det är bumerangen.',
  foundWeapon:
    'Ett slumpmässigt skapat närstridsvapen kan redan vara uppgraderat eller försämrat. Ett försämrat är förbannat. Ungefär {special} är förtrollade. Av två slumpmässiga kandidater behåller spelet den vars styrkekrav ligger närmast den styrka du väntas ha vid det laget.',
  foundArmor:
    'En slumpmässigt skapad rustning kan redan vara uppgraderad eller försämrad. En försämrad är förbannad. Andelen med glyf är {special}. Av två slumpmässiga kandidater behåller spelet den vars styrkekrav ligger närmast den styrka du väntas ha vid det laget.',
  ratKing:
    'Undantag: kistorna hos {king} försämrar vapen och rustningar ytterligare utan att lägga på en förbannelse. De kan ha så låg nivå som {lowest} och behöver inte vara förbannade. Kastvapen ligger där ett och ett.',
  statueWeapon:
    'Vapnet som släpps av {statue} är alltid förtrollat, aldrig förbannat och aldrig försämrat.',
  equipSpeed:
    'Det tar längre tid att byta rustning när du rör dig långsammare, till exempel på grund av en för tung rustning.',
  equipTime:
    'Antal turer för att ta på ett föremål: {one}. Antal turer för att byta ut det som används: {swap}.',
  beforePick:
    'Chansen för varje nivå gäller en enda slumpmässig kandidat. Att en av två behålls förskjuter de verkliga chanserna något.',
  repair:
    'Varje uppgradering återställer full hållbarhet. På ett trasigt föremål reparerar {upgrade} bara och ger ingen nivå.',
  repairEnchant: '{enchant} reparerar också, men byter förtrollningen eller glyfen mot en annan.',
  repairStone:
    '{stone} reparerar också ett vapen, men du måste välja en balans som vapnet inte redan har.',
  repairTempering: '{tempering}: varje träff återställer en användning.',
  repairAuto:
    '{autoRepair}: varje gång du träffas återställs en användning för {gold} guld, mer ju tyngre rustningen är. Utan tillräckligt med guld repareras ingenting.',
  beyondHits:
    'Över {top} minskar antalet med {step} för varje nivå, ned till {floor} från och med nivå {level}.',
  reforge:
    '{sword} på nivå ett eller högre kan smidas om: det förbrukas och ett annat närstridsvapen uppgraderas en nivå och behåller sin förtrollning.',
  smith:
    'När du har klarat uppdraget kan {smith} smida om två föremål av samma sort till ett, en enda gång. Båda måste vara identifierade, och inget av dem får vara förbannat eller försämrat. Det som har högst nivå uppgraderas en nivå och det andra försvinner. Som vid alla uppgraderingar kan förtrollningen eller glyfen gå förlorad.',
  classWorn:
    'Förmågan fungerar bara när rustningen bärs. Hur mycket skada rustningen absorberar bestämdes när den gjordes.',
  classNpc:
    'Förmågorna träffar även varelser som inte är fiender. Om {shopkeeper} träffas så flyr han, och alla varor till salu försvinner.',
  healthCost:
    'Att använda förmågan kostar en tredjedel av din nuvarande hälsa och kräver minst {minimum} i hälsa.',
  warriorArmor:
    'Hjältemodigt språng: hoppa till en vald ruta. Alla intill landningsplatsen får effekten {paralysis} i {turns} turer. {berserker} med högst {share}% hälsa kvar får effekten {fury}.',
  mageArmor:
    'Smält jord: alla i synfältet får effekten {burning}, och effekten {roots} i {turns} turer.',
  rogueArmor:
    'Rökbomb: hoppa till en ledig ruta i synfältet. Alla du kunde se får effekten {blindness} i {turns} turer, och fienderna tappar bort dig.',
  huntressArmor:
    'Spektralblad: attackera alla i synfältet med vapnet i handen, på samma tid som en enda attack.',
  onEmptyCell: 'Kast mot en tom ruta',
  lasts: '{status}: {turns} turer',
  bleeds: '{status}, börjar lika stark som den gjorda skadan',
  furyCondition: 'Bara bärsärken, när språnget sker med tillräckligt låg hälsa.',
  starts: 'Startföremål för',
  labelled: '{label}: {value}',
  rulesTitle: 'Allmänna regler',
  seeNotes: '{line} (se Allmänna regler)',
  soldSometimes: 'Butiken på våning {depth}: {price} guld, finns i lager med {chance} chans',
  beyondTable:
    'Tabellerna slutar vid {top}. Varje nivå däröver ger samma förändring som mellan de två sista raderna.',
  losesEnchantment:
    'När ett förtrollat vapen uppgraderas kan förtrollningen försvinna. Ju högre nivå, desto större risk. Chanser: {page}.',
  losesGlyph:
    'När en rustning med glyf uppgraderas kan glyfen försvinna. Ju högre nivå, desto större risk. Chanser: {page}.',
} satisfies WikiTranslation<typeof en>;
