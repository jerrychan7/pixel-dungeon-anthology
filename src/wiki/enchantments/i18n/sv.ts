import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Förtrollningar sitter på vapen och kan slå till när du träffar. Glyfer sitter på rustningar och kan slå till när du träffas. Ett föremål har bara en åt gången.',
  sources:
    'Källor: när du läser {scroll} får ett närstridsvapen, {boomerang} eller en rustning en förtrollning eller glyf. En som redan finns byts mot en annan. Skriftrullen tar också bort förbannelsen och reparerar föremålet helt. Närstridsvapen och rustningar som du hittar kan redan ha en (vapen: {weapon}, rustningar: {armor}). Vapnet hos {statue} är alltid förtrollat.',
  price:
    'Förtrollade närstridsvapen och rustningar med glyf, utom klassrustningar, är värda {percent} mer.',
  broken:
    'En nivå under noll räknas som noll för chanser och effekter, och det gör även ett trasigt föremål.',
  blockTitle: 'Rustningar med glyf absorberar mer',
  block:
    'Oavsett vilken glyf det är kan en rustning med glyf absorbera mer skada. Klassrustningen behåller det skydd den hade när den gjordes: en glyf som läggs till senare höjer det inte.',
  classGold: 'Klassrustning kostar {gold} guld per träff.',
  extraBlock: 'Extra absorberad skada (högst)',
  weaponList: 'Vapenförtrollningar',
  glyphList: 'Glyfer för rustningar',
  glow: 'Sken',
  share: 'Andel vid slumpmässigt val',
  harmsYou: 'Kostnad eller risk för bäraren',
  yes: 'Ja',
  fast: ' (blinkar snabbare)',
  statuses: 'Statuseffekter:',
  immune: 'Ingen effekt på:',
  partly: 'Verkar bara delvis på:',
  extraDamage: 'Extra skada',
  setOnFire: 'Chans att sätta eld',
  poisonTotal: 'Total giftskada',
  healUpTo: 'Helar upp till (andel av gjord skada)',
  hitDamage: 'Skada från träffen',
  picked: 'Verkar som',
  averageExtra: 'Extra skada i snitt',
  rooted: '{roots} (turer)',
  shield: 'Skada som absorberas',
  attackerCharmed: 'Angriparen: {charm}, varaktighet',
  youCharmed: 'Du: {charm}, varaktighet',
  attackerFrozen: 'Angriparen: {freeze}, varaktighet',
  youBurn: 'Du: {burn}, varaktighet',
  upTo: 'upp till {turns}',
  armorColumn: 'Rustningar',
  goldPerHit: 'Guld per träff du tar',
  onAttacker: 'På angriparen',
  onWearer: 'På bäraren',
  whenHeroHit: 'När {statue} använder den mot dig',
  fire: 'Gör extra eldskada och kan ge målet effekten {burn}.',
  poison:
    'Ger målet effekten {poison}. Målet tar skada varje tur. Om effekten ges igen börjar tiden om; den läggs inte ihop.',
  death:
    'Försöker döda målet direkt. Fiender som har motstånd tar i stället en slumpmässig mängd skada, från ingen alls upp till sin nuvarande hälsa. Immuna fiender tar ingen skada. När {statue} använder den mot dig kan den också döda dig direkt.',
  paralysis: 'Ger målet effekten {paralysis}. Skada kan få effekten att upphöra i förtid.',
  slowness: 'Ger målet effekten {slow}. Ju längre tid som är kvar, desto långsammare blir målet.',
  leech:
    'Varje träff återställer en slumpmässig mängd av din hälsa, från ingen alls upp till andelen nedan. Hälsan kan inte gå över maxhälsan.',
  shock:
    'En blixt träffar målet och gör extra skada, mindre än halva träffens skada (minst ett). Sedan hoppar den till varelser intill, vän som fiende. Varje stöt är minst hälften så stark som den förra men svagare än den, så kedjan tar slut. Den hoppar aldrig tillbaka till angriparen. Skadan i vatten fördubblas.',
  instability:
    'Varje träff verkar som en av de andra förtrollningarna, vald slumpmässigt. Chansen nedan är att den valda förtrollningen utlöses.',
  horror:
    'Ger effekten {fear} så att målet flyr. Varje gång läggs {terror} turer till. Om målet tar skada när mindre än {terror} turer är kvar upphör effekten alltid. Med minst {terror} turer kvar finns den kvar. När {statue} använder den mot dig ger den i stället effekten {dizzy}, {vertigo} turer varje gång.',
  luck: 'Slumpar din skada på nytt, en gång mer än uppgraderingsnivån. Varje ny slumpning sänks med sitt nummer (den första med ett, den andra med två och så vidare) och det bästa resultatet gäller. De nya slumpningarna minskas inte av målets rustning, så mål med rustning ger större vinst, och ett bättre vapen ger större vinst.',
  tempering:
    'Varje träff återställer hållbarhet ({restored} poäng), så ett vapen som fortfarande fungerar slits inte tills det går sönder. Ett trasigt vapen lagas inte.',
  affection:
    'En angripare intill kan få effekten {charm}, och du får den också av angriparen. Så länge du har effekten kan du inte attackera den fienden i närstrid. Kastvapen och trollstavar fungerar som vanligt. Om effekten ges igen läggs tiden till den som är kvar. Chansen slutar öka vid {level}.',
  antiEntropy:
    'Kan ge en angripare intill effekten {freeze} och dig effekten {burn}. Om den frusna angriparen tar skada tinar den upp.',
  autoRepair:
    'Varje träff du tar kostar guld och återställer en poäng hållbarhet. Samma träff sliter sedan på rustningen som vanligt, så i praktiken slutar rustningen att slitas. En trasig rustning lagas inte. Du betalar även när rustningen är oskadd, och för en rustning som aldrig har uppgraderats eller är försämrad, som inte slits alls. Utan tillräckligt med guld händer ingenting.',
  bounce:
    'Kan knuffa bort en angripare intill en ruta, om rutan bakom är ledig. Fällor och klyftor räknas som lediga, så angriparen kan utlösa en fälla eller falla ner (flygande fiender faller inte).',
  displacement:
    'Kan teleportera dig till en slumpmässig ledig ruta i synfältet. Ju mer ledigt golv du ser, desto större är chansen att det lyckas. Gör ingenting på bossvåningar.',
  entanglement:
    'Kan ge dig effekten {roots} och effekten {shield}, som absorberar skada från vanliga attacker tills du flyttar dig. Skyddet stoppar inte gas, eld eller magi, och inte heller träffen som utlöste det. På högre nivåer är du fastrotad kortare tid. Medan du svävar blir du inte fastrotad.',
  metabolism:
    'Kan göra om mat till hälsa: helar mindre än {share} av din maxhälsa och kostar lika mycket hunger som {turns} turer. Gör ingenting när du svälter eller har full hälsa.',
  multiplicity:
    'Om det finns plats kan {image} skapas intill dig, till priset av upp till {share} av din maxhälsa. Det kan döda dig.',
  potential:
    'När en fiende intill träffar dig kan en blixt slå ner i er båda. Fienden tar högst lika mycket skada som träffen gjorde, och du tar högst lika mycket som fienden tog.',
  stench:
    'Kan släppa ut giftig gas under en angripare intill. Gasen sprider sig och kan skada även dig.',
  viscosity:
    'Kan hålla tillbaka skadan från en träff och ge dig den senare, {n} poäng per tur. Skadan läggs ihop.',
  orange: 'orange',
  indigo: 'mörkviolett',
  black: 'svart',
  gold: 'gul',
  darkRed: 'mörkröd',
  blue: 'blå',
  darkGrey: 'mörkgrå',
  brightGreen: 'klargrön',
  dustyPink: 'gammelrosa',
  white: 'vit',
  pink: 'rosa',
  deepBlue: 'djupblå',
  beige: 'beige',
  skyBlue: 'himmelsblå',
  red: 'röd',
  green: 'grön',
  purple: 'lila',
  lightBlue: 'ljusblå',
  darkGreen: 'mörkgrön',
  rulesTitle: 'Allmänna regler',
  higher: 'Vid {level}:',
  glyphTrigger:
    'Glyfer reagerar bara på en fiendes vanliga attack som träffar. Fällor, gas, eld och magi, till exempel skott och strålar, utlöser dem inte.',
  weaponSelf:
    'Förtrollningen på ditt eget vapen skadar dig inte direkt. Ett mål som sätts i brand på något brännbart kan ändå starta en eld som bränner dig.',
  instabilityScene:
    'Beräknat för {sword} med precis tillräcklig styrka, ett mål utan rustning och dig med mindre än full hälsa: skadan från {sword} avgör hur ofta vissa av de valda förtrollningarna slår till, och vid full hälsa slår den livsugande aldrig till.',
  luckStrength: 'Tabellerna utgår från precis tillräcklig styrka för vapnet.',
  luckBare: '{sword} mot ett mål utan rustning:',
  luckArmored: '{sword} mot ett mål med samma rustning som {foe} (absorberar upp till {n}):',
  frozenElemental: 'När {elemental} fryses tar monstret också {damage} skada.',
  openCells: 'Lediga rutor: {cells}',
  transmutation:
    'Förvandlingens brunn förvandlar ett förtrollat närstridsvapen (inte {sword}) till ett annat med en ny slumpmässig förtrollning.',
  classLevel:
    'Klassrustningen behåller inte nivån hos rustningen den gjordes av och kan inte uppgraderas, så dess glyf verkar alltid som i kolumnen {level}.',
  glyphShare: 'Vid slumpmässigt val har alla glyfer samma andel: {share}.',
  immuneAttacker: 'Ingen effekt på de här angriparna (du kan fortfarande drabbas):',
  durationTurns: 'Varaktighet (turer)',
  loss: 'Uppgradering kan ta bort en förtrollning eller glyf. Chanserna finns på sidan {page}.',
  ignoresCharm: 'De här fienderna fortsätter att attackera dig även när de är tjusade:',
  always: 'Chansen är {chance} på alla nivåer.',
  sameExtra: 'Extra skada i snitt: {n} på alla nivåer.',
  pumped: 'När {goo} pumpar upp sig till en attack bryr det sig inte heller om att vara tjusat.',
} satisfies WikiTranslation<typeof en>;
