import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Möjliga utseenden',
  scrollLooks: 'Möjliga runor',
  drinking: 'När den dricks',
  throwing: 'När den kastas',
  reading: 'När den läses',
  where: 'Var den finns',
  potionShare: 'Andel av slumpmässiga drycker',
  scrollShare: 'Andel av slumpmässiga skriftrullar',
  notRandom: 'dyker aldrig upp slumpmässigt',
  notSold: 'säljs inte',
  startKnown: 'Identifierad från start för: {classes}',
  region: 'Våningar',
  count: 'Antal',
  average: 'Medelvärde',
  quota: 'Avsatta för varje region, räknat över en hel omgång:',
  lost: 'På våning {depth} läggs det avsatta aldrig ut, så den andelen går förlorad.',
  inShop: 'Varje butik säljer minst {n} st.',
  inRoom: 'En våning med det här rummet har också en sådan dryck: {room}',
  brew: '{pot}: {n} frön av den här sorten ger den här drycken med {chance} chans: {seed}',
  brewOne:
    '{pot}: ett frö av den här sorten och {others} andra frön ger den här drycken med {chance} chans: {seed}',
  fromWell: 'Du får den genom att kasta följande i {well}: {from}',
  fromAltar: 'Belöning för att ha offrat tillräckligt många varelser i det här rummet: {room}',
  noHealing: 'Med utmaningen ”{challenge}” byts den ut mot guld.',
  potionRandom:
    'Vilken färg som hör till vilken dryck slumpas på nytt i varje omgång. Tills du har identifierat en dryck kallas den efter sin färg.',
  potionUnknownPrice: 'Alla oidentifierade drycker är värda lika mycket:',
  potionThrowRule:
    'En kastad dryck går sönder där den landar. Den går inte sönder i en brunn eller en klyfta. Att kasta en vid dina egna fötter är detsamma som att dricka den.',
  potionAsk:
    'När en dryck är identifierad frågar spelet innan du dricker {harmful}, eller kastar {helpful}.',
  potionWell:
    'En dryck som kastas i {well} kommer upp som en annan. Undantagen: {strength} och {might} blir båda {might}.',
  healDrink: 'Återställer all hälsa och tar bort: {effects}',
  expDrink: { one: 'Du går upp {n} nivå.', other: 'Du går upp {n} nivåer.' },
  strengthDrink: 'Styrka +{n}, för gott.',
  mightDrink: 'Styrka +{str} och maxhälsa +{hp}, för gott.',
  buffDrink: 'Du får effekten {effect} i {turns} turer.',
  invisibilityEnds:
    'Om en fiende är i synfältet bryts effekten när du attackerar i närstrid, använder en trollstav, läser en skriftrulle eller gör språnget med krigarrustningen. Kastvapen bryter den inte.',
  noEffectThrown:
    'Kastas de någon annanstans än vid dina egna fötter går följande drycker bara sönder, utan effekt på någon, och förblir oidentifierade: {list}',
  breaksInSight: 'Om du ser någon av dessa gå sönder identifieras den: {list}',
  asDrunk: 'Dricker du någon av dessa krossas den vid dina egna fötter: {list}',
  gasSpread:
    'Släpper ut ett moln som sprider sig. På öppen mark täcker det upp till {tiles} rutor och är borta efter ungefär {turns} turer. Väggar ändrar båda värdena.',
  toxicHurts:
    'Varelser i molnet, även du, tar skada varje tur om de inte är immuna. Skadan ökar med maxhälsa och våning:',
  maxHealth: 'Maxhälsa {n}',
  paralyses:
    'Varelser i molnet, även du, får effekten {effect} om de inte är immuna. Den varar i {turns} turer efter att de har lämnat molnet. Skada kan bryta den i förtid.',
  gasesCancel:
    'Där de möts rensar gasen från {toxic} bort tunnare gas från {paralytic}, utan att själv bli tunnare.',
  flameBreaks:
    'Sätter rutan i brand. Om det inte finns något att bränna brinner det i {turns} turer. Elden sprider sig till brännbara saker intill, till exempel gräs och dörrar.',
  burningDoes:
    'En varelse i elden får effekten {effect} om den inte är immun: {damage} skada per tur i upp till {turns} turer. Vatten släcker elden om du inte svävar. Medan du brinner kan skriftrullar som ligger löst i ryggsäcken brinna upp.',
  frostBreaks: 'Fryser rutorna upp till {reach} steg bort, inte genom väggar, och släcker eld där.',
  frozenDoes:
    'Varelser där, även du, får effekten {effect} i {turns} turer om de inte är immuna och kan inte agera. All skada bryter den. Den släcker också den som brinner.',
  purityClears:
    'Tar bort gasen från {toxic} och {paralytic} upp till {reach} steg bort. Drycken identifieras bara om det fanns gas att ta bort eller om du är inom det avståndet.',
  scrollRandom:
    'Vilken runa som hör till vilken skriftrulle slumpas på nytt i varje omgång. {wipe} ser alltid likadan ut.',
  scrollUnknownPrice: 'Alla oidentifierade skriftrullar är värda lika mycket:',
  scrollRule:
    'Att läsa tar en tur och identifierar skriftrullen ({mirror} bara om minst en figur av typen {image} dyker upp). Du kan inte läsa medan du är bländad.',
  scrollBurns:
    'Skriftrullar som ligger löst på marken brinner upp i eld, utom {wipe}. Skriftrullar i väskan {holder} klarar sig när du brinner.',
  scrollChallenge:
    'Med utmaningen ”{challenge}” byts skriftrullar ut mot guld, utom {upgrade} och {wipe}.',
  identifyRead: 'Välj ett föremål att identifiera.',
  mappingRead: 'Visar hela våningen, även lönndörrar och fällor.',
  rechargeRead: 'Laddar alla trollstavar du bär fullt.',
  uncurseRead:
    'Häver förbannelsen på det du har på dig och på det som ligger direkt i ryggsäcken (inte i väskorna i den) och tar bort effekten {effect}.',
  teleportRead: 'Flyttar dig till en slumpmässig plats på våningen.',
  teleportFails: 'På de här våningarna flyttas du inte, och skriftrullen förbrukas ändå: {floors}',
  challengeRead:
    'Monstren på våningen får veta var du är och beger sig dit, och varje monster av typen {mimic} avslöjar sig. Monster i synfältet får dessutom effekten {effect} i lika många turer som antalet steg mellan dem och dig.',
  terrorRead:
    'Monster i synfältet får effekten {effect} och flyr från dig i {turns} turer. Skada efter den första turen bryter effekten.',
  lullabyRead: 'Monster i synfältet somnar och sover tills något väcker dem.',
  psionicRead:
    'Monster i synfältet tar skada och får effekten {effect} i {target} turer. Du får den också, i {hero} turer.',
  psionicDamage: 'Skadan beror på monstrets maxhälsa:',
  mirrorRead:
    'Skapar upp till {images} kopior av dig ({image}) på lediga rutor intill dig. De glider ut från dig en efter en och slåss mot monster som de själva kan se.',
  mirrorImage:
    'Varje kopia har {health} i hälsa och försvinner efter en egen träff. Den har din träffsäkerhet och gör den skada som slumpades fram när den skapades. Gasen från {toxic} och effekten {burning} skadar den inte.',
  upgradeRead: {
    one: 'Välj ett föremål: det uppgraderas {n} nivå och förlorar eventuell förbannelse. Ett trasigt föremål repareras i stället för att gå upp en nivå.',
    other:
      'Välj ett föremål: det uppgraderas {n} nivåer och förlorar eventuell förbannelse. Ett trasigt föremål repareras i stället för att gå upp en nivå.',
  },
  enchantRead:
    'Välj ett vapen eller en rustning: det får en slumpmässig förtrollning eller glyf, förlorar eventuell förbannelse och repareras.',
  wipeRead:
    'Dödar varelserna på våningen, utom bossar. Uppdragsgivare och köpmän dör också. Erfarenhet och byte följer de vanliga reglerna.',
  wipeShop:
    'Varor till salu blir gratis, och varje kista av typen {mimic} blir en vanlig hög med föremål.',
  wipeBurns:
    'Om den ligger löst i ryggsäcken medan du brinner och elden väljer just den här skriftrullen, brinner den upp med {chance} chans.',
  wipeBag:
    'Den kan läggas i väskan {holder} som andra skriftrullar, och där når elden den inte när du brinner.',
  shopkeeper:
    'Läser du någon av dessa med {shopkeeper} i synfältet ger han sig av, och varorna försvinner: {list}',
  unaffected: 'Har ingen effekt på: {list}',
  resisted: 'Kan göra mindre skada på: {list}',
  whenDrunk: 'när den dricks',
  inFrost: 'i området som fryser',
  rageCondition: 'monster i synfältet; antalet turer är avståndet i steg',
  onEnemies: 'monster i synfältet',
  onYou: 'läsaren',
  shopOnFloors: 'Butikspris, våning {floors}',
  immunityBlocks:
    'Medan du är immun skadar gasen från {gas} dig inte, och du får inte följande effekter: {list}',
  images: 'Dina kopior ({image}) i synfältet påverkas också av: {list}',
  deaf: 'De här kommer inte: {list}',
  wipeSkeleton: 'Monstret {skeleton} sprängs fortfarande när det dör och kan skada dig.',
  noneChance: 'Inga alls',
  shopRandomPotions: {
    one: 'Varje butik säljer dessutom {n} slumpmässig dryck.',
    other: 'Varje butik säljer dessutom {n} slumpmässiga drycker.',
  },
  shopRandomScrolls: 'Varje butik säljer dessutom slumpmässiga skriftrullar: {n}',
  laboratory:
    'Drycker som ligger i rummet {room}: {n}. En del av dem kan vara sådana som är avsatta för den våningen.',
  library:
    'Skriftrullar som ligger i rummet {room}: {n}. En del av dem kan vara sådana som är avsatta för den våningen.',
  brewQuest:
    '{seed} är vad ett av uppdragen från {wandmaker} går ut på: om du kokar dryck av det kan du inte klara det uppdraget.',
  brewMore:
    'Lägger du en trave med fler än {n} frön i {pot} på en gång går alla åt till en enda dryck. Chansen att få en slumpmässig dryck är ett delat med antalet frön, så fler frön gör den matchande drycken mer sannolik.',
  foundNone: 'Det finns ingen på våning {depth}.',
  frozenElemental: 'Monstret {elemental} tar dessutom {damage} skada i samma stund som det fryser.',
  pickRule:
    'De här ber dig välja ett föremål: {list}. Om skriftrullen är oidentifierad och du avstår från att välja och bekräftar, förbrukas den och turen går åt. En känd skriftrulle går tillbaka till ryggsäcken och ingen tur går.',
  mindVisionRule:
    'Medan du har effekten {effect} räknas alla monster på våningen, liksom {shopkeeper} om han finns där, som i synfältet för dessa: {list}',
  rageMeans:
    'Effekten {effect} hindrar dem inte från att se: det enda den gör är att de inte längre undviker fällor och andra farliga rutor när de rör sig.',
  labFloors: 'Rummet {room} finns ofta på våning {floors}.',
  foundSplit:
    'ungefär {lab} på vanliga våningar som ofta har ett laboratorium, ungefär {other} på andra vanliga våningar',
  foundEven: 'vanliga våningar, ungefär {chance}',
  quotaFloorTitle: 'Chansen att en våning får ett av de avsatta exemplaren:',
  upgradeMayStrip:
    'När ett föremål med förtrollning eller glyf uppgraderas kan den försvinna. Chanser: {page}',
  potionRulesTitle: 'Regler för alla drycker',
  scrollRulesTitle: 'Regler för alla skriftrullar',
  potionRiskTitle: 'Att dricka en oidentifierad dryck',
  scrollRiskTitle: 'Att läsa en oidentifierad skriftrulle',
  riskWhat: 'Vad som händer',
  riskShare: 'Andel',
  potionRiskNote:
    'Andelarna gäller slumpmässigt skapade drycker. Avsatta drycker som {strength} räknas inte. Sorter du redan känner till kan inte vara den okända, så andelarna ändras.',
  scrollRiskNote:
    'Andelarna gäller slumpmässigt skapade skriftrullar. Avsatta skriftrullar som {upgrade} räknas inte. Raderna överlappar. Sorter du redan känner till kan inte vara den okända, så andelarna ändras.',
  riskToxic: 'Giftig gas vid dina fötter: {potion}',
  riskParalytic: 'Förlamande gas vid dina fötter: {potion}',
  riskFlame: 'Du sätts i brand: {potion}',
  riskFrost: 'Du fryser fast: {potion}',
  riskSafe: 'Inget skadligt',
  riskChallenge: 'Monstren på våningen kommer efter dig: {scroll}',
  riskBlind: 'Du blir bländad (monster i synfältet tar skada): {scroll}',
  riskTeleport: 'Du flyttas till en annan plats på våningen: {scroll}',
  riskPick: 'Du måste välja ett föremål; avstår du och bekräftar går den till spillo: {scroll}',
  riskShop: 'En köpman i synfältet ger sig av och varorna försvinner: {scroll}',
  inGas: 'i dess gas',
  inFire: 'i elden den tänder',
  ordinaryFloors: 'En vanlig våning är en som varken är en bossvåning eller har en butik.',
  potionShopkeeper:
    'Krossar du någon av dessa på {shopkeeper} ger han sig av, och varorna försvinner: {list}',
} satisfies WikiTranslation<typeof en>;
