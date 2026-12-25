import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Alla ringar',
  looks: 'Utseende innan du har identifierat dem (slumpas på nytt i varje omgång)',
  charges: 'Laddningar',
  recharge: 'Turer per laddning',
  mageRecharge: 'Turer per laddning (magiker)',
  uses: 'Användningar tills den går sönder',
  wornTurns: 'Burna turer tills den går sönder',
  never: 'Aldrig',
  melee: 'Skada i närstrid',
  notSold: 'Butiker säljer varken trollstavar eller ringar.',
  share: 'Andel av slumpmässiga trollstavar',
  onTarget: 'Skada',
  jump: 'Skada efter ett hopp',
  water: 'Skada i vatten',
  range: 'Räckvidd (rutor)',
  oneTarget: 'Ett mål',
  twoTargets: 'Två mål',
  threeTargets: 'Tre mål',
  burning: 'Brinner (turer)',
  radius: 'Radie (rutor)',
  centerDamage: 'Skada i mitten',
  edgeDamage: 'Skada i utkanten',
  paralysisChance: 'Förlamning i mitten',
  poisonTotal: 'Total skada',
  effectTurns: 'Turer',
  actionTime: 'Tid för en handling på en tur, i början',
  sheep: 'Får',
  sheepTurns: 'Fåren finns kvar (turer)',
  blinkDistance: 'Avstånd (rutor)',
  reachDistance: 'Räckvidd (rutor)',
  accuracy: 'Träffsäkerhet',
  evasion: 'Undvikande',
  actionCost: 'Tid per handling',
  regenTurns: 'Turer per hälsopoäng',
  hungerRate: 'Hungerns takt',
  wake: 'En sovande fiende vaknar (per tur)',
  spot: 'En vandrande fiende upptäcker dig (per tur)',
  noRingOf: '{label}, utan ringen: {value}',
  noRing: 'Utan ringen: {value}',
  powerBonus: 'Ändring av trollstavens nivå',
  resist: 'Chans att stå emot',
  debuffTime: 'Negativa effekters längd',
  seed: 'Frö',
  dew: 'Daggdroppe',
  recharging:
    'Trollstavar i ryggsäcken laddas också. En magiker laddar snabbare ju högre trollstavens nivå är.',
  generatedWand:
    'En slumpmässigt skapad trollstav är +{a} ({zero}), +{b} ({one}) eller +{c} ({two}).',
  meleeRule: 'Bara magikern kan utrusta en trollstav som närstridsvapen.',
  mergeExample: 'Till exempel blir +{a} och +{b} till +{result}.',
  slowness:
    'Ju fler turer som återstår, desto långsammare är målet. Det blir snabbare igen när effekten klingar av, så ”halva hastigheten” i spelets beskrivning stämmer inte. Om du avfyrar igen läggs tiden till den som återstår.',
  amok: 'Om du avfyrar igen läggs tiden till den som återstår.',
  flock:
    'Fåren kan inte dödas, skymmer sikten och utlöser fällor under sig. I trånga utrymmen kan de bli färre.',
  ringBreak:
    'Ringar på +{from} eller högre slits medan de bärs. En trasig ring fungerar som +{broken}.',
  stackAdd: 'Två ringar av den här sorten lägger ihop sina nivåer. Två +{one} ger {value}.',
  stackSatiety: 'Två ringar av den här sorten lägger ihop sina nivåer. Två +{one} ger {value}.',
  stackMending: 'Två ringar av den här sorten lägger ihop sina nivåer. Två +{one} ger {value}.',
  haste: 'Den får varken trollstavarna att laddas eller hungern att öka snabbare per tur.',
  shadows:
    'Tabellen gäller en fiende {distance} rutor bort som kan se dig och inte flyger. Närmare fiender upptäcker dig lättare.',
  elementsSources: 'Källor som du kan stå emot:',
  fromAvalanche: 'i mitten; lägre längre ut',
  missileCharges: 'Laddningar ({wand})',
  missileAt: 'Skada: {wand} +{base}',
  battlemage: '{name}: extra skada',
  disenchant:
    'Avförtrolla (bara när den är uppgraderad): {wand} förstörs och en annan trollstav uppgraderas en nivå. Det tar {turns}.',
  lightning:
    'Blixten hoppar till en slumpmässig varelse intill den som träffades och fortsätter så länge det finns någon ny och skada kvar, med mindre skada varje gång. Även du kan träffas. Varelser som står i vatten tar dubbel skada, om de inte flyger. Med {ring} kan du stå emot blixten.',
  disintegration:
    'Strålen går igenom alla i sin väg inom räckvidden, och varje ytterligare varelse gör den starkare mot alla. Den förstör dörrar och skyltar och plattar till högt gräs. {ring} ändrar inte dess räckvidd.',
  firebolt:
    'Den sätter också eld på rutan där skottet slår ner och på brännbara rutor längs vägen. Effekten {burning} varar upp till {turns}. Den kan upphöra i förtid, och vatten släcker den.',
  power:
    'Den ändrar trollstavarnas skada, varaktighet och räckvidd (inte laddningar eller uppladdning, inte skadan i närstrid och inte räckvidden hos {wand}). En trollstavs effekt sjunker aldrig under +{base}.',
  detection:
    'Den söker en gång när du tar på den. Med två ringar räknas bara den högsta positiva nivån, och negativa nivåer läggs ihop.',
  haggler:
    'Butikspriserna blir {factor} av de vanliga; det du får när du säljer är oförändrat. Den kan inte uppgraderas och går aldrig sönder.',
  elements:
    'Att stå emot är inte immunitet: när det sker gör en träff på {amount} i stället {damage} skada. Kolumnen för längd påverkar bara källor som tar hänsyn till den här ringen, bland annat {list}. Fasta längder, till exempel förlamningen från {avalanche}, ändras inte.',
  allWands: 'Alla trollstavar',
  selfCondition: 'när effekten träffar dig själv',
  searchRadius: 'Sökradie i rutor (när du söker och går)',
  noticeChance: 'Chans per dold ruta när du går, jämfört med utan ring',
  herbalism:
    'Chanser varje gång högt gräs trampas ner. En ring med negativ nivå stoppar båda sorternas byte, förbannad eller inte; en förbannad ring med positiv nivå höjer ändå chanserna. Vissa utmaningar stoppar bytet helt.',
  grassWall: 'Rutor med högt gräs: träff på en lång vägg',
  grassTarget: 'Rutor med högt gräs: träff på en varelse på öppen mark',
  selfZap:
    'Om du siktar på en vägg eller något annat alldeles intill dig som du inte kan gå in i (inte en stängd dörr) stannar skottet på dig själv. Vid varje trollstav står vad det leder till.',
  selfHit: 'Om du siktar på en vägg intill: du träffas själv.',
  selfLightning:
    'Om du siktar på en vägg intill: blixten träffar dig och kan hoppa vidare från dig.',
  selfAvalanche: 'Om du siktar på en vägg intill: stenarna faller runt dig och träffar dig.',
  selfRegrowth:
    'Om du siktar på en vägg intill: står du på golv eller gräs växer högt gräs under dig och håller fast dig.',
  selfTeleport: 'Om du siktar på en vägg intill: du teleporteras till en slumpmässig plats.',
  selfAmok: 'Om du siktar på en vägg intill: du får effekten {vertigo} (inte amok) i {turns}.',
  selfFlock: 'Om du siktar på en vägg intill: fåren dyker upp runt dig.',
  selfBlink: 'Om du siktar på en vägg intill: du står kvar där du är.',
  selfNothing: 'Om du siktar på en vägg intill: ingenting händer, men en laddning förbrukas.',
  teleport: 'Uppgraderingar ändrar inte vad teleportationen gör.',
  wandBreak:
    'Bara uppgraderade trollstavar slits. En trasig trollstav behåller sitt högsta antal laddningar, men dess effekter, skada i närstrid och uppladdningstakt hos en magiker faller tillbaka till +{base}. Räckvidden hos {wand} ändras inte.',
  zapTime:
    'Att avfyra en trollstav tar {turns}, även när ingen laddning finns kvar (då händer ingenting). Ett skott mot en tom ruta fortsätter förbi den tills det träffar en vägg eller något som skymmer sikten, till exempel en stängd dörr eller högt gräs. Varelser i vägen stoppar skottet, utom för {through}.',
  merge:
    'Slå ihop: av två trollstavar av samma sort förbrukas den där du väljer ”Slå ihop”, och den som du väljer därefter får den högsta av de två nivåerna plus en. Laddningarna som finns kvar i den förbrukade trollstaven går förlorade. Det tar {turns}.',
  battlemageRule:
    'När du som {name} träffar med en trollstav får den först en laddning (om träffen gör skada och trollstaven inte är full). Sedan läggs lika mycket skada till som den har laddningar, så inget läggs till om rustningen absorberar träffen och det inte finns några laddningar. När trollstaven är full gäller extraskadan ändå, och trollstaven slits lite. Den största extraskadan är lika med det högsta antalet laddningar, så den är större för {wand}.',
  regrowth:
    'Vanligt golv längs vägen blir till gräs. Högt gräs sprider sig från rutan där skottet slutar, om den är golv eller gräs, och den som står i det får effekten {roots}. Hur mycket som växer beror på väggarna runt omkring.',
  avalanche:
    'Stenarna faller där skottet slutar och skadar varelser i området, även dig. De som överlever kan bli förlamade i {turns}; mer skada kan häva förlamningen i förtid. Skadan och chansen till förlamning minskar med avståndet från mitten. Alla fällor i området utlöses och högt gräs trampas ner.',
  blink:
    'Du flyttas lika långt som skottet, upp till avståndet nedan. Står en varelse i vägen stannar du intill den. Där du landar kan en fälla utlösas, eller så faller du ner i en klyfta.',
  reach:
    'På rutorna längs vägen utlöses fällor, högt gräs trampas ner och öppna dörrar stängs. Den första varelsen som skottet möter byter plats med dig. Den första högen med föremål stoppar skottet: lösa föremål kommer till dig, kistor, gravar och skelettdelar öppnas på avstånd, medan varor till salu, låsta kistor och kristallkistor lämnas orörda.',
  satiety:
    'Vid +{stop} slutar hungern att öka. Går de sammanlagda nivåerna över det minskar hungern igen. När du väl svälter gör ringen ingenting.',
  gasElectric: 'giftig gas, blixtfällor',
  ringShare:
    '{haggler} och {thorns} dyker aldrig upp slumpmässigt. Var och en av de {count} andra ringarna utgör {share} av de slumpmässiga ringarna.',
  ringLevels:
    'En slumpmässigt hittad ring är {goodLevels} ({good}), eller förbannad med {badLevels} ({bad}). {haggler} och {thorns} är alltid +{fixed}. Uppdragsbelöningen från {imp} har högre nivå men är förbannad. En förbannad ring kan inte tas av förrän förbannelsen tas bort, till exempel med {scroll}. Att sätta på en ring tar {turns}.',
  wandmakerWand: 'Trollstavar från {wandmaker} är en nivå högre än slumpmässiga.',
  cursedPrice:
    'Priserna för negativa nivåer gäller en förbannad ring. När du har tagit bort förbannelsen säljs de för {list}.',
  accuracyNote:
    'Siffran multiplicerar ditt värde för träffsäkerhet, inte chansen att träffa: se sidan {page}.',
  evasionNote:
    'Siffran multiplicerar ditt värde för undvikande, inte chansen att undvika: se sidan {page}.',
  thorns:
    'Bara vanliga attacker reflekteras: en slumpmässig del av den skada som återstår efter din rustning, {damage} för en träff på {amount}. Blixten på avstånd från {shaman}, skuggskottet från {warlock}, blicken från {eye} och avståndsattacken från {fist} reflekteras inte. Ringen kan inte uppgraderas och går aldrig sönder.',
  shopkeeper:
    '{shopkeeper} ger sig av så fort skada eller en effekt når honom, så se upp med trollstavar som träffar flera varelser.',
  effectNote: '{ring} ändrar styrkan på trollstavarnas effekter, utom teleportation.',
  poison: 'Förgiftning gör skada varje tur, mindre mot slutet.',
  higher: 'Vid +{level}:',
  tableTop: 'Tabellerna går upp till +{shown}; högre nivåer följer samma regel.',
  onlyFirst:
    'Två exemplar av samma ring ({power}, {elements} eller {herbalism}) läggs inte ihop: bara det ena verkar, vanligtvis det som sattes på först. Om det uppgraderas eller går sönder tar det andra över.',
  teleportFails: 'Ingenting teleporteras på den sista våningen eller här: {floors}.',
  startsWith: 'Som {hero} har du en från början.',
  startsOnly: 'Som {hero} har du en från början. Den dyker aldrig upp slumpmässigt.',
  foundRange: 'ungefär {min}–{max}%, varav ungefär {vault}% i rummet {room}',
  foundSame: 'ungefär {max}%, varav ungefär {vault}% i rummet {room}',
  meatOnly: 'bara från {meat}',
} satisfies WikiTranslation<typeof en>;
