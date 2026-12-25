import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer: 'Gedode monsters worden langzaam vervangen, ’s nachts sneller. Zie {page}.',
  introHit:
    'Trefkansen gaan uit van een krijger zonder uitrusting met een niveau dat gelijk is aan de genoemde verdieping. Een monster dat je niet heeft opgemerkt, kan niet ontwijken.',
  introResist:
    'Van een bron waartegen een monster weerstand heeft, krijgt het willekeurig veel schade, van niets tot de volle schade. Een immuun monster krijgt geen schade van die bron en ook niet het bijbehorende effect.',
  introLevel:
    'Het niveau achter de ervaring is het hoogste heldenniveau dat die ervaring nog krijgt. Als de held meer dan {n} niveaus boven dat niveau zit, valt ook de gewone buit niet meer.',
  monster: 'Monster',
  variantTag: 'Zeldzame variant',
  rangedTag: 'Van een afstand',
  byWeapon: 'Per wapen',
  notSpawned:
    'Niet onder de gewone monsters van een verdieping. Bij elk staat hoe je het tegenkomt.',
  hitAgainst:
    'Trefkansen gaan uit van een krijger zonder uitrusting, met het niveau van de verdieping vanaf waar het monster vaak voorkomt. Bij elk monster staat die verdieping.',
  meleeDamage: 'Schade van dichtbij',
  attackTime: 'Beurten per aanval',
  speed: 'Bewegingssnelheid',
  speedValue: '{n}× die van een held',
  flying: 'Vliegt',
  yes: 'Ja',
  resists: 'Weerstand tegen',
  immune: 'Immuun voor',
  experienceValue: '{n}, tot heldenniveau {level}',
  none: 'Geen',
  byDepth: 'Per verdieping',
  weapon: 'Wapen',
  accuracy: 'Nauwkeurigheid',
  anyScroll: 'Een willekeurige rol',
  anyPotion: 'Een willekeurige toverdrank',
  anyWeapon: 'Een willekeurig wapen',
  gold: '{n} goud',
  variant:
    'Een zeldzame variant van dit monster: {base}. Hij komt alleen voor onder de monsters die erbij komen nadat je een verdieping hebt betreden: elk nieuw monster van de soort {base} heeft {chance} kans om deze variant te zijn.',
  hasVariant: 'Zeldzame variant: {variant}.',
  bleed:
    'Elke treffer heeft {chance} kans om het effect {effect} te veroorzaken, net zo sterk als de schade van die treffer.',
  steal:
    'Zolang hij niets bij zich heeft, steelt hij bij een treffer iets wat je niet draagt en vlucht hij. Hij neemt de hele stapel mee, of een hele tas met alles erin. Als je hem doodt, laat hij de buit vallen.',
  fleeGold: 'Terwijl hij vlucht, laat hij bij elke treffer met een wapen {n} goud vallen.',
  blind: 'Een geslaagde diefstal veroorzaakt bij jou ook {turns} beurten lang het effect {effect}.',
  batHeal:
    'Hij herstelt evenveel gezondheid als de schade die hij doet, tot zijn volle gezondheid.',
  enraged:
    'Zodra zijn gezondheid onder {health} zakt, wordt hij woedend en doet hij {damage} schade. Woedend worden kost hem een beurt.',
  poison:
    'Elke treffer heeft {chance} kans om {turns} beurten lang het effect {effect} te veroorzaken. Daarna trekt hij zich terug en spint hij webben achter zich, tot het effect voorbij is of hij in het nauw zit.',
  burn: 'Elke treffer heeft {chance} kans om hoogstens {burn} beurten lang het effect {effect} te veroorzaken. Het vuur kan eerder uitgaan, met een grotere kans naarmate je minder gezondheid hebt, en water dooft het.',
  frost: 'Als hij bevriest, loopt hij {damage} schade op.',
  disarm:
    'Elke treffer heeft {chance} kans om je wapen voor je voeten op de vloer te slaan. De {knuckles} en vervloekte wapens blijven in je handen.',
  paralyse:
    'Elke treffer heeft {chance} kans om {turns} beurten lang het effect {effect} te veroorzaken.',
  charm:
    'Elke treffer heeft {chance} kans om {turns} beurten lang het effect {effect} te veroorzaken. Tot het voorbij is, kun je haar niet van dichtbij aanvallen; werpwapens en toverstaven werken zoals gewoonlijk.',
  blink:
    'Als ze kan zien waar ze heen gaat en dat meer dan {n} vakjes ver is, teleporteert ze erheen in plaats van te lopen. Dat kost geen tijd, dus ze kan meteen aanvallen. Daarna moet ze {steps} stappen lopen voor ze weer kan teleporteren.',
  keepAway:
    'Hij kan geen aangrenzend vakje aanvallen: hij schiet van een afstand en wijkt voor je achteruit.',
  cripple:
    'Elke treffer heeft {chance} kans om {turns} beurten lang het effect {effect} te veroorzaken.',
  splash:
    'Als je hem met een wapen raakt, spat er zuur op je terug, van niets tot de volle schade van je treffer.',
  gas: 'Bij elke treffer met een wapen geeft hij verlammend gas af.',
  explosion:
    'Als het sterft, barst het uiteen en doet het {damage} schade aan iedereen ernaast, jij ook. Het harnas vangt daar een deel van op.',
  split:
    'Als een treffer met een wapen hem niet doodt en ook niet bijna dood achterlaat, en er een vakje naast hem vrij is, splitst hij in tweeën en wordt de resterende gezondheid verdeeld. De effecten {burning} en {poison} gaan mee over.',
  shamanZap:
    'Van een afstand slaat hij toe met bliksem voor {damage} schade ({wet} als je in water staat), die het harnas negeert; {time} beurten per keer, met een trefkans van {hit}. Naast je gebruikt hij geen bliksem en valt hij alleen van dichtbij aan.',
  warlockZap:
    'Van een afstand vuurt hij een schaduwschicht af voor {damage} schade, die het harnas negeert; {time} beurt per keer, met een trefkans van {hit}. Naast je valt hij alleen van dichtbij aan.',
  weaken:
    'Een schicht die raakt, heeft {chance} kans om {turns} beurten lang het effect {effect} te veroorzaken.',
  gaze: 'Zijn dodelijke blik is zijn enige aanval: {damage} schade, negeert het harnas, {time} beurten per keer, met een trefkans van {hit}. De blik kan iedereen op de lijn raken, ook andere monsters en wezens.',
  curse:
    'Hij herstelt {n} gezondheid telkens als hij iets doet: elke beurt terwijl hij aanvalt of stilstaat, maar tijdens het lopen slechts elke {turns} beurten. Zijn treffers duwen je een vakje achteruit als dat vakje vrij is. Als hij sterft, keert de {ghost} op zijn plek terug.',
  mimicGold: 'Elke treffer heeft {chance} kans om {share} van je goud op de vloer te slaan.',
  statueHit:
    'Het blijft stilstaan tot het schade oploopt, onder het effect {terror} of {amok} komt of door de {lullaby} in slaap wordt gebracht. Zijn schade, aanvalssnelheid en nauwkeurigheid komen van het wapen dat het vasthoudt, dat betoverd is.',
  whereStatue: 'Staat in de {room}.',
  wherePiranha: 'Leeft in het water van de {room} en sterft buiten het water.',
  whereWraith:
    'Als je een graftombe opent, verrijst er een schim op elk vrij vakje boven, onder, links en rechts van je. Skeletresten met een vervloekt voorwerp laten er een los op de plek waar ze liggen.',
  whereMimic:
    'Sommige kisten zijn mimics: gewone kisten vanaf verdieping {from}, sommige in de {treasury} (zelfs op verdieping {first}) en één in de {ratKing} op verdieping {king}. Hij laat vallen wat in de kist zat.',
  whereFetid:
    'Nadat je de opdracht van de {ghost} hebt aangenomen om de {skull} te halen, verschijnt hij de volgende keer dat je op die verdieping een {rat}, {gnoll} of {crab} doodt.',
  whereCurse: 'Komt in de plaats van de {ghost} als je belooft te helpen met zijn vloek.',
  ifLevel: 'tot heldenniveau {level}',
  ifSkeletonWeapon: 'tot heldenniveau {level}',
  ifStatueWeapon: 'het wapen dat het vasthield',
  ifRose:
    'alleen tijdens de opdracht van de {ghost} om de {rose} te halen; de kans geldt voor de eerste doding en stijgt tot het zeker is',
  ifImp: 'alleen zolang je voor de {imp} op dit soort monster jaagt',
  onHit: 'bij een treffer',
  source: {
    Electricity: 'bliksem (van de {wand}, een {shock}, een {potential} en de {trap})',
    ToxicGas: 'giftig gas',
    Sleep: 'magische slaap',
  },
  aboutFigures: 'Over deze cijfers',
  introDuration: 'De duur van effecten staat vermeld zonder de {ring}, die sommige ervan verkort.',
  statueDrop: 'Het laat het wapen vallen dat het vasthield (kansen in de tabel hierboven).',
  ifSkull:
    'alleen tijdens de opdracht van de {ghost} om de {skull} te halen, de enige keer dat hij verschijnt',
  statueTable:
    'De tabel toont wapens zonder verbeteringen; een standbeeld houdt in {chance} van de gevallen een verbeterd wapen vast en doet dan meer schade. Bij de cijfers is ervan uitgegaan dat {potion} tot nu toe {count} keer is verschenen.',
  betweenRows: 'Niet elke verdieping staat erbij; de andere liggen dicht bij de rijen ernaast. ',
  healthStep: 'De gezondheid stijgt met {n} per verdieping.',
  pieces: '{n} stuks',
  enchantEffect: 'de betovering van een {name}',
  hitRow: 'Trefkansen',
  hitValue: 'verdieping {depth}: het monster raakt jou {hitsYou}; jij raakt het {youHit}',
  floors: 'Verdiepingen',
  sameAsBase: 'Wat hier niet staat, is hetzelfde als bij: {base}.',
  sameDrops: 'Laat dezelfde buit vallen als: {base}.',
  skeletonWeapon:
    'Van een aantal willekeurige wapens blijft het minst verbeterde over; een wapen waarvan de vereiste kracht dicht bij de jouwe ligt, komt vaker voor. Bij de cijfers is ervan uitgegaan dat {potion} tot nu toe {count} keer is verschenen.',
  splitChance: 'Kans op {potion} bij een zwerm, na {times} keer splitsen: {list}.',
} satisfies WikiTranslation<typeof en>;
