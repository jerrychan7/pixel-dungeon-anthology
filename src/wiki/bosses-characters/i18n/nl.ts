import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Deze pagina toont hoe elke eindbaas vecht, zijn cijfers en wat hij laat vallen.',
  generalRules: 'Algemene regels',
  resistNote:
    'Weerstand: de schade uit die bron is een willekeurige waarde tussen niets en de volle schade. Immuun: helemaal geen effect.',
  bossHitNote:
    'De trefkansen op deze pagina gaan uit van een krijger zonder uitrusting met een niveau gelijk aan het nummer van de verdieping.',
  wipeNote: 'De Rol van uitroeiing doodt de vijf eindbazen en de twee vuisten niet.',
  resists: 'Weerstand tegen',
  immune: 'Immuun voor',
  toxicGas: 'giftig gas',
  sleep: 'magische slaap',
  special: 'Gedrag',
  quest: 'Opdracht',
  reward: 'Beloning',
  oneOf: 'Een van deze',
  army: 'Ondode dwergen',
  fistsAlive: 'Levende vuisten',
  damageTaken: 'Schade die hij oploopt',
  lifeDamage: 'Verdieping waar de pot brak',
  onHit: 'als zijn aanval raakt',
  rockCondition: 'telkens als hij een stap zet, als je naast hem staat',
  tomeCondition:
    'Valt niet als deze klasse het meesterschapsinsigne al heeft en je nog geen subklasse hebt gekozen: dan begin je het spel met het boek.',
  thornsCondition: 'altijd +{level}',
  ghostWeaponCondition: 'als je het wapen kiest',
  ghostArmorCondition: 'als je het harnas kiest',
  wandCondition: 'een van de twee aangeboden toverstaven; je krijgt er één',
  pickaxeCondition: 'geleend voor de opdracht en daarna teruggenomen',
  gooArena: 'Zodra het beweegt, staat de trap omhoog onder water tot het dood is.',
  gooWater: 'Als het in water staat, herstelt het elke beurt {healing} gezondheid.',
  gooOoze: 'Zijn treffers hebben {chance} kans om je te bedekken met {effect}.',
  gooPump:
    'Als het kan aanvallen, is er {chance} kans dat het zich in plaats daarvan {turns} beurten lang oppompt.',
  gooBlow:
    'De opgepompte aanval doet {damage} schade. Sta je ernaast, dan is de trefkans {adjacent}; sta je een vakje verder, dan springt het naar je toe, met een trefkans van {leap}.',
  gooCancel: 'Als je buiten zijn bereik stapt, gaat het oppompen verloren.',
  tenguArena:
    'Hij verschijnt als je zijn kamer binnengaat; de deur blijft op slot tot hij dood is.',
  tenguRange: 'Hij werpt van elke afstand, als de lijn vrij is.',
  tenguJump:
    'Als hij zijn doelwit kan zien maar niet kan aanvallen, teleporteert hij in plaats van te lopen. Als je vanaf aanval nummer {n} naast hem staat, teleporteert hij weg in plaats van aan te vallen en begint hij opnieuw te tellen.',
  tenguTraps:
    'Elke teleportatie kan een paar inactieve vallen veranderen in zichtbare vallen met gifpijlen. De ring langs de muren verandert nooit.',
  dmArena: 'Hij verschijnt als je de beginkamer verlaat, en de weg terug is dicht tot hij dood is.',
  dmGas: 'Hij laat giftig gas vrij waar hij staat en is er immuun voor.',
  dmRocks:
    'Bij elke stap schudt hij stenen los boven een van de vakjes om hem heen. Een bepaald vakje wordt met {chance} kans geraakt; wie daar staat, is {turns} beurten lang verlamd.',
  dmStay: 'Zolang hij naast je staat, loopt hij niet.',
  dmRepair:
    'Als hij op een inactieve val stapt, herstelt hij een willekeurige hoeveelheid gezondheid, minder dan wat hem ontbreekt.',
  kingArena: 'Hij verschijnt als je de beginkamer verlaat; de deur blijft op slot tot hij dood is.',
  kingSummon:
    'Zolang hij minder ondode dwergen heeft dan toegestaan, loopt hij naar een voetstuk en roept hij daar ondode dwergen op in plaats van aan te vallen. Hij wisselt tussen de twee voetstukken.',
  kingBlock:
    'Hij kan niets oproepen zolang iemand anders op het voetstuk staat dat hij wil gebruiken. Maar als hij een tegenstander aanvalt die erop staat, stapt hij over op het andere voetstuk en kan hij daar skeletten oproepen als het vrij is.',
  kingArmy: 'Hoe lager zijn gezondheid, hoe meer ondode dwergen hij aanhoudt:',
  kingAfter: 'Zijn dienaren blijven over als hij sterft.',
  undeadStun: 'Zijn treffers hebben {chance} kans om je {turns} beurt lang te verlammen.',
  yogArena:
    'Hij verschijnt met zijn twee vuisten zodra je van de trap af stapt; de trap omhoog verdwijnt tot hij dood is.',
  yogStill:
    'Hij beweegt niet en valt niet aan. Als hij schade oploopt, komen de vuisten naar hem toe. Als je hem doodt, sterven de vuisten ook.',
  yogShare: 'De vuisten beschermen hem:',
  yogReload:
    'Een fout die uit het origineel is overgenomen: het aantal vuisten wordt niet gewist als een spel wordt geladen. Ga je midden in het gevecht naar het titelscherm en laad je opnieuw zonder het spel te herstarten, dan krijgt Yog {reloaded} van de schade; als beide vuisten dood zijn, krijgt hij nog steeds {after}, tot het spel opnieuw is gestart.',
  yogAssassin:
    'De extra schade van de {assassin} bij een verrassingsaanval werkt tegen hem (zie {page}).',
  yogLarva:
    'Bij elke treffer van dichtbij of met een werpwapen op hem verschijnt er een {larva} naast hem, als er plaats is.',
  fistWater:
    'Als hij in water staat, herstelt hij elke beurt {healing} gezondheid, ook boven zijn maximum.',
  fistFire: 'Hij houdt de vakjes om zich heen in brand.',
  fistRanged:
    'Hij valt ook van een afstand aan als de lijn vrij is, met een trefkans van {chance}. Dat duurt twee keer zo lang.',
  larvaBorn: 'Komt voort uit {yog} als een aanval van dichtbij of met een werpwapen hem raakt.',
  noArmorReduce: 'Het harnas vermindert de schade van de aanval van een afstand niet.',
  floorsOnce: 'Hoogstens één keer per spel, op een van deze verdiepingen ({chance} elk): ',
  ghostKinds:
    'Een van drie opdrachten, elk {chance}. Alleen dodingen op de verdieping van de geest tellen.',
  ghostRose:
    '{item}: dood ratten, gnolls of krabben tot een ervan dit voorwerp laat vallen. De eerste doding heeft {chance} kans, en er zijn hoogstens {max} dodingen nodig.',
  ghostRat:
    '{item}: nadat je de opdracht hebt aangenomen, verschijnt bij je volgende doding van zo’n monster een {rat} die het bij zich heeft.',
  ghostCurse:
    'Of de geest vraagt om bevrijd te worden: als je instemt, verandert hij in een {curse}. Versla die en praat daarna met de geest.',
  ghostReward:
    'Kies een wapen of een harnas. Beide liggen vast zodra de geest verschijnt, en je krijgt ze geïdentificeerd.',
  ghostEnchant:
    'Het wapen is betoverd met een kans van ongeveer {weapon}, het harnas draagt met een kans van {armor} een symbool.',
  ghostNoArmor:
    'Met de uitdaging “{challenge}” is het aangeboden harnas een aangetast stoffen harnas.',
  ghostLevels: 'Verbeteringsniveau, met dezelfde kansen voor het wapen en het harnas:',
  ghostOdds:
    'Welk stuk het is, hangt af van hoe vaak het spel tegen die tijd {potion} heeft gemaakt: hoe vaker, hoe groter de kans op uitrusting die meer kracht vereist. Verdeling over {runs} gegenereerde spellen:',
  wmKinds: 'Een van drie opdrachten. Elke opdracht wordt eerst geloot met {chance} kans:',
  wmBerry: '{item}: de plant groeit ergens op die verdieping.',
  wmDust: '{item}: in skeletresten op die verdieping.',
  wmFish:
    '{item}: verstopt in het water. Als de verdieping meer dan {limit} vakjes water heeft, wordt deze opdracht vervangen door een van de andere twee.',
  wmShares: 'Over complete spellen waren de opdrachten zo verdeeld:',
  wmReward:
    'Breng het terug en kies een van twee toverstaven: een gevechtsstaf of een niet-gevechtsstaf. Welke het is, zie je pas als je kiest. De toverstaf is geïdentificeerd.',
  wandLevels: 'Verbeteringsniveau van de toverstaf:',
  wmBattle: 'Gevechtsstaf, een van deze',
  wmOther: 'Niet-gevechtsstaf, een van deze',
  bsKinds:
    'Een van twee opdrachten, elk {chance}. Hij leent je een {pickaxe} en neemt het daarna terug.',
  bsGold:
    'Breng {n}× {item}, met het houweel uit de aders op de verdiepingen van de grotten gehakt. Hij neemt al het erts dat je bij je hebt.',
  bsMine:
    'Eén ader uithakken kost {turns} beurten (oprapen inbegrepen) en verhoogt de honger met {hunger}, tenzij je al uitgehongerd bent (zie {page}).',
  bsBlood: 'Of bevlek het houweel met bloed: neem het in de hand en geef een {bat} de genadeslag.',
  bsReward:
    'Na de opdracht kun je één keer twee voorwerpen van dezelfde soort hersmeden; dat kost {turns} beurten. Het voorwerp met het hoogste verbeteringsniveau (het eerste, als ze gelijk zijn) gaat één niveau omhoog en het andere wordt vernietigd. Beide moeten geïdentificeerd, niet vervloekt, niet aangetast en te verbeteren zijn.',
  impKinds:
    'Een van twee opdrachten, elk {chance}. Fiches vallen pas nadat je de opdracht hebt aangenomen.',
  impGolems: 'Tegen golems: breng {n}× {item}. Elke golem laat er een vallen.',
  impMonks: 'Tegen monniken: breng {n}× {item}. Elke monnik laat er een vallen.',
  impTake:
    'Hij neemt maar {n} fiche. De rest blijft in je rugzak en brengt {price} goud per stuk op.',
  impReward: 'Een vervloekte ring, geïdentificeerd. Een van deze, elk {chance}:',
  ringLevels: 'Verbeteringsniveau van de ring:',
  impShop: 'Zijn koopwaar staat op de {shop}.',
  shopLink: 'pagina van de verdieping',
  shopFloors:
    'Wat er te koop is en wat het kost, staat op de pagina van elke verdieping. Winkels zijn op de verdiepingen: ',
  shopBuy:
    'Sommige prijzen hangen ervan af of je die toverdrank of rol al kent. Als je de {ring} draagt, zijn de winkelprijzen gehalveerd.',
  shopChallenge:
    'Bij sommige uitdagingen verandert deze koopwaar op de plank in een stapel goud. De prijs ervan is {price}, dus je mag het goud gratis meenemen:',
  shopSell:
    'Je kunt aan elke winkelier verkopen. De betaalde prijs verandert niet met de verdieping. Dingen zonder waarde kun je niet verkopen.',
  shopFlee:
    'Als je hem aanvalt of hem een effect bezorgt, vertrekt de winkelier en verdwijnt alle koopwaar.',
  shopWipe: 'Een {scroll} verwijdert hem, en de koopwaar kun je dan gratis meenemen.',
  ratWhere:
    'Slaapt in een verborgen kamer op verdieping {floor}, naast de kamer met de uitgang. Hij is er in {chance} van de {runs} gegenereerde spellen.',
  ratTalk: 'Praten maakt hem wakker. Hij kan niet gewond raken.',
  ratChests:
    'In de kamer staan kisten: elk bevat met {gold} kans goud ({min} tot {max}), met {weapon} een wapen, met {armor} een harnas. Een van de kisten is een {mimic}.',
  beeFrom: 'Komt uit een gebroken {pot}.',
  beeAct:
    'Hij valt monsters aan die hij zelf kan zien (hij ziet {view} vakjes ver, wat jij ook ziet), en wie hij raakt, keert zich tegen hem. Bij elke actie verliest hij {n} gezondheid.',
  swap: 'Loop je ertegenaan, dan wissel je van plaats.',
  beeStats:
    'Zijn sterkte hangt af van de verdieping waar de pot brak: elke verdieping dieper geeft {step} gezondheid extra, en de schade groeit met de gezondheid.',
  mirrorFrom: 'Gemaakt door de {scroll} (tot {n}, als er plaats is) of door een {glyph}.',
  mirrorCopy:
    'Zijn nauwkeurigheid en schade worden van je overgenomen als het verschijnt; elke aanval doet diezelfde schade.',
  mirrorFrail:
    'Het heeft {health} gezondheid, elke aanval erop is raak, en het verdwijnt nadat het één keer heeft geraakt.',
  bsRoom:
    'Hij heeft een voldoende grote gewone kamer nodig; op een verdieping zonder zo’n kamer kan hij nog op een latere verdieping van deze lijst verschijnen.',
  beeImmune: 'Immuun voor het effect {poison}.',
  mirrorImmune: 'Immuun voor giftig gas en het effect {burning}.',
  charactersWipe: 'Een {scroll} verwijdert al deze personages die op je verdieping zijn.',
} satisfies WikiTranslation<typeof en>;
