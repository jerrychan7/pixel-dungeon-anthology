import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'De vier klassen',
  classColumn: 'Klasse',
  health: 'Gezondheid',
  strength: 'Kracht',
  weapon: 'Wapen',
  carried: 'Ook bij zich',
  quickslot: 'Snelvak',
  known: 'Vanaf het begin bekend',
  unlock: 'Ontgrendeling',
  none: 'niets',
  always: 'vanaf het begin',
  unlockShort: 'na {boss}',
  quantity: '{item} × {n}',
  common:
    'Elke klasse begint ook met een {armor} (gedragen), een {food} en een {keyring}. Alle startuitrusting is geïdentificeerd.',
  unlockHuntress:
    'De {huntress} is vergrendeld tot {boss} (verdieping {depth}) één keer is gedood, in welk spel en met welke klasse dan ook.',
  traits: 'Klasse-eigenschappen',
  quoted: '“{text}”',
  warrior1: 'Kracht is {str}; de anderen beginnen met {base}.',
  warrior2: 'Het wapen {sword} kan worden hersmeed: zie {upgrading}.',
  warrior3:
    'Bij het gooien wordt de nauwkeurigheid berekend alsof het wapen {points} meer kracht vereist. Schade en werptijd veranderen niet.',
  warrior4: 'Elk voedsel dat je eet, herstelt ook tot {heal} gezondheid.',
  warrior5: 'De {potion} is vanaf het begin geïdentificeerd.',
  mage1: 'De {wand} kan worden onttoverd: zie {upgrading}.',
  mage2:
    'Bij een magiër laden alleen verbeterde toverstaven sneller op: de tijd voor één lading is {base} beurten, gedeeld door de vierkantswortel van “niveau van de toverstaf plus één”. Een toverstaf die niet is verbeterd, laadt precies even snel op als bij ieder ander, ook de startstaf, al zegt de tekst van het spel dat niet. Een kapotte toverstaf telt als niet verbeterd.',
  chargeLevel: 'Niveau van de toverstaf',
  chargeMage: 'Magiër: beurten per lading',
  chargeOther: 'Anderen',
  mage3:
    'Elk voedsel dat je eet, herstelt {charge} lading in elke toverstaf die je bij je hebt, gedragen of in de rugzak.',
  mage4:
    'Alleen een magiër kan een toverstaf als wapen in de hand nemen. Die vereist dan geen kracht; zie {wands} voor de schade van dichtbij.',
  mage5: 'De {scroll} is vanaf het begin geïdentificeerd.',
  rogue1: 'De startring is de {ring} +{level}, al omgedaan.',
  rogue2:
    'Als je een ring van een onbekende soort omdoet, weet je meteen welke soort het is, maar niet het niveau.',
  rogue3:
    'Elk punt kracht boven wat het gedragen harnas vereist, geeft {bonus} extra ontwijking. Dit werkt met elk harnas; bij een lichter harnas heb je alleen meer overtollige kracht. De tekst van het spel noemt alleen lichte harnassen.',
  rogue4:
    'De kans om tijdens het lopen een verborgen vakje op te merken is hoger: {low} op niveau {first} en {high} vanaf niveau {last}, tegenover {otherLow} en {otherHigh} voor de andere klassen. Na het laden van een opgeslagen spel wordt de kans berekend alsof je op niveau {first} bent; zie {noticing}.',
  rogue5: 'De honger groeit om de {rogue} beurten in plaats van om de {other}. Zie {hunger}.',
  rogue6: 'De {scroll} is vanaf het begin geïdentificeerd.',
  huntress1: 'De gezondheid bij het begin is {health} in plaats van {base}.',
  huntress2:
    'De {boomerang} komt terug na een worp en kan, anders dan andere werpwapens, worden verbeterd.',
  huntress3:
    'Overtollige kracht geeft extra schade met werpwapens en niet met slagwapens, andersom dan bij de andere klassen. Bij het gooien worden nauwkeurigheid en snelheid ook berekend alsof het wapen {points} minder kracht vereist.',
  huntress4:
    'Een dauwdruppel herstelt {extra} gezondheid meer: {near} op de verdiepingen {first} tot en met {every} en {far} vanaf verdieping {from}, waar anderen {otherNear} en {otherFar} krijgen.',
  huntress5: 'Monsters op precies {distance} vakjes afstand zijn zelfs door muren heen zichtbaar.',
  throwEquip:
    'De {rogue} en de {huntress} kunnen ook werpwapens als wapen in de hand nemen; andere klassen niet.',
  armorTitle: 'Harnasvaardigheid',
  armorFrom: 'De vaardigheid hoort bij dit harnas: {armor}.',
  subclassTitle: 'Subklassen en het Boek van Meesterschap',
  tomeWhere:
    'Een subklasse krijg je door het {tome} te lezen; elke klasse heeft er twee om uit te kiezen. {tengu}, de eindbaas van verdieping {depth}, laat het vallen, met de uitzondering hieronder.',
  tomeBadge:
    'Als je voor het eerst zo’n boek oppakt, krijg je het meesterschapsinsigne van de klasse.',
  choices: 'Subklassen: {first}, {second}.',
  gladiator:
    'Alleen treffers met een slagwapen tellen (niet met blote handen, toverstaven of werpwapens). Vanaf treffer nummer {from} van een combo voegt elke treffer een deel van zijn schade na aftrek van het harnas toe: eerst {bonus}, en {step} meer bij elke volgende treffer. Een combo breekt af als de volgende treffer te laat komt. Zie {combo}.',
  berserkerFury:
    'Als je na verlies van gezondheid nog {share} van je maximum of minder over hebt, krijg je het effect {fury}: schade × {factor}, met slagwapens, blote handen en werpwapens, tot je gezondheid weer boven {share} is. Je krijgt het ook als je deze subklasse kiest met {share} of minder, of als de gezondheid die de heldensprong kost je daar brengt.',
  berserkerSpeed:
    'Als er minstens {from} wezens op de vakjes om je heen staan, vrienden meegerekend (de tekst van het spel zegt vijanden), val je van dichtbij sneller aan. Een aanval duurt {two} korter bij {from} wezens, {each} korter voor elk wezen meer, en {eight} korter als alle acht vakjes bezet zijn. Gooien verandert niet. Zie {speed}.',
  warlock:
    'Wordt geactiveerd telkens als je ervaring krijgt, ook door de {experience}; de tekst van het spel zegt na het doden van een vijand, maar een vijand doden die geen ervaring geeft, doet niets. Je herstelt {min} gezondheid op de verdiepingen {first} tot en met {every}, elke {every} verdiepingen daarna {step} meer, en {max} vanaf verdieping {from}. Ook gaat je honger {hunger} beurten terug.',
  battlemage:
    'Vereist een toverstaf als wapen. Een treffer die schade doet, herstelt eerst {charge} lading van de staf en telt dan de huidige ladingen bij de schade op: van {empty} met een lege toverstaf tot het maximale aantal ladingen van de staf ({cap} voor de startstaf, hoogstens {most} na verbeteringen). Een volle toverstaf krijgt geen lading en verliest, als hij verbeterd is, een punt duurzaamheid.',
  battlemageMark: 'Een rake worp zet de vijand ook in het vizier, zoals bij de {sniper}.',
  assassin:
    'Aanvallen van dichtbij (ook met blote handen) en met werpwapens doen extra schade aan een monster dat je niet heeft opgemerkt, en een hardere treffer kan er meer bij krijgen: een treffer die {damage} schade zou doen, krijgt er bijvoorbeeld {min} tot {max} bij. Schoten met een toverstaf krijgen geen bonus. Deze extra schade geldt niet voor: {exempt}. Zie {surprise}.',
  freerunnerSpeed:
    'Zolang je niet uitgehongerd bent en je kracht genoeg is voor je harnas, beweeg je met {speed} keer de normale snelheid.',
  freerunnerEvasion:
    'Onder dezelfde voorwaarden geldt ontwijking × {evasion} zolang je ergens naartoe onderweg bent, ook als je erheen loopt om aan te vallen of iets op te pakken. Als je geraakt wordt, stop je met lopen, en de bonus is weg tot je weer loopt. Als je stilstaat of aanvalt vanaf je plek, krijg je geen bonus.',
  sniper:
    'Werpwapens negeren het harnas van het doelwit. Een rake worp zet het doelwit in het vizier gedurende {mark} keer de gewone aanvalstijd van het wapen; als je volgende worp op dat doelwit gericht is, duurt die {half} van de gewone tijd. Na je volgende worp, naar welk wezen dan ook, is het oude doelwit niet meer in het vizier. Aanvallen van dichtbij, ook met spookklingen, profiteren hier niet van.',
  wardenBark:
    'Als je in hoog gras of op een plant stapt, krijg je het effect {barkskin} ter waarde van een derde van je maximale gezondheid (naar beneden afgerond); die waarde komt bij het harnas en daalt elke beurt met één.',
  wardenLoot:
    'Telkens als een plant wordt geactiveerd, door wie of wat ook, kan die een zaad (kans: {seed}) en een dauwdruppel (kans: {dew}) achterlaten. Hoog gras geeft niets extra’s.',
  allTitle: 'Voor alle helden',
  growth:
    'Elk niveau verhoogt de maximale gezondheid, nauwkeurigheid en ontwijking, niet de kracht. Hoeveel erbij komt en hoeveel ervaring elk niveau kost, staat in {levels}.',
  cap: 'Er is geen hoogste niveau. Als je boven niveau {limit} bent, geeft geen enkel monster meer ervaring; de {experience} verhoogt je niveau nog wel.',
  searching:
    'Zoeken controleert de vakjes tot {distance} vakjes ver en vindt altijd wat daar verborgen is. Het duurt {turns} beurten als er niets te vinden is; als er wel iets is, kan het {long} beurten duren: de kans is {low} op niveau {first} en {high} vanaf niveau {last} ({rogueLow} en {rogueHigh} voor de {rogue}). De {ring} verandert de afstand. Dingen opmerken tijdens het lopen: {noticing}.',
  regeneration:
    'Je herstelt {health} gezondheid per {turns} beurten, tenzij je uitgehongerd bent. Zie {regen}.',
  strengthLinks: 'Kracht: de {potion} verhoogt die; zie {short} en {damage}.',
  lowStrength: 'te weinig kracht',
  spareStrength: 'je schade',
  comboLink: 'de combotabel',
  armorShared: 'Alle harnasvaardigheden',
  armorKit:
    'Een klassenharnas maak je met de {kit} die de {king} op verdieping {depth} laat vallen.',
  upgradingSection: '“Voorwerpen verbeteren”',
  noticingSection: '“Verborgen dingen opmerken”',
  levelsSection: '“Ervaring en heldenniveaus”',
  wandsLink: 'de pagina over toverstaven',
} satisfies WikiTranslation<typeof en>;
