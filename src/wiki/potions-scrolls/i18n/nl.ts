import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Mogelijke uiterlijken',
  scrollLooks: 'Mogelijke runen',
  drinking: 'Drinken',
  throwing: 'Gooien',
  reading: 'Lezen',
  where: 'Waar te krijgen',
  potionShare: 'Aandeel in willekeurige toverdranken',
  scrollShare: 'Aandeel in willekeurige rollen',
  notRandom: 'verschijnt nooit willekeurig',
  notSold: 'niet te koop',
  startKnown: 'Vanaf het begin geïdentificeerd bij: {classes}',
  region: 'Verdiepingen',
  count: 'Aantal',
  average: 'Gemiddeld',
  quota: 'Apart gehouden voor elke regio, geteld over een heel spel:',
  lost: 'Verdieping {depth} plaatst nooit wat ervoor apart is gehouden, dus dat deel gaat verloren.',
  inShop: 'Elke winkel verkoopt er minstens {n}.',
  inRoom: 'Op een verdieping met deze kamer ligt er ook één exemplaar: {room}',
  brew: '{pot}: {n} van deze zaden geven {chance} kans op deze toverdrank: {seed}',
  brewOne:
    '{pot}: één zaad van deze soort met {others} andere zaden geeft {chance} kans op deze toverdrank: {seed}',
  fromWell: 'Je krijgt dit door het volgende in een {well} te gooien: {from}',
  fromAltar: 'Beloning voor het offeren van genoeg wezens in deze kamer: {room}',
  noHealing: 'Met de uitdaging {challenge} wordt hij vervangen door goud.',
  potionRandom:
    'Welke kleur bij welke toverdrank hoort, wordt elk spel opnieuw willekeurig bepaald. Zolang je een toverdrank niet kent, heet hij naar zijn kleur.',
  potionUnknownPrice: 'Elke niet-geïdentificeerde toverdrank is evenveel waard:',
  potionThrowRule:
    'Een gegooide toverdrank breekt waar hij neerkomt. In een put of een afgrond breekt hij niet. Een toverdrank aan je eigen voeten gooien is hetzelfde als hem drinken.',
  potionAsk:
    'Bij een bekende toverdrank vraagt het spel eerst om bevestiging als je {harmful} wilt drinken of {helpful} wilt gooien.',
  potionWell:
    'Een toverdrank die je in een {well} gooit, komt er als een andere uit. De uitzonderingen: {strength} en {might} komen er allebei uit als {might}.',
  healDrink: 'Herstelt alle gezondheid en verwijdert: {effects}',
  expDrink: 'Je gaat {n} niveau omhoog.',
  strengthDrink: 'Kracht +{n}, voorgoed.',
  mightDrink: 'Kracht +{str} en maximale gezondheid +{hp}, voorgoed.',
  buffDrink: 'Je krijgt {turns} beurten lang het effect {effect}.',
  invisibilityEnds:
    'Met een vijand in zicht eindigt het als je van dichtbij aanvalt, een toverstaf gebruikt, een rol leest of de heldensprong van het krijgersharnas gebruikt. Werpwapens beëindigen het niet.',
  noEffectThrown:
    'Gooi je deze ergens anders dan aan je eigen voeten, dan breken ze alleen, zonder effect op wie dan ook, en blijven ze niet geïdentificeerd: {list}',
  breaksInSight: 'Als je een van deze ziet breken, is die geïdentificeerd: {list}',
  asDrunk: 'Als je een van deze drinkt, breekt de toverdrank aan je eigen voeten: {list}',
  gasSpread:
    'Laat een wolk vrij die zich verspreidt. In open ruimte beslaat de wolk tot {tiles} vakjes en is hij na ongeveer {turns} beurten weg; muren veranderen beide.',
  toxicHurts:
    'Wezens in de wolk, jij ook, krijgen elke beurt schade, tenzij ze immuun zijn. De schade stijgt met de maximale gezondheid en de verdieping:',
  maxHealth: 'Max. gezondheid {n}',
  paralyses:
    'Wezens in de wolk, jij ook, krijgen het effect {effect}, tenzij ze immuun zijn. Na het verlaten van de wolk houdt het nog {turns} beurten aan. Schade kan het eerder beëindigen.',
  gasesCancel:
    'Waar ze elkaar raken, verdrijft het gas van de {toxic} dunner gas van de {paralytic} en wordt zelf niet dunner.',
  flameBreaks:
    'Zet het vakje in brand. Is er niets om te verbranden, dan duurt het vuur {turns} beurten. Vuur slaat over op brandbare dingen ernaast, zoals gras en deuren.',
  burningDoes:
    'Een wezen in het vuur krijgt het effect {effect}, tenzij het immuun is: {damage} schade per beurt, hoogstens {turns} beurten lang. Water dooft het, tenzij je zweeft. Terwijl je brandt, kunnen losse rollen in je rugzak verbranden.',
  frostBreaks:
    'Bevriest de vakjes tot {reach} stappen ver, niet door muren heen, en dooft daar het vuur.',
  frozenDoes:
    'Wezens daar, jij ook, krijgen {turns} beurten lang het effect {effect}, tenzij ze immuun zijn, en kunnen niets doen. Elke schade beëindigt het. Bevriezen beëindigt ook het branden.',
  purityClears:
    'Verwijdert het gas van de {toxic} en de {paralytic} tot {reach} stappen ver. De toverdrank wordt alleen geïdentificeerd als er gas te verwijderen was of als jij binnen dat bereik bent.',
  scrollRandom:
    'Welke rune bij welke rol hoort, wordt elk spel opnieuw willekeurig bepaald. {wipe} ziet er altijd hetzelfde uit.',
  scrollUnknownPrice: 'Elke niet-geïdentificeerde rol is evenveel waard:',
  scrollRule:
    'Lezen kost een beurt en identificeert de rol ({mirror} alleen als er minstens één {image} verschijnt). Zolang je verblind bent, kun je niet lezen.',
  scrollBurns:
    'Rollen die los op de vloer liggen, verbranden in vuur, behalve {wipe}. Rollen in een {holder} zijn veilig als je brandt.',
  scrollChallenge:
    'Met de uitdaging {challenge} worden rollen vervangen door goud, behalve {upgrade} en {wipe}.',
  identifyRead: 'Kies één voorwerp om het te identificeren.',
  mappingRead: 'Onthult de hele verdieping, ook verborgen deuren en vallen.',
  rechargeRead: 'Vult de ladingen van elke toverstaf die je bij je hebt.',
  uncurseRead:
    'Verwijdert de vloek van wat je draagt en van wat direct in je rugzak zit (niet in de tassen daarin), en beëindigt het effect {effect}.',
  teleportRead: 'Verplaatst je naar een willekeurige plek op deze verdieping.',
  teleportFails:
    'Op deze verdiepingen word je niet verplaatst, maar is de rol wel verbruikt: {floors}',
  challengeRead:
    'De monsters op de verdieping komen te weten waar je bent en gaan daarheen, en elke {mimic} onthult zich. Monsters in zicht krijgen ook het effect {effect}, evenveel beurten als ze stappen van je vandaan zijn.',
  terrorRead:
    'Monsters in zicht krijgen {turns} beurten lang het effect {effect} en vluchten voor je. Schade na de eerste beurt beëindigt het.',
  lullabyRead: 'Monsters in zicht vallen in slaap tot iets ze wekt.',
  psionicRead:
    'Monsters in zicht krijgen schade en {target} beurten lang het effect {effect}. Jij krijgt het effect ook, {hero} beurten lang.',
  psionicDamage: 'De schade hangt af van de maximale gezondheid van het monster:',
  mirrorRead:
    'Maakt hoogstens {images} kopieën van jezelf ({image}) op vrije vakjes naast je. Ze glijden een voor een uit je en vechten tegen monsters die ze zelf kunnen zien.',
  mirrorImage:
    'Elke kopie heeft {health} gezondheid en verdwijnt na één eigen treffer. Ze heeft jouw nauwkeurigheid en doet vaste schade, één keer willekeurig bepaald toen ze verscheen. Het gas van de {toxic} en het effect {burning} deren haar niet.',
  upgradeRead:
    'Kies een voorwerp: de rol geeft het {n} niveau erbij en verwijdert elke vloek. Een kapot voorwerp wordt hersteld in plaats van een niveau te krijgen.',
  enchantRead:
    'Kies een wapen of harnas: de rol geeft het een willekeurige betovering of een willekeurig symbool, verwijdert elke vloek en herstelt het.',
  wipeRead:
    'Doodt de wezens op de verdieping, behalve eindbazen. Ook opdrachtgevers en winkeliers gaan dood. Voor ervaring en buit gelden de gewone regels.',
  wipeShop:
    'Koopwaar wordt gratis, en elke {mimic} in de vorm van een kist wordt een gewone stapel voorwerpen.',
  wipeBurns:
    'Los in je rugzak terwijl je brandt: als het vuur deze rol kiest, is er {chance} kans dat de rol verbrandt.',
  wipeBag: 'De rol gaat net als andere rollen in de {holder}, waar je eigen brand er niet bij kan.',
  shopkeeper:
    'Als je een van deze leest met een {shopkeeper} in zicht, vertrekt de winkelier en verdwijnt alle koopwaar: {list}',
  unaffected: 'Heeft geen effect op: {list}',
  resisted: 'Doet mogelijk minder schade aan: {list}',
  whenDrunk: 'bij het drinken',
  inFrost: 'binnen het bevriezende gebied',
  rageCondition: 'monsters in zicht; aantal beurten gelijk aan de afstand in stappen',
  onEnemies: 'monsters in zicht',
  onYou: 'de lezer',
  shopOnFloors: 'Winkelprijs op verdiepingen {floors}',
  immunityBlocks:
    'Zolang je immuun bent, deert het gas van de {gas} je niet en krijg je deze effecten niet: {list}',
  images: 'Ook je {image} in zicht wordt geraakt door: {list}',
  deaf: 'Deze komen niet: {list}',
  wipeSkeleton: 'Een {skeleton} barst nog steeds uiteen als het sterft en kan je verwonden.',
  noneChance: 'Helemaal geen',
  shopRandomPotions: 'Elke winkel verkoopt ook willekeurige toverdranken: {n}',
  shopRandomScrolls: 'Elke winkel verkoopt ook willekeurige rollen: {n}',
  laboratory:
    'Toverdranken die in een {room} liggen: {n}. Daarbij kunnen exemplaren zijn die voor die verdieping apart zijn gehouden.',
  library:
    'Rollen die in een {room} liggen: {n}. Daarbij kunnen exemplaren zijn die voor die verdieping apart zijn gehouden.',
  brewQuest:
    '{seed} is waar een van de opdrachten van de {wandmaker} om vraagt: verwerk je het tot een drank, dan kun je die opdracht niet meer voltooien.',
  brewMore:
    'Doe je een stapel van meer dan {n} zaden in één keer in de {pot}, dan worden ze allemaal gebruikt voor één toverdrank. De kans op een willekeurige toverdrank is één gedeeld door het aantal zaden, dus met meer zaden is de bijpassende toverdrank waarschijnlijker.',
  foundNone: 'Op verdieping {depth} ligt er geen.',
  frozenElemental: 'De {elemental} krijgt op het moment van bevriezen ook {damage} schade.',
  pickRule:
    'Bij deze moet je een voorwerp kiezen: {list}. Zie je bij een niet-geïdentificeerde rol af van de keuze en bevestig je dat, dan is de rol verbruikt en ben je de beurt kwijt. Een bekende rol gaat terug in je rugzak en er gaat geen beurt voorbij.',
  mindVisionRule:
    'Zolang je het effect {effect} hebt, tellen alle monsters op de verdieping en elke {shopkeeper} als in zicht voor deze: {list}',
  rageMeans:
    'Het effect {effect} maakt ze niet blind: het enige gevolg is dat ze bij het lopen vallen en andere gevaarlijke vakjes niet meer ontwijken.',
  labFloors: 'Verdiepingen {floors} hebben vaak een {room}.',
  foundSplit:
    'ongeveer {lab} op gewone verdiepingen die vaak een laboratorium hebben, ongeveer {other} op andere gewone verdiepingen',
  foundEven: 'gewone verdiepingen, ongeveer {chance}',
  quotaFloorTitle: 'Kans dat een verdieping een van de apart gehouden exemplaren krijgt:',
  upgradeMayStrip:
    'Een voorwerp met een betovering of symbool verbeteren kan die verwijderen. Kansen: {page}',
  potionRulesTitle: 'Regels voor alle toverdranken',
  scrollRulesTitle: 'Regels voor alle rollen',
  potionRiskTitle: 'Een onbekende toverdrank drinken',
  scrollRiskTitle: 'Een onbekende rol lezen',
  riskWhat: 'Wat er gebeurt',
  riskShare: 'Aandeel',
  potionRiskNote:
    'De aandelen gelden voor willekeurig gemaakte toverdranken; apart gehouden soorten zoals {strength} tellen niet mee. Soorten die je al kent, kunnen niet de onbekende zijn, dus verschuiven de aandelen.',
  scrollRiskNote:
    'De aandelen gelden voor willekeurig gemaakte rollen; apart gehouden soorten zoals {upgrade} tellen niet mee. De rijen overlappen. Soorten die je al kent, kunnen niet de onbekende zijn, dus verschuiven de aandelen.',
  riskToxic: 'Giftig gas aan je voeten: {potion}',
  riskParalytic: 'Verlammend gas aan je voeten: {potion}',
  riskFlame: 'Je wordt in brand gestoken: {potion}',
  riskFrost: 'Je bevriest: {potion}',
  riskSafe: 'Niets schadelijks',
  riskChallenge: 'Monsters op de verdieping komen op je af: {scroll}',
  riskBlind: 'Je wordt verblind (monsters in zicht krijgen schade): {scroll}',
  riskTeleport: 'Je wordt elders op de verdieping neergezet: {scroll}',
  riskPick: 'Je moet een voorwerp kiezen; opgeven en bevestigen verspilt de rol: {scroll}',
  riskShop: 'Een winkelier in zicht vertrekt en de koopwaar verdwijnt: {scroll}',
  inGas: 'binnen het gas ervan',
  inFire: 'in het vuur dat ontstaat',
  ordinaryFloors:
    'Een gewone verdieping is geen eindbaasverdieping en ook geen verdieping met een winkel.',
  potionShopkeeper:
    'Als je een van deze op een {shopkeeper} kapotgooit, vertrekt de winkelier en verdwijnt alle koopwaar: {list}',
} satisfies WikiTranslation<typeof en>;
