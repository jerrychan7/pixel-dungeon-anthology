import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Alle ringen',
  looks: 'Uiterlijk vóór identificatie (elk spel anders verdeeld)',
  charges: 'Ladingen',
  recharge: 'Beurten per lading',
  mageRecharge: 'Beurten per lading (magiër)',
  uses: 'Schoten tot kapot',
  wornTurns: 'Beurten dragen tot kapot',
  never: 'Nooit',
  melee: 'Schade van dichtbij',
  notSold: 'Winkels verkopen geen toverstaven of ringen.',
  share: 'Aandeel bij willekeurige toverstaven',
  onTarget: 'Schade',
  jump: 'Schade na een sprong',
  water: 'Schade in water',
  range: 'Bereik (vakjes)',
  oneTarget: 'Eén doelwit',
  twoTargets: 'Twee doelwitten',
  threeTargets: 'Drie doelwitten',
  burning: 'Brandduur (beurten)',
  radius: 'Straal (vakjes)',
  centerDamage: 'Schade in het midden',
  edgeDamage: 'Schade aan de rand',
  paralysisChance: 'Verlamming in het midden',
  poisonTotal: 'Totale schade',
  effectTurns: 'Beurten',
  actionTime: 'Beginduur van een actie van één beurt',
  sheep: 'Schapen',
  sheepTurns: 'Schapen blijven (beurten)',
  blinkDistance: 'Afstand (vakjes)',
  reachDistance: 'Bereik (vakjes)',
  accuracy: 'Nauwkeurigheid',
  evasion: 'Ontwijking',
  actionCost: 'Tijd per actie',
  regenTurns: 'Beurten per punt gezondheid',
  hungerRate: 'Snelheid van de honger',
  wake: 'Slapende vijand wordt wakker (per beurt)',
  spot: 'Rondlopende vijand ziet je (per beurt)',
  noRingOf: '{label}, zonder de ring: {value}',
  noRing: 'Zonder de ring: {value}',
  powerBonus: 'Verandering toverstafniveau',
  resist: 'Kans om te weerstaan',
  debuffTime: 'Duur negatieve effecten',
  seed: 'Zaad',
  dew: 'Dauwdruppel',
  recharging:
    'Toverstaven in de rugzak laden ook op. Bij een magiër gaat het sneller naarmate het niveau van de toverstaf hoger is.',
  generatedWand:
    'Een willekeurig gemaakte toverstaf is +{a} ({zero}), +{b} ({one}) of +{c} ({two}).',
  meleeRule: 'Alleen de magiër kan een toverstaf als slagwapen in de hand nemen.',
  mergeExample: 'Zo maken +{a} en +{b} samen +{result}.',
  slowness:
    'Hoe meer beurten er over zijn, hoe trager het doelwit is. Het wordt weer sneller naarmate het effect afloopt, dus de “halve snelheid” uit de beschrijving in het spel klopt niet. Als je opnieuw schiet, komt er tijd bij de resterende tijd.',
  amok: 'Als je opnieuw schiet, komt er tijd bij de resterende tijd.',
  flock:
    'Schapen kun je niet doden, ze blokkeren het zicht en activeren de vallen onder zich. Op krappe plekken kunnen het er minder zijn.',
  ringBreak:
    'Ringen van +{from} of hoger slijten terwijl je ze draagt. Een kapotte ring werkt als +{broken}.',
  stackAdd:
    'De niveaus van twee ringen van deze soort worden opgeteld. Twee keer +{one} geeft {value}.',
  stackSatiety:
    'De niveaus van twee ringen van deze soort worden opgeteld. Twee keer +{one} geeft {value}.',
  stackMending:
    'De niveaus van twee ringen van deze soort worden opgeteld. Twee keer +{one} geeft {value}.',
  haste: 'Toverstaven laden er per beurt niet sneller door op en de honger groeit niet sneller.',
  shadows:
    'De tabel geldt voor een vijand op {distance} vakjes afstand die je kan zien en niet vliegt. Vijanden die dichterbij zijn, merken je makkelijker op.',
  elementsSources: 'Bronnen die je kunt weerstaan:',
  fromAvalanche: 'in het midden; verder naar buiten lager',
  missileCharges: 'Ladingen ({wand})',
  missileAt: 'Schade van {wand} +{base}',
  battlemage: 'Bonus: {name}',
  disenchant:
    'Onttover (alleen na een verbetering): de {wand} wordt vernietigd en een andere toverstaf krijgt er een niveau bij. Het kost {turns}.',
  lightning:
    'De bliksem springt naar een willekeurig wezen naast het geraakte en blijft overspringen zolang er een nieuw wezen is en er schade over is; elke keer doet hij minder schade. Ook jij kunt geraakt worden. Wezens in water krijgen dubbele schade, tenzij ze vliegen. Een {ring} kan hem weerstaan.',
  disintegration:
    'De schicht gaat door iedereen op zijn pad binnen het bereik, en met elk extra wezen krijgen ze allemaal meer schade. Hij vernietigt deuren en borden en plet hoog gras. Een {ring} verandert het bereik niet.',
  firebolt:
    'Hij steekt ook het vakje waar hij inslaat en brandbare vakjes onderweg in brand. Het effect {burning} duurt tot {turns}; het kan vroeg doven, en water blust het.',
  power:
    'Deze ring verandert schade, duur en bereik van toverstaven (niet de ladingen of het opladen, niet de schade van dichtbij en niet het bereik van de {wand}). Het effect van een toverstaf zakt nooit onder +{base}.',
  detection:
    'Als je hem aandoet, wordt er één keer gezocht. Bij twee ringen telt alleen het hoogste positieve niveau, en negatieve niveaus worden opgeteld.',
  haggler:
    'Winkelprijzen worden vermenigvuldigd met {factor}; wat je krijgt bij verkopen blijft gelijk. Hij kan niet verbeterd worden en gaat nooit kapot.',
  elements:
    'Weerstaan is geen immuniteit: als het gebeurt, doet een treffer van {amount} nog {damage}. De kolom met de duur geldt alleen voor bronnen die met deze ring rekening houden, waaronder {list}. Een vaste duur, zoals de verlamming door de {avalanche}, blijft gelijk.',
  allWands: 'Alle toverstaven',
  selfCondition: 'als het effect jezelf treft',
  searchRadius: 'Zoekstraal in vakjes (bij zoeken en lopen)',
  noticeChance: 'Kans per verborgen vakje tijdens het lopen, vergeleken met geen ring',
  herbalism:
    'Kansen elke keer dat hoog gras wordt vertrapt. Een ring met een negatief niveau stopt beide soorten buit, vervloekt of niet; een vervloekte ring met een positief niveau verhoogt de kansen nog steeds. Bij sommige uitdagingen valt deze buit helemaal niet.',
  grassWall: 'Vakjes hoog gras: op een lange muur',
  grassTarget: 'Vakjes hoog gras: op een wezen in het open veld',
  selfZap:
    'Als je richt op een muur of iets anders vlak naast je waar je niet in kunt lopen (geen gesloten deur), stopt de schicht op jezelf. Bij elke toverstaf staat wat dat doet.',
  selfHit: 'Als je op een muur naast je richt, raak je jezelf.',
  selfLightning:
    'Als je op een muur naast je richt, raakt de bliksem jou en kan hij van jou verder springen.',
  selfAvalanche: 'Als je op een muur naast je richt, vallen de rotsen om je heen en raken ze je.',
  selfRegrowth:
    'Als je op een muur naast je richt, groeit er hoog gras onder je en raak je geworteld, mits je op vloer of gras staat.',
  selfTeleport:
    'Als je op een muur naast je richt, word je naar een willekeurige plek geteleporteerd.',
  selfAmok:
    'Als je op een muur naast je richt, krijg je voor {turns} het effect {vertigo} (niet razend).',
  selfFlock: 'Als je op een muur naast je richt, verschijnen de schapen om je heen.',
  selfBlink: 'Als je op een muur naast je richt, blijf je staan waar je bent.',
  selfNothing:
    'Als je op een muur naast je richt, gebeurt er niets, maar verbruik je wel een lading.',
  teleport: 'Verbeteringen veranderen niet wat de teleportatie doet.',
  wandBreak:
    'Alleen verbeterde toverstaven slijten. Een kapotte toverstaf houdt zijn maximum aan ladingen, maar zijn effecten, schade van dichtbij en oplaadsnelheid bij de magiër vallen terug naar +{base}; het bereik van de {wand} blijft.',
  zapTime:
    'Schieten kost {turns}, ook zonder lading (dan gebeurt er niets). Een schicht vliegt voorbij een leeg vakje door tot hij een muur raakt of iets dat het zicht blokkeert, zoals een gesloten deur of hoog gras. Wezens op zijn weg houden hem tegen, behalve bij: {through}.',
  merge:
    'Smelt samen: bij twee toverstaven van dezelfde soort wordt de toverstaf waarbij je dit kiest verbruikt, en de toverstaf die je daarna aanwijst krijgt het hoogste van de twee niveaus plus één. Resterende ladingen van de verbruikte toverstaf gaan verloren. Het kost {turns}.',
  battlemageRule:
    'Raakt een {name} met een toverstaf, dan krijgt die eerst een lading (als de treffer schade doet en de toverstaf niet vol is). Daarna komt er schade bij gelijk aan de huidige ladingen, dus niets als het harnas de treffer opvangt en er geen ladingen zijn. Bij een volle toverstaf geldt de extra schade ook en slijt de toverstaf een beetje. De extra schade is hoogstens gelijk aan het maximum aan ladingen, dus bij de {wand} kan die hoger zijn.',
  regrowth:
    'Kale vloer onderweg verandert in gras. Is het vakje waar de schicht stopt vloer of gras, dan verspreidt hoog gras zich vandaar, en wie erin staat krijgt het effect {roots}. Hoeveel er groeit, hangt af van de muren eromheen.',
  avalanche:
    'De rotsen vallen waar de schicht stopt en verwonden de wezens in het gebied, jij ook. Wie het overleeft, kan {turns} verlamd raken; verdere schade kan dat eerder beëindigen. Schade en kans op verlamming nemen af met de afstand tot het midden. Elke val in het gebied wordt geactiveerd en hoog gras wordt vertrapt.',
  blink:
    'Je gaat zo ver als de schicht, tot hoogstens de afstand hieronder. Staat er een wezen in de weg, dan stop je ernaast. Bij het neerkomen kun je een val activeren of in een afgrond vallen.',
  reach:
    'Op de vakjes onderweg worden vallen geactiveerd, wordt hoog gras vertrapt en gaan open deuren dicht. Je wisselt van plaats met het eerste wezen dat de schicht tegenkomt. De eerste stapel voorwerpen houdt hem tegen: losse voorwerpen komen naar je toe; kisten, graftombes en skeletresten worden van een afstand geopend; koopwaar, afgesloten kisten en kristallen kisten blijven liggen.',
  satiety:
    'Bij +{stop} groeit de honger niet meer; komen de niveaus samen hoger uit, dan neemt de honger weer af. Ben je al uitgehongerd, dan doet de ring niets.',
  gasElectric: 'giftig gas, bliksemvallen',
  ringShare:
    '{haggler} en {thorns} verschijnen nooit willekeurig. Elk van de andere {count} ringen is {share} van de willekeurige ringen.',
  ringLevels:
    'Een willekeurig gevonden ring is {goodLevels} ({good}), of vervloekt op {badLevels} ({bad}). {haggler} en {thorns} zijn altijd +{fixed}. De opdrachtbeloning van de {imp} is hoger, maar vervloekt. Een vervloekte ring kun je pas afdoen als de vloek is verwijderd, bijvoorbeeld met de {scroll}. Een ring aandoen kost {turns}.',
  wandmakerWand:
    'Toverstaven van de {wandmaker} zijn één niveau hoger dan willekeurige toverstaven.',
  cursedPrice:
    'Prijzen bij negatieve niveaus gelden voor een vervloekte ring; is de vloek verwijderd, dan is de verkoopprijs {list}.',
  accuracyNote: 'Het getal vermenigvuldigt je nauwkeurigheidswaarde, niet de trefkans: zie {page}.',
  evasionNote:
    'Het getal vermenigvuldigt je ontwijkingswaarde, niet de kans om te ontwijken: zie {page}.',
  thorns:
    'Alleen gewone aanvallen worden teruggekaatst: een willekeurig deel van de schade die na je harnas overblijft, {damage} bij een treffer van {amount}. De bliksem die een {shaman} van een afstand gebruikt, de schicht van een {warlock}, de blik van een {eye} en de aanval van een afstand van de {fist} worden niet teruggekaatst. Deze ring kan niet verbeterd worden en gaat nooit kapot.',
  shopkeeper:
    'De {shopkeeper} vertrekt zodra schade of een effect hem treft, dus pas op met toverstaven die meerdere wezens raken.',
  effectNote: 'Een {ring} verandert de sterkte van toverstafeffecten, behalve van teleportatie.',
  poison: 'Gif doet elke beurt schade, minder naarmate het einde nadert.',
  higher: 'Bij +{level}:',
  tableTop: 'De tabellen gaan tot +{shown}; hogere niveaus volgen dezelfde regel.',
  onlyFirst:
    'Bij {power}, {elements} en {herbalism} worden twee exemplaren niet opgeteld: er werkt er maar één, meestal de ring die je het eerst hebt aangedaan. Wordt die verbeterd of gaat hij kapot, dan neemt de andere het over.',
  teleportFails: 'Teleporteren lukt niet op de laatste verdieping en op: {floors}.',
  startsWith: 'De {hero} begint er met één.',
  startsOnly: 'De {hero} begint er met één; hij verschijnt nooit willekeurig.',
  foundRange: 'ongeveer {min}–{max}%, waarvan ongeveer {vault}% in een {room}',
  foundSame: 'ongeveer {max}%, waarvan ongeveer {vault}% in een {room}',
  meatOnly: 'alleen door {meat}',
} satisfies WikiTranslation<typeof en>;
