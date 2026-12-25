import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Den här sidan visar hur varje emblem tjänas in.',
  spoilerChallenges: 'Den här sidan visar vad varje utmaning ändrar och hur poängen räknas.',
  intro:
    'Varje emblem du får behålls i alla senare omgångar. Räknarna bakom de flesta emblem börjar om från noll i varje ny omgång.',
  listTitle: 'Så döljer emblemlistan emblem',
  listRule:
    'Listan i spelet visar bara det bästa i varje grupp: den högsta nivån av ett emblem i flera steg, det senaste av bossemblemen, emblemet för alla fyra dödsorsaker i stället för de enskilda, emblemet för alla föremål i stället för de fyra identifieringsemblemen, vilket annat emblem som helst under Vinst i stället för det första amulettemblemet och emblemet för alla inriktningar i stället för det för alla klasser. Dolda emblem är ändå intjänade.',
  unlocks: 'Vad emblem låser upp',
  unlockNeeds: '{what}: kräver {badge}',
  colon: ': ',
  unlockHuntress: 'klassen {name}',
  unlockTome:
    'När en klass har plockat upp {tome} från golvet (det räknas även om väskan är full) börjar klassens senare omgångar med en sådan bok. Om du sedan når {boss} utan att ha valt inriktning släpps ingen andra bok.',
  run: 'en omgång',
  across: 'över flera omgångar',
  groupGrowth: 'Nivå, styrka, föremål',
  groupKills: 'Strider',
  groupBosses: 'Bossar',
  groupCollect: 'Samla och identifiera',
  groupDeaths: 'Dödsfall',
  groupVictory: 'Vinst',
  groupGames: 'Antal omgångar',
  level: 'Hjälten når nivån nedan.',
  strength:
    'Grundstyrkan når värdet nedan efter att du har druckit {a} eller {b}. Att vara försvagad sänker inte värdet för de här emblemen.',
  itemLevel:
    'Ha ett föremål vars nivå du känner till och som når nivån nedan. Det kontrolleras när du plockar upp, identifierar eller uppgraderar föremålet.',
  monsters:
    'Så här många fientliga monster dör i en och samma omgång. Monster som dör av fällor eller andra orsaker räknas så länge du lever.',
  piranhas: 'Antal dödade i en omgång: {piranha} × {n}.',
  night:
    'Döda {n} monster i rad på natten. En våning räknas som natt om du kom in på den före klockan {hour} lokal tid. När du öppnar ett sparat spel igen bedöms det på nytt efter vad klockan är då. Om något dödas på en våning som inte räknas som natt börjar räkningen om.',
  noKill:
    'Från det att du först når en våning tills du först når nästa djupare våning får inget fientligt monster dö någonstans i fängelsehålan. Du får emblemet när du går nedför en trappa. Om du kommer dit genom att falla, eller går från våning {shop} till nästa, får du inget direkt, men tills du når en ny, djupare våning får du det ändå om du går upp och sedan nedför trappan igen. Bossvåningar räknas inte. Om du stänger spelet och öppnar det igen försvinner både en intjänad möjlighet och den pågående sträckan.',
  combo:
    'Nå en kombination på {n} träffar med ett närstridsvapen som {gladiator}. Bara händer och kastvapen räknas inte.',
  grim: 'Träffa med ett vapen som har förtrollningen {death} och låt förtrollningen döda målet direkt.',
  rare: 'Döda vart och ett av de här sällsynta monstren minst en gång, i valfria omgångar. Ett monster som faller ner i en klyfta räknas in i antalet dödade monster men inte här. Monstren är:',
  boss: 'Döda {boss} på {floor}.',
  bossClasses: 'Döda {boss} en gång med var och en av de fyra klasserna.',
  bossSubclasses:
    'Döda {boss} en gång med var och en av de åtta inriktningarna. En hjälte utan inriktning räknas inte.',
  gold: 'Plocka upp så här mycket guld sammanlagt i en omgång. Pengar från försäljning räknas också, och det du spenderar dras inte av.',
  food: 'Ät så här många gånger i en omgång. All slags mat räknas.',
  cooked: 'Koka en dryck av frön i en alkemikruka så här många gånger i en omgång.',
  identified:
    'Känn till {n} av de {total} sorterna i en omgång. Den sista blir då känd automatiskt. Sorter du känner till från början räknas.',
  identifiedRings:
    'Känn till valfria {n} av de {total} sorterna i en omgång, trots att beskrivningen säger alla. Sorter du känner till från början räknas.',
  allItems:
    'Ha fått alla fyra identifieringsemblemen ovan, i valfria omgångar. Emblemet delas ut i den omgång där du får ett av dem när du redan har de andra tre.',
  bags: 'Skaffa alla de här väskorna i samma omgång:',
  soldOn: 'säljs i butik, våning {floors}',
  haggler:
    'Plocka upp {ring}. Den finns inte bland de slumpmässiga ringarna. Skelettdelarna efter en tidigare hjälte kan också innehålla en.',
  thorns:
    'Plocka upp {ring}. Den finns inte bland de slumpmässiga ringarna. Skelettdelarna efter en tidigare hjälte kan också innehålla en.',
  droppedBy: 'Släpps av',
  deathNote:
    'Ett dödsfall räknas bara när omgången verkligen är slut: att bli återupplivad av {ankh} räknas inte, utom när du dör av en glyf.',
  fire: 'Dö av skadan från effekten {what}.',
  poison: 'Dö av skadan från effekten {what}.',
  gas: 'Dö i giftig gas. Andra gaser räknas inte.',
  hunger: 'Svält ihjäl.',
  glyph: 'Dö av skada som orsakas av glyfen på din egen rustning: {list}.',
  fall: 'Dö av skadan när du faller ner i en klyfta.',
  yasd: 'Ha dött av eld, förgiftning, giftig gas och svält, i valfria omgångar.',
  victory: 'Plocka upp {amulet}. Du behöver inte ta dig ut levande.',
  victoryClasses: 'Plocka upp {amulet} med var och en av de fyra klasserna.',
  happyEnd: 'Bär {amulet} uppåt och lämna den första våningen.',
  champion:
    'Vinn med minst en utmaning påslagen, antingen genom att lämna fängelsehålan eller genom att avsluta spelet vid amuletten.',
  games:
    'Avsluta så här många omgångar sammanlagt: varje dödsfall eller vinst som kommer med på topplistan. Omgångar du överger räknas inte.',
  hidden: 'Dolda noteringar',
  hiddenText:
    'Vissa villkor noteras utan att ha ett eget emblem: vilka klasser som har dödat den första bossen, vilka inriktningar som har dödat den tredje, vilka klasser som har plockat upp mästerskapets bok (det ”mästerskapsemblem” som andra sidor nämner) eller amuletten, vilka sällsynta monster som har dödats och vilka väskor du har fått i den här omgången.',
  threshold: 'Krav',
  comboTable: 'kombinationstabell',
  unobtainable: 'Emblem som inte går att få',
  unobtainableText:
    'Det här emblemet finns i spelets data, men ingenting delar ut det (donationsfunktionen det hörde till ingår inte i det här spelet):',
  challengesIntro:
    'Utmaningarna låses upp när du har emblemet {badge}. Välj dem innan du börjar en ny omgång, i valfri kombination. De kan inte ändras under omgången.',
  effectsOnRecords:
    'Poängformeln och rangordningen tar ingen hänsyn till utmaningar, men guld som ersätter förbjudna föremål räknas ändå in i poängen och för guldemblemen. Emblem delas ut som vanligt, utom dem som anges under varje utmaning. En vinst ger dessutom emblemet {badge}.',
  goldTitle: 'Vad ”ersätts med guld” betyder',
  goldRule:
    'När ett förbjudet föremål skulle hamna på golvet (byte på våningen, butiksvaror, byte från monster, resultat av alkemi, något du lägger ifrån dig eller ett kast som landar) förvandlas det till guld som motsvarar försäljningspriset (ett oidentifierat föremål räknas till priset som oidentifierat). I en butik är det guldet gratis att ta. Föremål som går direkt ner i din väska ändras inte.',
  replaced: 'Ersätts med guld',
  blocks: 'Gör de här emblemen omöjliga att få',
  noFood: 'Maten du börjar med finns kvar.',
  noArmor:
    'Rustningen du börjar med ({cloth}) har du kvar. Belöningsrustningen från {ghost} är alltid {cloth} på nivå {level}. Om väskan är full hamnar den på golvet och förvandlas till guld. Klassrustning går fortfarande att göra, men dess försäljningspris är noll: när den väl hamnar på golvet (om du lägger ifrån dig den, kastar den eller tar av den med full väska) går den förlorad.',
  noHealing:
    '{well} kan fortfarande byta en annan dryck mot en läkande dryck. Andra sätt att läka påverkas inte. Emblemet {badge} går fortfarande att få: när de andra sorterna är kända blir den läkande drycken känd automatiskt.',
  noHerbalism:
    'Att trampa ner högt gräs ger inga frön och inga daggdroppar. Frön från andra källor finns kvar. {warden} får fortfarande barkhud av gräset.',
  swarm:
    'När ett sovande monster upptäcker sitt mål (oftast dig, ibland en spegelbild) kallas alla andra monster på våningen till den plats där målet är just då. {statue}, {yog}, köpmän och andra varelser som inte är fientliga bryr sig inte om kallelsen.',
  darkness:
    'Synvidden är kortare på våningarna nedan. Andra våningar är oförändrade, och det är också hur långt monstren ser. Med ljus från {torch} ser du ändå {n} rutor.',
  floorsHead: 'Våningar',
  normalHead: 'Normalt',
  darkHead: 'Med utmaningen',
  noScrolls:
    '{upgrade} går fortfarande att hitta, och {wipe} påverkas inte. {well} förvandlar {upgrade} till {enchant}. Skriftrullar som du känner till från början är fortfarande kända.',
  rankings: 'Topplista och poäng',
  scoreRule:
    'Poäng = (guld som plockats upp i omgången + hjältens nivå × djupaste nådda våning × {k}), multiplicerat med {win} vid vinst. Pengar från försäljning räknas som upplockade, och det du spenderar sänker inte poängen.',
  rankingKept:
    'Topplistan behåller {n} omgångar, sorterade efter poäng. Den senaste behålls alltid, även med låg poäng.',
  identifiedWands:
    'Känn till {n} av de {total} sorterna i en omgång. Den sista blir då känd automatiskt. Sorter du känner till från början räknas. {wand} är alltid känd och är inte en av de {total}.',
} satisfies WikiTranslation<typeof en>;
