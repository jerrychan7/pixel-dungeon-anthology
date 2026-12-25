import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Den här sidan visar hur varje boss slåss, dess siffror och vad den släpper.',
  generalRules: 'Allmänna regler',
  resistNote:
    'Motstånd: skadan från den källan blir en slumpmässig mängd mellan ingen alls och fullt värde. Immun: ingen verkan alls.',
  bossHitNote:
    'Träffchanserna på den här sidan gäller en krigare utan någon utrustning vars hjältenivå är lika med våningens nummer.',
  wipeNote: 'Utplåningens skriftrulle dödar inte de fem bossarna eller de två nävarna.',
  resists: 'Motstånd mot',
  immune: 'Immun mot',
  toxicGas: 'giftig gas',
  sleep: 'magisk sömn',
  special: 'Beteende',
  quest: 'Uppdrag',
  reward: 'Belöning',
  oneOf: 'En av',
  army: 'Odöda dvärgar',
  fistsAlive: 'Levande nävar',
  damageTaken: 'Skada den tar',
  lifeDamage: 'Våning där krukan krossades',
  onHit: 'när dess attack träffar',
  rockCondition: 'varje gång den förflyttar sig, om du står intill den',
  tomeCondition:
    'Släpps inte om hjälteklassen redan har mästerskapsemblemet och du ännu inte har valt inriktning: då börjar du omgången med boken.',
  thornsCondition: 'alltid +{level}',
  ghostWeaponCondition: 'om du väljer vapnet',
  ghostArmorCondition: 'om du väljer rustningen',
  wandCondition: 'en av de två trollstavar som erbjuds; du tar en',
  pickaxeCondition: 'utlånad för uppdraget och tas tillbaka efteråt',
  gooArena: 'När det väl har rört sig står trappan upp under vatten tills det dör.',
  gooWater: 'När det står i vatten återfår det {healing} i hälsa varje tur.',
  gooOoze: 'Dess träffar har {chance} chans att ge dig effekten {effect}.',
  gooPump:
    'När det kan attackera är chansen {chance} att det i stället pumpar upp sig i {turns} turer.',
  gooBlow:
    'Den uppumpade attacken gör {damage} skada. Intill dig är träffchansen {adjacent}. Från en ruta längre bort hoppar det fram, och då är träffchansen {leap}.',
  gooCancel: 'Om du går utom räckhåll för det går den uppumpade attacken förlorad.',
  tenguArena: 'Den dyker upp när du går in i dess kammare. Dörren förblir låst tills den dör.',
  tenguRange: 'Den kastar från vilket avstånd som helst om linjen är fri.',
  tenguJump:
    'När den ser sitt mål men inte kan attackera det teleporterar den i stället för att gå. Från och med sin attack nummer {n} teleporterar den bort i stället för att attackera om du står intill den, och börjar sedan räkna om.',
  tenguTraps:
    'Varje teleportering kan göra några inaktiva fällor till synliga giftpilfällor. Ringen längs väggarna ändras aldrig.',
  dmArena: 'Den dyker upp när du lämnar startrummet, och vägen tillbaka är stängd tills den dör.',
  dmGas: 'Den släpper ut giftig gas där den står och är immun mot den.',
  dmRocks:
    'Vid varje steg skakar den ner stenar över en av rutorna runt sig. Chansen att en viss ruta träffas är {chance}. Den som står där blir förlamad i {turns} turer.',
  dmStay: 'Den går inte medan den står intill dig.',
  dmRepair:
    'När den trampar på en inaktiv fälla reparerar den en slumpmässig mängd hälsa, mindre än den hälsa den saknar.',
  kingArena: 'Han dyker upp när du lämnar startkammaren. Dörren förblir låst tills han dör.',
  kingSummon:
    'När han har färre odöda dvärgar än tillåtet går han till en piedestal och tillkallar fler i stället för att attackera. Han växlar mellan de två piedestalerna.',
  kingBlock:
    'Han kan inte tillkalla medan någon annan står på den piedestal han vill till. Men om han attackerar en motståndare som står på den byter han till den andra piedestalen, och kan tillkalla där om den är ledig.',
  kingArmy: 'Ju mindre hälsa han har, desto fler odöda dvärgar håller han sig med:',
  kingAfter: 'Hans odöda dvärgar finns kvar när han har dött.',
  undeadStun: 'Dess träffar har {chance} chans att förlama dig i {turns} tur.',
  yogArena:
    'Den dyker upp med sina två nävar när du har gått av trappan. Trappan upp försvinner tills den dör.',
  yogStill:
    'Den rör sig inte och attackerar inte. När den skadas kommer nävarna till den. Om den dödas dör också nävarna.',
  yogShare: 'Nävarna skyddar den:',
  yogReload:
    'En bugg som har behållits från originalet: antalet nävar nollställs inte när ett sparat spel läses in. Om du går till huvudmenyn mitt i striden och läser in igen utan att starta om spelet tar Yog-Dzewa {reloaded} av skadan. Även när båda nävarna har dött tar den {after}, tills spelet startas om.',
  yogAssassin:
    'Inriktningen {assassin} gör sin extra skada vid överraskningsattacker även mot den (se {page}).',
  yogLarva:
    'Varje träff på den i närstrid eller med ett kastvapen får {larva} att uppstå intill den, om det finns plats.',
  fistWater:
    'När den står i vatten återfår den {healing} i hälsa varje tur, även över sin maxhälsa.',
  fistFire: 'Den håller rutorna runt sig i brand.',
  fistRanged:
    'Den attackerar också på avstånd när linjen är fri, med {chance} träffchans. Det tar dubbelt så lång tid.',
  larvaBorn: 'Uppstår när {yog} träffas av en närstridsattack eller ett kastvapen.',
  noArmorReduce: 'Rustningen minskar inte skadan från avståndsattacken.',
  floorsOnce: 'Högst en gång per omgång, på en av dessa våningar ({chance} vardera): ',
  ghostKinds:
    'Ett av tre uppdrag, {chance} vardera. Bara monster som dödas på spökets våning räknas.',
  ghostRose:
    '{item}: döda råttor, gnoller eller krabbor tills en av dem släpper den. Det första du dödar har chansen {chance} att släppa den, och du behöver döda högst {max}.',
  ghostRat:
    '{item}: när du har tackat ja dyker {rat} upp nästa gång du dödar ett sådant monster, och bär på föremålet.',
  ghostCurse:
    'Eller så ber spöket att bli befriat: tacka ja, så förvandlas det till {curse}. Besegra monstret och prata sedan med spöket.',
  ghostReward:
    'Välj ett vapen eller en rustning. Båda bestäms när spöket dyker upp och är identifierade när du får dem.',
  ghostEnchant:
    'Chansen att vapnet är förtrollat är ungefär {weapon}, och att rustningen har en glyf {armor}.',
  ghostNoArmor:
    'Med utmaningen ”{challenge}” är den rustning som erbjuds en försämrad tygrustning.',
  ghostLevels: 'Uppgraderingsnivå, med samma chanser för vapnet och rustningen:',
  ghostOdds:
    'Vilket föremål det blir beror på hur många exemplar av {potion} spelet har skapat dittills: ju fler, desto troligare är utrustning som kräver mer styrka. Andelar från {runs} genererade omgångar:',
  wmKinds: 'Ett av tre uppdrag. Först lottas de med chansen {chance} vardera:',
  wmBerry: '{item}: växten växer någonstans på den våningen.',
  wmDust: '{item}: i en benhög på den våningen.',
  wmFish:
    '{item}: gömd i vattnet. Om våningen har fler än {limit} vattenrutor byts det här uppdraget mot ett av de andra två.',
  wmShares: 'Räknat över hela omgångar fördelade sig uppdragen så här:',
  wmReward:
    'Lämna in föremålet och välj en av två trollstavar: en för strid eller en för annan nytta. Du ser inte vilken det är förrän du har valt. Trollstaven är identifierad.',
  wandLevels: 'Trollstavens uppgraderingsnivå:',
  wmBattle: 'Stridstrollstav, en av',
  wmOther: 'Nyttotrollstav, en av',
  bsKinds:
    'Ett av två jobb, {chance} vardera. Du får låna {pickaxe} och lämnar tillbaka den efteråt.',
  bsGold:
    'Ta med {item} ({n} st), bruten med hackan ur ådrorna på våningarna i grottorna. Han tar all malm du bär på.',
  bsMine:
    'Att bryta en ådra tar {turns} turer (inklusive att plocka upp) och ökar hungern med {hunger}, om du inte redan svälter (se {page}).',
  bsBlood: 'Eller få blod på hackan: utrusta den och ge {bat} det dödande slaget.',
  bsReward:
    'Efter jobbet, en enda gång: han smider om två föremål av samma sort, vilket tar {turns} turer. Det med högst uppgraderingsnivå (det första om de är lika) uppgraderas en nivå och det andra förstörs. Båda måste vara identifierade och möjliga att uppgradera, och inget av dem får vara förbannat eller försämrat.',
  impKinds: 'Ett av två jobb, {chance} vardera. Polletter släpps först när du har tackat ja.',
  impGolems: 'Mot golemer: ta med {item} ({n} st). Varje golem släpper en.',
  impMonks: 'Mot munkar: ta med {item} ({n} st). Varje munk släpper en.',
  impTake: {
    one: 'Han tar bara {n} pollett. Resten ligger kvar i ryggsäcken och kan säljas för {price} guld styck.',
    other:
      'Han tar bara {n} polletter. Resten ligger kvar i ryggsäcken och kan säljas för {price} guld styck.',
  },
  impReward: 'En förbannad ring, identifierad. En av dessa, {chance} vardera:',
  ringLevels: 'Ringens uppgraderingsnivå:',
  impShop: 'Hans varor står på {shop}.',
  shopLink: 'våningens sida',
  shopFloors:
    'Vad som säljs och vad det kostar står på varje våningssida. Butiker finns på våningarna: ',
  shopBuy:
    'Vissa priser beror på om du redan har identifierat drycken eller skriftrullen. Om du bär {ring} halveras priserna i butiken.',
  shopChallenge:
    'Med vissa utmaningar påslagna blir dessa varor till en guldhög på hyllan. Priset för den är {price}, så du kan helt enkelt ta den:',
  shopSell:
    'Du kan sälja till vilken köpman som helst. Priset du får ändras inte med våningen. Saker utan värde kan inte säljas.',
  shopFlee:
    'Om du attackerar honom eller ger honom någon effekt går han sin väg, och allt som är till salu försvinner.',
  shopWipe: '{scroll} får honom att försvinna och lämnar varorna fria att ta.',
  ratWhere:
    'Sover i ett dolt rum på våning {floor}, intill rummet med utgången. Han finns där i {chance} av {runs} genererade omgångar.',
  ratTalk: 'Om du talar med honom vaknar han. Han kan inte skadas.',
  ratChests:
    'Rummet har kistor. Chansen att en kista innehåller guld ({min} till {max}) är {gold}, ett vapen {weapon} och en rustning {armor}. En av kistorna är {mimic}.',
  beeFrom: 'Kommer fram när {pot} krossas.',
  beeAct:
    'Det attackerar monster som det självt kan se (det ser {view} rutor, oavsett vad du ser), och de som det träffar vänder sig mot det. Det förlorar {n} i hälsa varje gång det agerar.',
  swap: 'Om du går in i samma ruta byter ni plats.',
  beeStats:
    'Styrkan bestäms av våningen där krukan krossades: varje våning längre ner ger {step} mer i hälsa, och skadan ökar med hälsan.',
  mirrorFrom: 'Skapas av {scroll} (upp till {n}, om det finns plats) eller av {glyph}.',
  mirrorCopy:
    'Träffsäkerheten och skadan kopieras från dig när den dyker upp. Varje attack gör samma skada.',
  mirrorFrail:
    'Den har {health} i hälsa, varje attack mot den träffar och den försvinner när den har landat en träff.',
  bsRoom:
    'Han behöver ett tillräckligt stort vanligt rum. På en våning utan ett sådant kan han fortfarande dyka upp på en senare våning i den här listan.',
  beeImmune: 'Immun mot effekten {poison}.',
  mirrorImmune: 'Immun mot giftig gas och effekten {burning}.',
  charactersWipe: '{scroll} tar bort alla dessa karaktärer som finns på din våning.',
} satisfies WikiTranslation<typeof en>;
