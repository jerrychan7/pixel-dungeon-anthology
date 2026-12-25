import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Honger wordt aan het begin van een spel gecontroleerd en daarna elke {interval} beurten ({rogue}: {rogueInterval}). Elke controle verhoogt de honger met {step}. Je bent hongerig bij {hungry} en uitgehongerd bij {starving}. Zolang je uitgehongerd bent, is er bij elke controle {chance} kans dat je {damage} gezondheid verliest.',
  eating: 'Voedsel eten, welk soort ook, duurt {eat} beurten.',
  seeds: {
    title: 'Zaden en hun planten',
    use: 'Gooi een zaad, of plant het aan je voeten, om de plant te laten groeien. Aan je voeten planten duurt {turns} beurt. De nieuwe plant gaat niet meteen af, ook niet onder een wezen of onder jou: daarna moet er iets op dat vakje stappen of vallen. De plant werkt één keer, als een wezen dat over de grond loopt of een voorwerp hem raakt, en verwelkt dan. Zwevende en vliegende wezens gaan eroverheen.',
    alchemy:
      'Doe minstens drie zaden in een {pot} om een toverdrank te krijgen. De kans op een willekeurige toverdrank is één gedeeld door het aantal zaden ({random} bij drie). Anders wordt de soort gekozen in verhouding tot het aantal zaden van elke soort dat je erin doet.',
    grass:
      'Zonder {ring} is er {chance} kans dat er een willekeurig zaad valt als je {grass} vertrapt. Een verbeterde ring verhoogt die kans. Met een aangetaste ring vallen er geen zaden en geen dauwdruppels. In de uitdaging “{noHerbalism}” valt er niets.',
    warden:
      'Als een {warden} op een plant stapt, krijgt hij het effect {barkskin} met een sterkte van een derde van de maximale gezondheid (naar beneden afgerond). Een verwelkende plant kan dan een zaad ({seed}) of een dauwdruppel ({dew}) achterlaten. Ook als hij {grass} vertrapt, krijgt hij {barkskin} met dezelfde sterkte.',
    common:
      'De verkoopprijs van een zaad is {price}. De kans dat een willekeurig zaad van een bepaalde soort is, is {chance} (nooit {rotberry}). Op een gewone verdieping is de kans dat je een bepaalde soort vindt ongeveer {found}.',
    shop: 'Als vuur, kou of gas van een plant een {shopkeeper} raakt, vertrekt de winkelier en verdwijnt alle koopwaar.',
  },
  restores: 'Honger gestild',
  points: '{points}',
  warriorMage:
    'Als een {warrior} voedsel eet dat hier staat, herstelt hij ook {heal} gezondheid. Bij een {mage} krijgt elke toverstaf dan één lading.',
  perFloor:
    'Op elke gewone verdieping wordt één portie voedsel geplaatst. De kans dat die van deze soort is, is {chance}. De vindkans hierboven is geteld over veel gegenereerde spellen en kan daarom iets afwijken. In de uitdaging “{noFood}” verandert het voedsel in goud.',
  alchemy: 'Drie zaden van deze soort in een {pot} geven {potion} met een kans van {chance}.',
  alchemyRotberry:
    'Eén zaad van deze soort met twee andere zaden in een {pot} geeft {potion} met een kans van {chance}. Het is een voorwerp voor een opdracht: als je ermee brouwt, kun je de opdracht niet meer voltooien.',
  startsWith: 'Elke held begint er met één.',
  unsellable: 'Niet te verkopen: {list}.',
  kept: 'Behouden als een {ankh} je terugbrengt: {list}.',
  poisonByDepth: 'Schade door het gif, per verdieping:',
  poisonByHealth: 'Schade door het gif, per maximale gezondheid:',
  head: {
    effect: 'Wat er gebeurt',
    maxHealth: 'Max. gezondheid',
    pile: 'Goud in een stapel',
    healed: 'Genezen',
    drops: 'Druppels in het flesje',
    healedShare: 'Genezen (deel van max. gezondheid)',
    class: 'Klasse',
    ways: 'Keuze uit',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Verder niets',
    upTo: '{buff}, tot {turns}',
    heal: 'Geneest {percent} van de maximale gezondheid',
    cure: 'Verwijdert {list}',
    barkskin: '{buff} (sterkte {percent} van de maximale gezondheid, neemt elke beurt af)',
  },
  rules: 'Algemene regels',
  found: {
    normal: 'gewone verdiepingen',
    depth: 'verdieping {list}',
    depths: 'verdiepingen {list}',
    others: 'andere verdiepingen',
    about: '{where}, ongeveer {chance}',
    sure: '{where}, altijd',
  },
  bagSlot: 'Een tas neemt zelf één plek in je rugzak in.',
  slots: 'Plekken',
  holds: 'Plaats voor: {list}.',
  byHealthPoison: 'langer bij meer maximale gezondheid',
  byHealthBarkskin: 'sterkte hangt af van maximale gezondheid',
  byDepth: 'langer op diepere verdiepingen',
  bombSurvivor: 'als het doelwit de ontploffing overleeft',
  tomeFury: 'voor berserker kiezen terwijl je zwaargewond bent',
  untilMoved: 'zolang je stilstaat',
  wardenAnyPlant: 'een wachter die op een willekeurige plant stapt',
  ChargrilledMeat: {
    '1': 'Ontstaat door {meat} te verbranden: in vuur gaart het altijd. Zolang je het effect {burning} hebt, wordt elke beurt willekeurig één voorwerp in je rugzak (niet in een tas) gekozen. Het vlees gaart alleen als het wordt gekozen.',
  },
  OverpricedRation: {
    '1': 'In de uitdaging “{noFood}” biedt de winkel in plaats hiervan goud aan.',
  },
  FrozenCarpaccio: {
    '1': 'Ontstaat door {meat} te bevriezen: in vrieskou bevriest het altijd. Als je het effect {frost} krijgt, wordt willekeurig één voorwerp in je rugzak (niet in een tas) gekozen. Het vlees bevriest alleen als het wordt gekozen.',
  },
  MysteryMeat: {
    '1': 'Rauw eten kan je schaden. Verbranden geeft {grilled} en bevriezen geeft {carpaccio}. Die zijn allebei niet schadelijk.',
  },
  Firebloom: {
    Seed: {
      '1': 'Steekt het eigen vakje in brand: een wezen daar krijgt tot {burnTurns} beurten lang het effect {burning}. Het vuur slaat over op dingen die kunnen branden.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Bevriest het eigen vakje en de vakjes eromheen die het zicht niet blokkeren (hoogstens {cells}): wezens daar krijgen {frostTurns} beurten lang het effect {frost}, of tot ze schade oplopen. Dooft ook vuur en verandert {meat} op de vloer in {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Het wezen dat erop stapt, krijgt het effect {poisoned}. Door een voorwerp verwelkt de plant alleen.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Als een wezen erop stapt, komt er een wolk vrij die zich verspreidt. Wie erin staat, krijgt {vertigoTurns} beurten lang het effect {vertigo}. Een voorwerp activeert de wolk niet.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Het wezen dat erop stapt, krijgt het effect {herbal}: het herstelt elke {every} beurten {healPercent} van de maximale gezondheid, tot het beweegt of de gezondheid vol is.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Het wezen dat erop stapt, krijgt het effect {herbalArmor}, dat blijft zolang het niet beweegt. Bij de held vangt het schade van aanvallen op, in totaal tot {blockPercent} van de maximale gezondheid. Gif en vuur houdt het niet tegen, en voor monsters doet het niets.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teleporteert het wezen dat erop stapt naar een willekeurige plek op dezelfde verdieping. Werkt ook op monsters.',
      '2': 'Op {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} en de laatste verdieping wordt niets geteleporteerd.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Een voorwerp voor de opdracht van de {wandmaker}: breng het zaad terug in ruil voor een toverstaf. Als je het oppakt, komen alle monsters op de verdieping naar je toe.',
      '2': 'De volgroeide plant laat giftig gas vrij en laat zijn zaad weer vallen. Een wezen dat hem aanraakte, krijgt {rootsTurns} beurten lang het effect {roots}.',
    },
  },
  IronKey: {
    '1': 'Opent een afgesloten deur op de verdieping waar hij is gevonden. Hij ligt op dezelfde verdieping als de deur van een {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} of {armory}. De sleutel in een {pit} ligt in de skeletresten. Daarmee kom je eruit.',
    '2': 'De deur van de eindbaasarena op {floor10} is ook afgesloten. De sleutel ligt in een kist in de kamer vóór de arena.',
  },
  GoldenKey: {
    '1': 'Opent een afgesloten kist of een kristallen kist op dezelfde verdieping. Hij is er alleen als een {vault} een afgesloten kist of kristallen kisten bevat. Sommige kluizen leggen de schat op een voetstuk. Bij twee kristallen kisten is er toch maar één sleutel, dus krijg je één van de twee.',
  },
  SkeletonKey: {
    '1': 'Buit van een eindbaas. Opent de afgesloten weg omlaag op de eindbaasverdieping.',
  },
  Keyring: {
    '1': 'Sleutels gaan er vanzelf in.',
    '2': 'Als een {ankh} je terugbrengt, ben je de sleutelring en alle sleutels erin kwijt.',
  },
  ScrollHolder: {
    '1': 'Rollen die erin zitten, kunnen niet verbranden als je in brand vliegt.',
    '2': 'In de uitdaging “{noScrolls}” biedt de winkel in plaats hiervan goud aan.',
  },
  SeedPouch: {
    '1': 'Als je hem koopt, gaan de zaden die je al bij je hebt erin. Nieuwe zaden gaan er vanzelf in.',
    '2': 'In de uitdaging “{noHerbalism}” biedt de winkel in plaats hiervan goud aan.',
  },
  WandHolster: {
    '1': 'Toverstaven die erin zitten, blijven opladen.',
  },
  CorpseDust: {
    '1': 'De {wandmaker} wil dit hebben en geeft er één van twee toverstaven voor. Het ligt in skeletresten op de verdieping.',
    '2': 'Het is vervloekt: als je de skeletresten opent waarin het zit, komt er een {wraith} vrij. Als daar geen plaats voor is, verlies je {curseDamage} van je huidige gezondheid.',
  },
  PhantomFish: {
    '1': 'De {wandmaker} wil deze vis hebben en geeft er één van twee toverstaven voor. De vis zit verstopt in water op de verdieping.',
    '2': 'Je kunt de vis ook opeten. Je krijgt dan {invisibilityTurns} beurten lang het effect {invisibility}, maar de vis is weg.',
  },
  DriedRose: {
    '1': 'De {ghost} wil deze roos hebben en geeft er een wapen of een harnas voor. Als je de opdracht hebt aangenomen, laat een van deze monsters op die verdieping de roos vallen als je het doodt: {rat}, {gnoll} of {crab}. Dat gebeurt na hoogstens {maxKills} gedode monsters.',
  },
  RatSkull: {
    '1': 'De {ghost} wil deze schedel hebben en geeft er een wapen of een harnas voor. Als je de opdracht hebt aangenomen en op die verdieping een {rat}, {gnoll} of {crab} doodt, komt de {fetidRat} tevoorschijn. Die laat de schedel vallen.',
  },
  Pickaxe: {
    '1': 'De {blacksmith} leent het je voor zijn opdracht en neemt het daarna terug. Je hakt er donker gouderts mee uit de aders in grotmuren. Hakken duurt {mineTurns} beurten (oprapen inbegrepen) en verhoogt de honger met {mineHunger}.',
    '2': 'Als wapen doet het {damage} schade en vereist het {strength} kracht. De andere versie van de opdracht vraagt je er een {bat} mee te doden, zodat er bloed aan komt.',
  },
  DarkGold: {
    '1': 'Als de {blacksmith} om donker gouderts vraagt, breng dan {wanted} stuks en het {pickaxe}. Alle stukken worden ingenomen, ook de extra stukken. In ruil hersmeedt de {blacksmith} één keer: je kiest twee voorwerpen van dezelfde soort, het voorwerp met het hoogste niveau wordt verbeterd en het andere verdwijnt. Beide moeten geïdentificeerd, niet vervloekt en niet aangetast zijn.',
  },
  DwarfToken: {
    '1': 'Als je de opdracht van de {imp} hebt aangenomen, laten de monsters die hij noemt ({golem} of {monk}) deze fiches vallen. Breng {golems} fiches als hij om de {golem} vraagt, of {monks} als hij om de {monk} vraagt.',
    '2': 'De beloning is een vervloekte ring van +{rewardLow} of +{rewardHigh}. Er wordt maar één fiche ingenomen; de rest houd je.',
  },
  Amulet: {
    '1': 'Het ligt op {lastFloor}. Als je het hebt opgepakt, kun je het spel vanuit het voorwerp beëindigen, of terug omhoog klimmen en vertrekken via de trap op de eerste verdieping.',
  },
  Ankh: {
    '1': 'Als je op het punt staat te sterven, wordt eerst een vol {vial} leeggedronken. Anders krijg je de vraag of je de {ankh} wilt gebruiken. Je keert terug met volle gezondheid en je honger weer op nul. Je houdt wat je draagt of in de hand hebt, en voorwerpen voor opdrachten en andere bijzondere voorwerpen (maar niet {rotberry}). Al het andere ben je kwijt: al je goud, je voortgang naar het volgende niveau en je tassen met alles erin, dus ook de sleutels in de {keyring}. Vloeken op gedragen voorwerpen worden verwijderd.',
    '2': 'Op een gewone verdieping kom je terug bij de ingang en worden de monsters opnieuw geplaatst. Sleutels die met de {keyring} verloren gingen, verschijnen niet opnieuw. De deuren en kisten op deze verdieping waarvoor ze nodig waren, blijven dus dicht. Op een eindbaasverdieping wordt de hele verdieping opnieuw gemaakt en begin je bij de ingang.',
  },
  ArmorKit: {
    '1': 'Buit van de {king}. De set gebruiken duurt {useTurns} beurten. Het nieuwe klassenharnas houdt de vereiste kracht, de bescherming en het symbool van het oude harnas, en je kunt er je harnasvaardigheid mee gebruiken.',
    '2': 'De bescherming wordt overgenomen zoals die op dat moment is. Bij een kapot harnas houdt het klassenharnas dus voorgoed de lagere bescherming. Herstel het harnas eerst.',
  },
  Bomb: {
    '1': 'Ontploft waar hij neerkomt, verwondt wie op dat vakje en de vakjes eromheen staat, jij ook, en vernietigt brandbare dingen. Wie gewond raakt en niet sterft, krijgt {paralysisTurns} beurten lang het effect {paralysis}. Een harnas verlaagt de schade, en als het alle schade opvangt, blijft ook het effect {paralysis} uit. Als een {shopkeeper} wordt geraakt, vertrekt de winkelier en verdwijnt alle koopwaar.',
    '2': 'Je vindt er {quantity} tegelijk.',
    '3': 'Je vindt hem in een {armory}, en hij zit ook tussen de willekeurige voorwerpen op gewone verdiepingen (op de vloer of in kisten). De schade hieronder geldt tegen een wezen zonder harnas.',
  },
  Dewdrop: {
    '1': 'Je pakt hem op door eroverheen te lopen en gebruikt hem meteen: hij geneest je. Als je gezondheid vol is en je een {vial} met plaats bij je hebt, gaat hij in het flesje.',
  },
  DewVial: {
    '1': 'Per spel verschijnt er precies één. Het ligt op de vloer, ergens van {firstFloor} tot en met {vialFloor}. Er passen {size} druppels in. Drinken duurt {useTurns} beurt en maakt het leeg, en meer druppels genezen onevenredig veel meer. Als het vol is, wordt het voor je leeggedronken als je op het punt staat te sterven.',
    '2': 'De genezen hoeveelheid wordt naar boven afgerond.',
  },
  Gold: {
    '1': 'Als je het oppakt, wordt het bij je goud opgeteld. Je geeft het uit in winkels.',
  },
  Honeypot: {
    '1': 'Gooi de pot of sla hem stuk om een {bee} vrij te laten die voor je tegen monsters vecht. De bij verliest één gezondheid bij elke actie en blijft dus niet lang leven.',
    '2': 'In een {garden} is er {inGarden} kans op zo’n pot. De pot zit ook tussen de willekeurige voorwerpen op gewone verdiepingen (op de vloer of in kisten).',
  },
  LloydsBeacon: {
    '1': 'Stel het eerst in om de plek vast te leggen waar je staat; dat duurt {useTurns} beurt. Later kun je naar die plek terugkeren, ook vanaf een andere verdieping. Terugkeren wist de plek, en je kunt het baken opnieuw instellen.',
    '2': 'Het werkt niet op eindbaasverdiepingen, of met een wezen naast je.',
  },
  TomeOfMastery: {
    '1': 'Als je het leest, krijgt je held een subklasse. Lezen duurt {turns} beurten en kan niet terwijl je verblind bent. Met een tweede boek kun je naar de andere subklasse overstappen.',
    '2': 'Helden die het meesterschapsinsigne van hun klasse al hebben verdiend, beginnen met een boek. {tengu} laat er ook een vallen, behalve als je het insigne hebt en nog geen subklasse hebt gekozen.',
    '3': 'Als je {berserker} kiest terwijl je gezondheid {furyBelow} of lager is, raak je meteen in woede.',
  },
  Torch: {
    '1': 'Aansteken duurt {useTurns} beurt en geeft {lightTurns} beurten lang het effect {light}: je ziet minstens {viewDistance} vakjes ver. Dat is van belang in de Demonenzalen, waar je minder ver ziet naarmate je dieper komt. Op elke verdieping daar ligt er een, behalve op de winkelverdieping en de eindbaasverdieping.',
  },
  Weightstone: {
    '1': 'Gebruik hem op een slagwapen of een boemerang (dat duurt {useTurns} beurten) en kies: {accuracy} meer nauwkeurigheid, of aanvallen die {delay} minder tijd kosten. Hij herstelt ook de duurzaamheid van het wapen, en een nieuwe keuze vervangt de oude.',
  },
  grassDew:
    'Zonder {ring} is er {chance} kans dat er een dauwdruppel valt als je {grass} vertrapt. Een verbeterde ring verhoogt die kans; met een aangetaste ring valt er niets. Ook in de uitdaging “{noHerbalism}” valt er niets.',
} satisfies WikiTranslation<typeof en>;
